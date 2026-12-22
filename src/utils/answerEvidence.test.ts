import test from 'node:test';
import assert from 'node:assert/strict';
import {
  READING_PART_TESTS,
  FULL_READING_MOCK_EXAMS,
} from '../data/readingTests';
import {
  buildHighlightedSegments,
  buildPart1TokenSegments,
  computePartEvidenceMap,
} from './answerEvidence';

test('buildHighlightedSegments preserves every character and attaches ending [N] badges cleanly even on overlapping spans', () => {
  const sample =
    'In the long run, by embracing positive feedback, you can not only enhance working performance but also enrich the quality of life in the workplace.';
  const segs = buildHighlightedSegments(sample, [
    {
      start: 0,
      end: 95,
      questionId: 3,
      canonicalNumber: 23,
      questionKey: 'test::q3',
    },
    {
      start: 17,
      end: sample.length,
      questionId: 4,
      canonicalNumber: 24,
      questionKey: 'test::q4',
    },
  ]);

  assert.equal(segs.map((s) => s.text).join(''), sample);
  const withBadge23 = segs.find((s) =>
    s.endingSpans.some((e) => e.canonicalNumber === 23)
  );
  const withBadge24 = segs.find((s) =>
    s.endingSpans.some((e) => e.canonicalNumber === 24)
  );
  assert.ok(withBadge23, 'Question 23 ending badge should be emitted');
  assert.ok(withBadge24, 'Question 24 ending badge should be emitted');
});

test('computePartEvidenceMap locates evidence lines across all 53 reading parts without dropping or duplicating passage characters', () => {
  const allParts = [
    ...READING_PART_TESTS,
    ...FULL_READING_MOCK_EXAMS.flatMap((m) => m.parts),
  ];

  let totalQuestions = 0;
  let totalLocated = 0;

  for (const part of allParts) {
    const ev = computePartEvidenceMap(part);
    totalQuestions += part.questions.length;
    totalLocated += ev.locatedQuestionKeys.size;

    for (const para of part.passageParagraphs) {
      const spans = ev.paragraphSpans[para.id] ?? [];
      if (part.partNumber === 1) {
        const tokens = buildPart1TokenSegments(para.text, spans);
        const rebuilt = tokens
          .map((t) =>
            t.kind === 'gap'
              ? t.token
              : t.segments.map((s) => s.text).join('')
          )
          .join('');
        assert.equal(
          rebuilt,
          para.text,
          `Part 1 token reconstruction mismatch in ${part.id}/${para.id}`
        );
      } else {
        const segs = buildHighlightedSegments(para.text, spans);
        assert.equal(
          segs.map((s) => s.text).join(''),
          para.text,
          `Paragraph reconstruction mismatch in ${part.id}/${para.id}`
        );
      }
    }

    for (const m of part.matchingTexts ?? []) {
      const spans = ev.matchingTextSpans[m.letter] ?? [];
      const segs = buildHighlightedSegments(m.text, spans);
      assert.equal(
        segs.map((s) => s.text).join(''),
        m.text,
        `Matching text reconstruction mismatch in ${part.id}/${m.letter}`
      );
    }

    if (part.partNumber === 2) {
      for (const q of part.questions) {
        const qKey = `${part.id}::q${q.id}`;
        const pSpans = ev.promptSpans[qKey] ?? [];
        const segs = buildHighlightedSegments(q.prompt, pSpans);
        assert.equal(
          segs.map((s) => s.text).join(''),
          q.prompt,
          `Prompt reconstruction mismatch in ${part.id} Q${q.canonicalNumber}`
        );
      }
    }
  }

  assert.equal(allParts.length, 56);
  assert.equal(totalQuestions, 400);
  // 399/400 match verbatim/sentence segments; the only unmatched question is p4-set1-sleep Q27 ("No comparison... appears in the text.")
  assert.ok(totalLocated >= 399);
});

test('The Power of Positive Feedback (Part 4) and Vertical Farming (Part 5) locate all answer lines accurately', () => {
  const positiveFeedback = READING_PART_TESTS.find(
    (p) => p.id === 'p4-set6-the-power-of-positive-feedback'
  );
  assert.ok(positiveFeedback);
  const pfEv = computePartEvidenceMap(positiveFeedback);
  assert.equal(pfEv.locatedQuestionKeys.size, 9);

  const verticalFarming = READING_PART_TESTS.find(
    (p) => p.id === 'p5-set2-vertical-farming'
  );
  assert.ok(verticalFarming);
  const vfEv = computePartEvidenceMap(verticalFarming);
  assert.equal(vfEv.locatedQuestionKeys.size, 6);
});

test('The Story of Chocolate (Part 3) and The Discovery of X-Rays (Part 4) locate all answer lines accurately', () => {
  const chocolate = READING_PART_TESTS.find(
    (p) => p.id === 'p3-set4-story-of-chocolate'
  );
  assert.ok(chocolate);
  const chocEv = computePartEvidenceMap(chocolate);
  assert.equal(chocEv.locatedQuestionKeys.size, 6);

  const xrays = READING_PART_TESTS.find(
    (p) => p.id === 'p4-set7-discovery-of-x-rays'
  );
  assert.ok(xrays);
  const xrayEv = computePartEvidenceMap(xrays);
  assert.equal(xrayEv.locatedQuestionKeys.size, 9);
});

test('Modern Buildings and Architecture in Uzbekistan (Part 4) locates all 9 answer lines accurately', () => {
  const modernBuildings = READING_PART_TESTS.find(
    (p) => p.id === 'p4-set8-modern-buildings-uzbekistan'
  );
  assert.ok(modernBuildings);
  const ev = computePartEvidenceMap(modernBuildings);
  assert.equal(ev.locatedQuestionKeys.size, 9);
});

test('Part 2 tests map evidence both when quotes are in A-J texts (Case A) and when quotes are in numbered prompts (Case B)', () => {
  const caseA = READING_PART_TESTS.find((p) => p.id === 'p2-set1-books-platforms');
  assert.ok(caseA);
  const evA = computePartEvidenceMap(caseA);
  assert.equal(evA.locatedQuestionKeys.size, 8);
  assert.ok((evA.matchingTextSpans['A'] ?? []).length > 0);

  const caseB = READING_PART_TESTS.find((p) => p.id === 'p2-set2-online-courses');
  assert.ok(caseB);
  const evB = computePartEvidenceMap(caseB);
  assert.equal(evB.locatedQuestionKeys.size, 8);
  assert.ok((evB.promptSpans[`${caseB.id}::q1`] ?? []).length > 0);
  assert.equal(evB.matchingLetterQuestions['I'][0]?.canonicalNumber, 7);
});
