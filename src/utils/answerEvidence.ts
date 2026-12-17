import { ReadingPartTest, ReadingQuestion } from '../types/exam';
import { getQuestionKey } from './scoring';

export interface EvidenceSpan {
  start: number;
  end: number;
  questionId: number;
  canonicalNumber: number;
  questionKey: string;
}

export interface RenderedTextSegment {
  kind: 'plain' | 'evidence';
  text: string;
  /** All questions covering this slice */
  spans: EvidenceSpan[];
  /** Questions whose highlighted evidence span ends right at the end of this slice (rendered as `[N]` badge) */
  endingSpans: EvidenceSpan[];
}

export interface IndexedPart1Gap {
  kind: 'gap';
  token: string;
  questionNum: number;
}

export interface IndexedPart1Text {
  kind: 'text';
  text: string;
  origStart: number;
  origEnd: number;
  segments: RenderedTextSegment[];
}

export type Part1RenderedToken = IndexedPart1Gap | IndexedPart1Text;

export interface PartEvidenceMap {
  /** Evidence spans per paragraph id (key = para.id) */
  paragraphSpans: Record<string, EvidenceSpan[]>;
  /** Evidence spans per Part 2 matching text letter (key = item.letter) */
  matchingTextSpans: Record<string, EvidenceSpan[]>;
  /** Evidence spans per Part 2 question prompt (key = questionKey) */
  promptSpans: Record<string, EvidenceSpan[]>;
  /** Part 2 mapping: matching letter -> question(s) whose correct answer is that letter */
  matchingLetterQuestions: Record<
    string,
    { questionId: number; canonicalNumber: number; questionKey: string }[]
  >;
  /** Question keys that have at least one highlighted evidence span in the passage/texts */
  locatedQuestionKeys: Set<string>;
}

interface NormalizedWithMap {
  norm: string;
  map: number[];
}

/**
 * Normalizes a string for punctuation/quote/whitespace-tolerant matching while preserving
 * a 1:1 character index map back to the original string.
 */
function buildNormWithMap(text: string): NormalizedWithMap {
  let norm = '';
  const map: number[] = [];
  let pendingSpace = false;
  let spaceIdx = -1;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (/[\u2018\u2019\u201C\u201D"']/.test(ch)) {
      continue;
    }
    if (/[\s\u2013\u2014.,;:!?()-]/.test(ch)) {
      if (norm.length > 0 && !pendingSpace) {
        pendingSpace = true;
        spaceIdx = i;
      }
      continue;
    }
    if (pendingSpace) {
      norm += ' ';
      map.push(spaceIdx);
      pendingSpace = false;
    }
    norm += ch.toLowerCase();
    map.push(i);
  }

  return { norm, map };
}

function normalizeNeedle(text: string): string {
  return buildNormWithMap(text).norm;
}

/**
 * Expands a raw match span outward only to include adjacent opening quotes or trailing punctuation
 * so highlighted evidence reads naturally without cutting off sentence periods or quotes.
 */
function snapMatchBounds(
  rawText: string,
  origStart: number,
  origEnd: number
): { start: number; end: number } {
  let start = origStart;
  let end = origEnd;

  // Snap left to word start if needed
  while (start > 0 && /[A-Za-z0-9]/.test(rawText[start - 1])) {
    start--;
  }
  if (start > 0 && /["'‘“]/.test(rawText[start - 1])) {
    start--;
  }

  // Snap right to word end + trailing closing quote/punctuation
  while (end < rawText.length && /[A-Za-z0-9]/.test(rawText[end])) {
    end++;
  }
  while (end < rawText.length && /[.,;:!?)"'’”]/.test(rawText[end])) {
    end++;
  }

  return { start, end };
}

/**
 * Extracts normalized search phrases from a ReadingQuestion's `quote` field.
 * Primary segments preserve multi-sentence clauses joined by `...` or `[gap]`;
 * fallback segments further split on sentence boundaries in case a quote spans two paragraphs.
 */
function extractQuoteSegments(rawQuote: string): {
  primary: string[];
  sentenceFallback: string[];
} {
  const cleaned = (rawQuote || '')
    .trim()
    .replace(/^["'‘“]+|["'’”]+$/g, '')
    .replace(
      /^(Paragraph\s+[A-Z0-9]+\s*[:-]\s*|Text\s+[A-Z]\s*[:-]\s*|Letter\s+[A-Z]\s*[:-]\s*|Heading\s+[A-Z]\s*[:-]\s*|[A-J][.)]\s*)/i,
      ''
    )
    .replace(/^["'‘“]+|["'’”]+$/g, '')
    .trim();

  if (!cleaned) {
    return { primary: [], sentenceFallback: [] };
  }

  const primary = cleaned
    .split(/\.\.\.|…|\[[^\]]+\]/)
    .map(normalizeNeedle)
    .filter((s) => s.length >= 10);

  const sentenceFallback = cleaned
    .split(/\.\.\.|…|\[[^\]]+\]|[.!?]+\s+/)
    .map(normalizeNeedle)
    .filter((s) => s.length >= 10);

  return { primary, sentenceFallback };
}

/**
 * Finds exact character spans `[start, end)` inside `targetText` for a list of normalized needles.
 * Prefers word-boundary hits to avoid partial word matches.
 */
function findNeedlesInText(
  targetText: string,
  indexed: NormalizedWithMap,
  needles: string[]
): { start: number; end: number }[] {
  const rawResults: { start: number; end: number }[] = [];
  if (!targetText || needles.length === 0) return rawResults;

  for (const needle of needles) {
    if (!needle) continue;

    // Look for word-boundary match first
    let searchFrom = 0;
    let foundIdx = -1;
    while (searchFrom <= indexed.norm.length - needle.length) {
      const idx = indexed.norm.indexOf(needle, searchFrom);
      if (idx === -1) break;
      const beforeOk = idx === 0 || indexed.norm[idx - 1] === ' ';
      const afterIdx = idx + needle.length;
      const afterOk =
        afterIdx === indexed.norm.length || indexed.norm[afterIdx] === ' ';
      if (beforeOk && afterOk) {
        foundIdx = idx;
        break;
      }
      if (foundIdx === -1) {
        foundIdx = idx; // keep first fallback
      }
      searchFrom = idx + 1;
    }

    if (foundIdx !== -1) {
      const mapStart = indexed.map[foundIdx];
      const mapEnd = indexed.map[foundIdx + needle.length - 1] + 1;
      if (mapStart !== undefined && mapEnd !== undefined && mapEnd > mapStart) {
        rawResults.push(snapMatchBounds(targetText, mapStart, mapEnd));
      }
    }
  }

  return rawResults;
}

/**
 * Resolves Part 1 paragraphs containing `{{1}}` tokens by substituting the gap answer word
 * into an expanded string for matching, then projecting matched ranges back onto the original
 * paragraph text slices outside `{{n}}` gap tokens.
 */
function matchQuestionInPart1Paragraph(
  rawParagraphText: string,
  part: ReadingPartTest,
  question: ReadingQuestion
): EvidenceSpan[] {
  const tokenRegex = /(\{\{\d+\}\})/g;
  const parts = rawParagraphText.split(tokenRegex);

  let expanded = '';
  // For every character in `expanded`, track original paragraph index (or -1 if inside a gap answer)
  const expToOrig: number[] = [];
  let origCursor = 0;

  for (const piece of parts) {
    const gapMatch = piece.match(/^\{\{(\d+)\}\}$/);
    if (gapMatch) {
      const qNum = parseInt(gapMatch[1], 10);
      const qObj = part.questions.find(
        (x) => x.canonicalNumber === qNum || x.id === qNum
      );
      const filler = qObj?.acceptedAnswers[0] ?? '';
      expanded += filler;
      for (let i = 0; i < filler.length; i++) {
        expToOrig.push(-1);
      }
      origCursor += piece.length;
    } else {
      expanded += piece;
      for (let i = 0; i < piece.length; i++) {
        expToOrig.push(origCursor + i);
      }
      origCursor += piece.length;
    }
  }

  const indexed = buildNormWithMap(expanded);
  const { primary, sentenceFallback } = extractQuoteSegments(question.quote);

  let rawMatches = findNeedlesInText(expanded, indexed, primary);
  if (rawMatches.length === 0 && sentenceFallback.length > 0) {
    rawMatches = findNeedlesInText(expanded, indexed, sentenceFallback);
  }

  // Fallback for Part 1: if no quote phrase matched, highlight the first occurrence of the answer word
  // outside of any gap itself
  const questionKey = getQuestionKey(part.id, question.id);
  const spans: EvidenceSpan[] = [];

  for (const match of rawMatches) {
    // Project [match.start, match.end) back into contiguous original non-gap segments
    let runStart = -1;
    let prevOrig = -1;

    for (let i = match.start; i < match.end; i++) {
      const origIdx = expToOrig[i];
      if (origIdx === -1) {
        if (runStart !== -1) {
          const slice = rawParagraphText.slice(runStart, prevOrig + 1).trim();
          if (slice.length >= 3) {
            spans.push({
              start: runStart,
              end: prevOrig + 1,
              questionId: question.id,
              canonicalNumber: question.canonicalNumber,
              questionKey,
            });
          }
          runStart = -1;
          prevOrig = -1;
        }
      } else {
        if (runStart === -1) {
          runStart = origIdx;
        }
        prevOrig = origIdx;
      }
    }

    if (runStart !== -1 && prevOrig !== -1) {
      const slice = rawParagraphText.slice(runStart, prevOrig + 1).trim();
      if (slice.length >= 3) {
        spans.push({
          start: runStart,
          end: prevOrig + 1,
          questionId: question.id,
          canonicalNumber: question.canonicalNumber,
          questionKey,
        });
      }
    }
  }

  // Trim leading/trailing whitespace on projected spans
  return spans
    .map((sp) => {
      let s = sp.start;
      let e = sp.end;
      while (s < e && /\s/.test(rawParagraphText[s])) s++;
      while (e > s && /\s/.test(rawParagraphText[e - 1])) e--;
      return { ...sp, start: s, end: e };
    })
    .filter((sp) => sp.end - sp.start >= 3);
}

/**
 * Splits a plain passage text string into atomic non-overlapping segments along with
 * any question numbers whose highlighted evidence ends at each segment (`[23]`).
 */
export function buildHighlightedSegments(
  text: string,
  spans: EvidenceSpan[]
): RenderedTextSegment[] {
  if (!text) return [];
  if (!spans || spans.length === 0) {
    return [{ kind: 'plain', text, spans: [], endingSpans: [] }];
  }

  // Deduplicate spans with identical bounds & question
  const deduped: EvidenceSpan[] = [];
  const seen = new Set<string>();
  for (const sp of spans) {
    const start = Math.max(0, Math.min(text.length, sp.start));
    const end = Math.max(0, Math.min(text.length, sp.end));
    if (end <= start) continue;
    const key = `${sp.questionKey}:${start}:${end}`;
    if (!seen.has(key)) {
      seen.add(key);
      deduped.push({ ...sp, start, end });
    }
  }

  if (deduped.length === 0) {
    return [{ kind: 'plain', text, spans: [], endingSpans: [] }];
  }

  const boundarySet = new Set<number>([0, text.length]);
  for (const sp of deduped) {
    boundarySet.add(sp.start);
    boundarySet.add(sp.end);
  }
  const boundaries = Array.from(boundarySet).sort((a, b) => a - b);

  const result: RenderedTextSegment[] = [];
  for (let i = 0; i < boundaries.length - 1; i++) {
    const start = boundaries[i];
    const end = boundaries[i + 1];
    if (end <= start) continue;

    const covering = deduped
      .filter((sp) => sp.start <= start && sp.end >= end)
      .sort((a, b) => a.canonicalNumber - b.canonicalNumber);

    const endingSpans = covering
      .filter((sp) => sp.end === end)
      .sort((a, b) => a.canonicalNumber - b.canonicalNumber);

    if (covering.length === 0) {
      result.push({
        kind: 'plain',
        text: text.slice(start, end),
        spans: [],
        endingSpans: [],
      });
    } else {
      result.push({
        kind: 'evidence',
        text: text.slice(start, end),
        spans: covering,
        endingSpans,
      });
    }
  }

  return result;
}

/**
 * Splits a Part 1 paragraph into interleaved gap tokens and evidence-highlighted text runs.
 */
export function buildPart1TokenSegments(
  paragraphText: string,
  spans: EvidenceSpan[]
): Part1RenderedToken[] {
  const tokens: Part1RenderedToken[] = [];
  const pieces = paragraphText.split(/(\{\{\d+\}\})/g);
  let cursor = 0;

  for (const piece of pieces) {
    if (!piece) continue;
    const gapMatch = piece.match(/^\{\{(\d+)\}\}$/);
    if (gapMatch) {
      tokens.push({
        kind: 'gap',
        token: piece,
        questionNum: parseInt(gapMatch[1], 10),
      });
      cursor += piece.length;
    } else {
      const start = cursor;
      const end = cursor + piece.length;
      const localSpans: EvidenceSpan[] = [];
      for (const sp of spans) {
        const overlapStart = Math.max(start, sp.start);
        const overlapEnd = Math.min(end, sp.end);
        if (overlapEnd > overlapStart) {
          localSpans.push({
            ...sp,
            start: overlapStart - start,
            end: overlapEnd - start,
          });
        }
      }
      tokens.push({
        kind: 'text',
        text: piece,
        origStart: start,
        origEnd: end,
        segments: buildHighlightedSegments(piece, localSpans),
      });
      cursor = end;
    }
  }

  return tokens;
}

/**
 * Computes all answer evidence highlight locations for a single ReadingPartTest.
 */
export function computePartEvidenceMap(part: ReadingPartTest): PartEvidenceMap {
  const paragraphSpans: Record<string, EvidenceSpan[]> = {};
  const matchingTextSpans: Record<string, EvidenceSpan[]> = {};
  const promptSpans: Record<string, EvidenceSpan[]> = {};
  const matchingLetterQuestions: Record<
    string,
    { questionId: number; canonicalNumber: number; questionKey: string }[]
  > = {};
  const locatedQuestionKeys = new Set<string>();

  for (const p of part.passageParagraphs) {
    paragraphSpans[p.id] = [];
  }
  for (const m of part.matchingTexts ?? []) {
    matchingTextSpans[m.letter] = [];
    matchingLetterQuestions[m.letter] = [];
  }

  const indexedParagraphs = part.passageParagraphs.map((p) => ({
    para: p,
    indexed: buildNormWithMap(p.text),
  }));

  const indexedMatching = (part.matchingTexts ?? []).map((m) => ({
    item: m,
    indexedText: buildNormWithMap(m.text),
  }));

  for (const q of part.questions) {
    const questionKey = getQuestionKey(part.id, q.id);

    // Record Part 2 answer-letter mapping regardless of quote formatting
    if (part.partNumber === 2 && part.matchingTexts) {
      for (const ans of q.acceptedAnswers) {
        const upper = ans.trim().toUpperCase();
        if (matchingLetterQuestions[upper]) {
          matchingLetterQuestions[upper].push({
            questionId: q.id,
            canonicalNumber: q.canonicalNumber,
            questionKey,
          });
        }
      }
    }

    // Part 1 special gap-aware matching
    if (part.partNumber === 1) {
      for (const p of part.passageParagraphs) {
        const pSpans = matchQuestionInPart1Paragraph(p.text, part, q);
        if (pSpans.length > 0) {
          paragraphSpans[p.id].push(...pSpans);
          locatedQuestionKeys.add(questionKey);
        }
      }
      continue;
    }

    const { primary, sentenceFallback } = extractQuoteSegments(q.quote);

    const tryMatchTarget = (
      text: string,
      indexed: NormalizedWithMap
    ): EvidenceSpan[] => {
      let raw = findNeedlesInText(text, indexed, primary);
      if (raw.length === 0 && sentenceFallback.length > 0) {
        raw = findNeedlesInText(text, indexed, sentenceFallback);
      }
      return raw.map((r) => ({
        start: r.start,
        end: r.end,
        questionId: q.id,
        canonicalNumber: q.canonicalNumber,
        questionKey,
      }));
    };

    // Search passage paragraphs (Parts 3, 4, 5)
    for (const { para, indexed } of indexedParagraphs) {
      const hits = tryMatchTarget(para.text, indexed);
      if (hits.length > 0) {
        paragraphSpans[para.id].push(...hits);
        locatedQuestionKeys.add(questionKey);
      }
    }

    // Search Part 2 matching texts (left pane) and question prompt (right pane)
    if (part.partNumber === 2) {
      let matchedInMatchingText = false;
      for (const { item, indexedText } of indexedMatching) {
        const hits = tryMatchTarget(item.text, indexedText);
        if (hits.length > 0) {
          matchingTextSpans[item.letter].push(...hits);
          locatedQuestionKeys.add(questionKey);
          matchedInMatchingText = true;
        }
      }

      if (!matchedInMatchingText && q.prompt) {
        const promptIndexed = buildNormWithMap(q.prompt);
        const promptHits = tryMatchTarget(q.prompt, promptIndexed);
        if (promptHits.length > 0) {
          promptSpans[questionKey] = promptHits;
          locatedQuestionKeys.add(questionKey);
        }
      }
    }
  }

  return {
    paragraphSpans,
    matchingTextSpans,
    promptSpans,
    matchingLetterQuestions,
    locatedQuestionKeys,
  };
}
