import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowLeft,
  Clock,
  Pause,
  Play,
  Flag,
  Highlighter,
  Eraser,
  Send,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  BarChart3,
  AlertTriangle,
  Link2,
  Check,
  MapPin,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  CDIFontSize,
  CDITheme,
  EvaluatedQuestionResult,
  ReadingPartTest,
  TestEvaluationSummary,
} from '../types/exam';
import {
  evaluateTestSession,
  formatCorrectAnswerDisplay,
  formatTimer,
  getQuestionKey,
  isAnswerCorrect,
} from '../utils/scoring';
import {
  buildHighlightedSegments,
  buildPart1TokenSegments,
  computePartEvidenceMap,
  RenderedTextSegment,
} from '../utils/answerEvidence';
import { EvaluationModal } from './EvaluationModal';
import { buildShareUrl, copyTextToClipboard } from '../utils/shareLink';
import { ThemeMode } from '../utils/theme';
import { ThemeToggleButton } from './ThemeToggleButton';

interface CDITestEnvironmentProps {
  mode: 'part_random' | 'full_test';
  parts: ReadingPartTest[];
  sessionTitle?: string;
  mockExamId?: string;
  appTheme?: ThemeMode;
  onToggleAppTheme?: () => void;
  onExit: () => void;
  onCompleteEvaluation: (summary: TestEvaluationSummary) => void;
}

export const CDITestEnvironment: React.FC<CDITestEnvironmentProps> = ({
  mode,
  parts,
  sessionTitle,
  mockExamId,
  appTheme = 'light',
  onToggleAppTheme,
  onExit,
  onCompleteEvaluation,
}) => {
  const [activePartIndex, setActivePartIndex] = useState<number>(0);
  const activePart = parts[activePartIndex] ?? parts[0];

  // Answers dictionary keyed by `${part.id}::q${q.id}`
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [flaggedKeys, setFlaggedKeys] = useState<Record<string, boolean>>({});
  const [currentQuestionKey, setCurrentQuestionKey] = useState<string>(() => {
    const firstPart = parts[0];
    const firstQ = firstPart?.questions[0];
    return firstPart && firstQ ? getQuestionKey(firstPart.id, firstQ.id) : '';
  });

  // Timer state
  const initialTotalSeconds = useMemo(() => {
    if (mode === 'full_test') return 60 * 60; // 60 minutes for Full Reading Test
    return (parts[0]?.recommendedMinutes ?? 12) * 60;
  }, [mode, parts]);

  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    initialTotalSeconds
  );
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);

  // Accessibility & UI state
  const [fontSize, setFontSize] = useState<CDIFontSize>('normal');
  const [theme, setTheme] = useState<CDITheme>('standard');
  const [leftPaneWidth, setLeftPaneWidth] = useState<number>(50);
  const [isDraggingSplit, setIsDraggingSplit] = useState<boolean>(false);

  // Submission & Review state
  const [evaluationResult, setEvaluationResult] =
    useState<TestEvaluationSummary | null>(null);
  const [showEvaluationModal, setShowEvaluationModal] =
    useState<boolean>(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState<boolean>(false);
  const [showAnswerEvidence, setShowAnswerEvidence] = useState<boolean>(true);
  const [focusedEvidenceKey, setFocusedEvidenceKey] = useState<string | null>(
    null
  );
  const [linkCopied, setLinkCopied] = useState<boolean>(false);

  const handleCopyCurrentTestLink = async () => {
    const shareUrl =
      mode === 'full_test'
        ? buildShareUrl({ mock: mockExamId || 'full-mock-1' })
        : buildShareUrl({ test: activePart.id });
    await copyTextToClipboard(shareUrl);
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2200);
  };

  // Highlighting context menu state
  const [highlightMenu, setHighlightMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
  }>({ visible: false, x: 0, y: 0 });
  const savedRangeRef = useRef<Range | null>(null);
  const mainSplitRef = useRef<HTMLDivElement | null>(null);

  // Reset state when parts change
  useEffect(() => {
    setActivePartIndex(0);
    setUserAnswers({});
    setFlaggedKeys({});
    setEvaluationResult(null);
    setShowEvaluationModal(false);
    setShowSubmitConfirm(false);
    setShowAnswerEvidence(true);
    setFocusedEvidenceKey(null);
    const secs =
      mode === 'full_test'
        ? 3600
        : (parts[0]?.recommendedMinutes ?? 12) * 60;
    setRemainingSeconds(secs);
    setIsTimerRunning(true);
    if (parts[0] && parts[0].questions[0]) {
      setCurrentQuestionKey(
        getQuestionKey(parts[0].id, parts[0].questions[0].id)
      );
    }
    clearAllHighlights();
  }, [parts, mode]);

  // Countdown Timer Effect
  useEffect(() => {
    if (!isTimerRunning || evaluationResult) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isTimerRunning, evaluationResult]);

  // Resizable Split Pane mouse handlers
  useEffect(() => {
    if (!isDraggingSplit) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!mainSplitRef.current) return;
      const rect = mainSplitRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(25, Math.min(75, pct));
      setLeftPaneWidth(clamped);
    };

    const handleMouseUp = () => {
      setIsDraggingSplit(false);
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
    };

    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'col-resize';
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingSplit]);

  // Flatten all questions across parts for bottom navigation
  const flatQuestions = useMemo(() => {
    const list: {
      partIndex: number;
      part: ReadingPartTest;
      question: ReadingPartTest['questions'][number];
      key: string;
      displayNumber: number;
    }[] = [];

    parts.forEach((p, pIdx) => {
      p.questions.forEach((q) => {
        list.push({
          partIndex: pIdx,
          part: p,
          question: q,
          key: getQuestionKey(p.id, q.id),
          displayNumber: q.canonicalNumber,
        });
      });
    });
    return list;
  }, [parts]);

  const handleAnswerChange = (partId: string, qId: number, value: string) => {
    if (evaluationResult) return;
    const key = getQuestionKey(partId, qId);
    setUserAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
    setCurrentQuestionKey(key);
  };

  const toggleFlag = (key: string) => {
    setFlaggedKeys((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const focusOrScrollToQuestion = (key: string) => {
    const reviewCard = document.getElementById(`part1-review-${key}`);
    if (reviewCard) {
      reviewCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const inlineInput = document.getElementById(
      `inline-gap-input-${key}`
    ) as HTMLInputElement | null;
    if (inlineInput) {
      inlineInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      inlineInput.focus();
      return;
    }
    const el = document.getElementById(`question-card-${key}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const navigateToQuestion = (item: (typeof flatQuestions)[number]) => {
    setCurrentQuestionKey(item.key);
    if (item.partIndex !== activePartIndex) {
      setActivePartIndex(item.partIndex);
      setTimeout(() => {
        focusOrScrollToQuestion(item.key);
      }, 60);
    } else {
      focusOrScrollToQuestion(item.key);
    }
  };

  const evidenceMap = useMemo(
    () => computePartEvidenceMap(activePart),
    [activePart]
  );

  const isPostTestHighlightActive = Boolean(
    evaluationResult && showAnswerEvidence
  );

  const questionCorrectMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    if (!evaluationResult) return map;
    parts.forEach((p) => {
      p.questions.forEach((q) => {
        const key = getQuestionKey(p.id, q.id);
        map[key] = isAnswerCorrect(userAnswers[key] ?? '', q.acceptedAnswers);
      });
    });
    return map;
  }, [evaluationResult, parts, userAnswers]);

  const locateQuestionEvidence = (
    questionKey: string,
    targetPartIndex?: number
  ) => {
    setShowEvaluationModal(false);
    setShowAnswerEvidence(true);
    setCurrentQuestionKey(questionKey);
    setFocusedEvidenceKey(questionKey);

    const scrollToTarget = () => {
      const targetEl =
        document.querySelector(`[data-evidence-anchor="${questionKey}"]`) ||
        document.querySelector(`[data-evidence-badge-key="${questionKey}"]`);
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    if (
      targetPartIndex !== undefined &&
      targetPartIndex !== activePartIndex
    ) {
      setActivePartIndex(targetPartIndex);
      window.setTimeout(scrollToTarget, 90);
    } else {
      window.setTimeout(scrollToTarget, 60);
    }

    window.setTimeout(() => {
      setFocusedEvidenceKey((prev) => (prev === questionKey ? null : prev));
    }, 2200);
  };

  const handleLocateFromModal = (item: EvaluatedQuestionResult) => {
    const flatIdx = flatQuestions.findIndex((f) => f.key === item.questionKey);
    const targetPartIdx =
      flatIdx >= 0 ? flatQuestions[flatIdx].partIndex : undefined;
    locateQuestionEvidence(item.questionKey, targetPartIdx);
  };

  const jumpToQuestionFromEvidence = (questionKey: string) => {
    setCurrentQuestionKey(questionKey);
    setFocusedEvidenceKey(questionKey);
    focusOrScrollToQuestion(questionKey);
    window.setTimeout(() => {
      setFocusedEvidenceKey((prev) => (prev === questionKey ? null : prev));
    }, 1800);
  };

  const currentFlatIndex = flatQuestions.findIndex(
    (f) => f.key === currentQuestionKey
  );

  const handlePrevNext = (delta: number) => {
    const targetIdx = currentFlatIndex + delta;
    if (targetIdx >= 0 && targetIdx < flatQuestions.length) {
      navigateToQuestion(flatQuestions[targetIdx]);
    }
  };

  // Text selection highlighting inside passage/questions
  const handlePaneMouseUp = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'SELECT' ||
      target.tagName === 'BUTTON' ||
      target.closest('button, select, input')
    ) {
      return;
    }

    const selection = window.getSelection();
    if (
      selection &&
      !selection.isCollapsed &&
      selection.toString().trim().length > 1
    ) {
      const range = selection.getRangeAt(0).cloneRange();
      savedRangeRef.current = range;
      const rect = range.getBoundingClientRect();
      setHighlightMenu({
        visible: true,
        x: Math.max(
          16,
          Math.min(window.innerWidth - 190, rect.left + rect.width / 2 - 75)
        ),
        y: Math.max(12, rect.top - 42),
      });
    } else {
      setHighlightMenu((prev) =>
        prev.visible ? { ...prev, visible: false } : prev
      );
    }
  };

  const applyHighlight = () => {
    const range = savedRangeRef.current;
    if (!range) {
      setHighlightMenu({ visible: false, x: 0, y: 0 });
      return;
    }

    try {
      const rootNode =
        range.commonAncestorContainer.nodeType === Node.TEXT_NODE
          ? range.commonAncestorContainer.parentNode
          : range.commonAncestorContainer;

      if (rootNode) {
        const walker = document.createTreeWalker(
          rootNode,
          NodeFilter.SHOW_TEXT
        );
        const textNodes: Text[] = [];
        while (walker.nextNode()) {
          const current = walker.currentNode as Text;
          if (
            range.intersectsNode(current) &&
            current.parentElement &&
            current.parentElement.tagName !== 'MARK' &&
            !current.parentElement.closest('button, select, input')
          ) {
            textNodes.push(current);
          }
        }

        textNodes.forEach((node) => {
          const start = node === range.startContainer ? range.startOffset : 0;
          const end =
            node === range.endContainer ? range.endOffset : node.length;
          if (start >= end) return;
          const subRange = document.createRange();
          subRange.setStart(node, start);
          subRange.setEnd(node, end);
          if (!subRange.toString().trim()) return;
          const mark = document.createElement('mark');
          mark.className = 'cdi-highlight';
          mark.title = 'Click to remove highlight';
          mark.onclick = (ev) => {
            ev.stopPropagation();
            const parent = mark.parentNode;
            if (parent) {
              while (mark.firstChild) {
                parent.insertBefore(mark.firstChild, mark);
              }
              parent.removeChild(mark);
              parent.normalize();
            }
          };
          subRange.surroundContents(mark);
        });
      }
    } catch {
      // Ignore cross-boundary selection edge cases
    }

    window.getSelection()?.removeAllRanges();
    savedRangeRef.current = null;
    setHighlightMenu({ visible: false, x: 0, y: 0 });
  };

  function clearAllHighlights() {
    const marks = document.querySelectorAll('mark.cdi-highlight');
    marks.forEach((mark) => {
      const parent = mark.parentNode;
      if (parent) {
        while (mark.firstChild) {
          parent.insertBefore(mark.firstChild, mark);
        }
        parent.removeChild(mark);
        parent.normalize();
      }
    });
    setHighlightMenu({ visible: false, x: 0, y: 0 });
  }

  // Count unanswered questions
  const unansweredCount = useMemo(() => {
    return flatQuestions.filter((f) => !(userAnswers[f.key] ?? '').trim())
      .length;
  }, [flatQuestions, userAnswers]);

  const handleRequestSubmit = () => {
    if (evaluationResult) {
      setShowEvaluationModal(true);
      return;
    }
    if (unansweredCount > 0) {
      setShowSubmitConfirm(true);
    } else {
      finalizeSubmission();
    }
  };

  const finalizeSubmission = () => {
    setShowSubmitConfirm(false);
    setIsTimerRunning(false);
    const elapsed = Math.max(1, initialTotalSeconds - remainingSeconds);
    const summary = evaluateTestSession(
      parts,
      userAnswers,
      elapsed,
      mode,
      sessionTitle
    );
    setEvaluationResult(summary);
    setShowEvaluationModal(true);
    onCompleteEvaluation(summary);
  };

  // Theme & Font Size CSS classes
  const fontSizeClass =
    fontSize === 'small'
      ? 'text-[14px]'
      : fontSize === 'large'
      ? 'text-[18px]'
      : 'text-[16px]';

  const themeWrapperClasses =
    theme === 'c1'
      ? 'cdi-theme-c1 bg-black text-yellow-300'
      : theme === 'c2'
      ? 'cdi-theme-c2 bg-yellow-300 text-black'
      : 'cdi-theme-std bg-slate-100 text-slate-900';

  const paneBgClasses =
    theme === 'c1'
      ? 'bg-neutral-950 text-yellow-300 border-yellow-400/50'
      : theme === 'c2'
      ? 'bg-yellow-200 text-black border-black/40'
      : 'bg-white text-slate-900 border-slate-300';

  const rightPaneBgClasses =
    theme === 'c1'
      ? 'bg-black text-yellow-300'
      : theme === 'c2'
      ? 'bg-yellow-300 text-black'
      : 'bg-slate-50 text-slate-900';

  const cardBgClasses =
    theme === 'c1'
      ? 'bg-neutral-900 text-yellow-300 border-yellow-400/60'
      : theme === 'c2'
      ? 'bg-yellow-100 text-black border-black'
      : 'bg-white text-slate-900 border-slate-200';

  const inputClasses =
    theme === 'c1'
      ? 'bg-black text-yellow-300 border-yellow-400 focus:ring-yellow-400'
      : theme === 'c2'
      ? 'bg-yellow-50 text-black border-black focus:ring-black'
      : 'bg-white text-slate-900 border-slate-300 focus:ring-blue-600 focus:border-blue-600';

  // Renders passage segments with post-test answer evidence highlights & [N] badges
  const renderEvidenceSegments = (
    segments: RenderedTextSegment[],
    seenAnchors: Set<string>
  ) => {
    return segments.map((seg, idx) => {
      if (seg.kind === 'plain') {
        return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
      }

      const isFocused = seg.spans.some(
        (sp) => sp.questionKey === focusedEvidenceKey
      );
      const allCorrect = seg.spans.every(
        (sp) => questionCorrectMap[sp.questionKey]
      );

      let markStyle = '';
      if (theme === 'c1') {
        markStyle = isFocused
          ? 'bg-blue-400 text-black font-bold rounded-xs px-0.5 ring-2 ring-white'
          : 'bg-yellow-300 text-black font-semibold rounded-xs px-0.5';
      } else if (theme === 'c2') {
        markStyle = isFocused
          ? 'bg-blue-900 text-white font-bold rounded-xs px-0.5 ring-2 ring-black'
          : 'bg-black text-yellow-300 font-semibold rounded-xs px-0.5';
      } else {
        markStyle = isFocused
          ? 'bg-blue-100 text-slate-950 border-b-2 border-blue-600 ring-2 ring-blue-500/40 rounded-xs px-0.5'
          : allCorrect
          ? 'bg-emerald-100/90 text-slate-950 border-b-2 border-emerald-500 rounded-xs px-0.5'
          : 'bg-amber-100/95 text-slate-950 border-b-2 border-amber-500 rounded-xs px-0.5';
      }

      let anchorKey: string | undefined;
      for (const sp of seg.spans) {
        if (!seenAnchors.has(sp.questionKey)) {
          seenAnchors.add(sp.questionKey);
          if (!anchorKey) anchorKey = sp.questionKey;
        }
      }

      return (
        <mark
          key={idx}
          data-evidence-anchor={anchorKey}
          className={`${markStyle} transition-colors`}
        >
          {seg.text}
          {seg.endingSpans.map((endSp) => {
            const qCorrect = questionCorrectMap[endSp.questionKey];
            const isBadgeFocused = endSp.questionKey === focusedEvidenceKey;
            const badgeColor =
              theme === 'c1' || theme === 'c2'
                ? 'bg-blue-700 text-white'
                : isBadgeFocused
                ? 'bg-blue-700 text-white'
                : qCorrect
                ? 'bg-emerald-700 text-white'
                : 'bg-amber-700 text-white';

            return (
              <button
                key={`ev-badge-${endSp.questionKey}-${idx}`}
                type="button"
                data-evidence-badge={endSp.canonicalNumber}
                data-evidence-badge-key={endSp.questionKey}
                onClick={(e) => {
                  e.stopPropagation();
                  jumpToQuestionFromEvidence(endSp.questionKey);
                }}
                title={`Question ${endSp.canonicalNumber} answer evidence — click to view question`}
                aria-label={`Answer evidence for Question ${endSp.canonicalNumber}`}
                className={`inline-flex items-center justify-center ml-1 px-1.5 py-0 rounded text-[11px] font-mono-tabular font-extrabold leading-snug align-baseline cursor-pointer transition-transform hover:scale-105 ${badgeColor}`}
              >
                [{endSp.canonicalNumber}]
              </button>
            );
          })}
        </mark>
      );
    });
  };

  // Helper to render text with inline gap inputs (used for Part 1 single-screen passage and Part 5 summary block)
  const renderTextWithInlineGaps = (
    text: string,
    part: ReadingPartTest,
    paragraphId?: string,
    seenAnchors?: Set<string>
  ) => {
    const usePart1Highlights =
      part.partNumber === 1 && isPostTestHighlightActive && paragraphId;

    if (usePart1Highlights) {
      const p1Tokens = buildPart1TokenSegments(
        text,
        evidenceMap.paragraphSpans[paragraphId] ?? []
      );
      const localSeen = seenAnchors ?? new Set<string>();

      return p1Tokens.map((tok, idx) => {
        if (tok.kind === 'text') {
          // If the next token is a gap and immediately after that gap the same question continues,
          // avoid showing duplicate [N] right before the gap input.
          const nextTok = p1Tokens[idx + 1];
          const afterNextTok = p1Tokens[idx + 2];
          const cleanedSegments =
            nextTok?.kind === 'gap' && afterNextTok?.kind === 'text'
              ? tok.segments.map((seg, sIdx) => {
                  if (
                    sIdx !== tok.segments.length - 1 ||
                    seg.endingSpans.length === 0
                  ) {
                    return seg;
                  }
                  const firstSegAfterGap =
                    afterNextTok.segments[0]?.kind === 'plain' &&
                    !afterNextTok.segments[0].text.trim()
                      ? afterNextTok.segments[1]
                      : afterNextTok.segments[0];
                  const nextSpanKeys = new Set(
                    firstSegAfterGap?.spans.map((s) => s.questionKey) ?? []
                  );
                  return {
                    ...seg,
                    endingSpans: seg.endingSpans.filter(
                      (es) => !nextSpanKeys.has(es.questionKey)
                    ),
                  };
                })
              : tok.segments;

          return (
            <React.Fragment key={idx}>
              {renderEvidenceSegments(cleanedSegments, localSeen)}
            </React.Fragment>
          );
        }

        const canonicalNum = tok.questionNum;
        const question = part.questions.find(
          (q) => q.canonicalNumber === canonicalNum || q.id === canonicalNum
        );
        if (!question) {
          return <React.Fragment key={idx}>{tok.token}</React.Fragment>;
        }
        const qKey = getQuestionKey(part.id, question.id);
        const val = userAnswers[qKey] ?? '';
        const displayNum = question.canonicalNumber;
        const isFlagged = Boolean(flaggedKeys[qKey]);
        const isCurrent = currentQuestionKey === qKey;
        const isReviewed = Boolean(evaluationResult);
        const isCorrect =
          isReviewed && isAnswerCorrect(val, question.acceptedAnswers);

        return (
          <span
            key={idx}
            className={`inline-flex items-center mx-1.5 my-1 align-baseline rounded-lg p-0.5 transition-all ${
              isCurrent ? 'ring-2 ring-blue-500/40' : ''
            }`}
          >
            <span className="font-mono-tabular text-xs font-bold mr-1.5 px-2 py-0.5 rounded-md bg-blue-700 text-white">
              {displayNum}
            </span>
            <input
              id={`inline-gap-input-${qKey}`}
              type="text"
              aria-label={`Question ${displayNum} answer`}
              value={val}
              disabled={isReviewed}
              placeholder="one word..."
              onChange={(e) =>
                handleAnswerChange(part.id, question.id, e.target.value)
              }
              onFocus={() => setCurrentQuestionKey(qKey)}
              className={`w-36 sm:w-44 px-3 py-1 text-sm font-semibold rounded-md border outline-none transition ${
                isReviewed
                  ? isCorrect
                    ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                    : 'bg-red-100 border-red-600 text-red-950'
                  : inputClasses
              }`}
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleFlag(qKey);
              }}
              title={isFlagged ? 'Unflag question' : 'Flag question for review'}
              aria-label={`Flag question ${displayNum} for review`}
              className={`ml-1 p-1 rounded border text-xs transition-colors cursor-pointer ${
                isFlagged
                  ? 'bg-amber-100 text-amber-800 border-amber-400'
                  : 'border-transparent text-slate-400 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <Flag className="w-3 h-3" />
            </button>
          </span>
        );
      });
    }

    const tokens = text.split(/(\{\{\d+\}\})/g);
    return tokens.map((token, idx) => {
      const match = token.match(/^\{\{(\d+)\}\}$/);
      if (!match) {
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      }
      const canonicalNum = parseInt(match[1], 10);
      const question = part.questions.find(
        (q) => q.canonicalNumber === canonicalNum || q.id === canonicalNum
      );
      if (!question) {
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      }
      const qKey = getQuestionKey(part.id, question.id);
      const val = userAnswers[qKey] ?? '';
      const displayNum = question.canonicalNumber;
      const isFlagged = Boolean(flaggedKeys[qKey]);
      const isCurrent = currentQuestionKey === qKey;

      const isReviewed = Boolean(evaluationResult);
      const isCorrect =
        isReviewed && isAnswerCorrect(val, question.acceptedAnswers);

      return (
        <span
          key={idx}
          className={`inline-flex items-center mx-1.5 my-1 align-baseline rounded-lg p-0.5 transition-all ${
            isCurrent ? 'ring-2 ring-blue-500/40' : ''
          }`}
        >
          <span className="font-mono-tabular text-xs font-bold mr-1.5 px-2 py-0.5 rounded-md bg-blue-700 text-white">
            {displayNum}
          </span>
          <input
            id={`inline-gap-input-${qKey}`}
            type="text"
            aria-label={`Question ${displayNum} answer`}
            value={val}
            disabled={isReviewed}
            placeholder="one word..."
            onChange={(e) =>
              handleAnswerChange(part.id, question.id, e.target.value)
            }
            onFocus={() => setCurrentQuestionKey(qKey)}
            className={`w-36 sm:w-44 px-3 py-1 text-sm font-semibold rounded-md border outline-none transition ${
              isReviewed
                ? isCorrect
                  ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                  : 'bg-red-100 border-red-600 text-red-950'
                : inputClasses
            }`}
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleFlag(qKey);
            }}
            title={isFlagged ? 'Unflag question' : 'Flag question for review'}
            aria-label={`Flag question ${displayNum} for review`}
            className={`ml-1 p-1 rounded border text-xs transition-colors cursor-pointer ${
              isFlagged
                ? 'bg-amber-100 text-amber-800 border-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <Flag className="w-3 h-3" />
          </button>
        </span>
      );
    });
  };

  // Used letters in Part 2 matching situations
  const usedPart2Letters = useMemo(() => {
    if (activePart.partNumber !== 2) return new Set<string>();
    const set = new Set<string>();
    activePart.questions.forEach((q) => {
      const val = (userAnswers[getQuestionKey(activePart.id, q.id)] ?? '')
        .trim()
        .toUpperCase();
      if (val) set.add(val);
    });
    return set;
  }, [activePart, userAnswers]);

  // Questions to render as standalone cards in the right pane:
  // In Part 5, questions 30–33 (summary_gap) are filled directly inside the Summary Completion box,
  // so only the multiple_choice questions (34–35) need separate cards below the summary box.
  const rightPaneCardQuestions = useMemo(() => {
    if (activePart.partNumber === 5 && activePart.summaryBlock) {
      return activePart.questions.filter((q) => q.type !== 'summary_gap');
    }
    return activePart.questions;
  }, [activePart]);

  // Is this Part 1? In Part 1, the screen is NOT separated into 2; gaps are filled right inside the passage.
  const isSingleScreenPart = activePart.partNumber === 1;

  return (
    <div
      className={`h-screen flex flex-col overflow-hidden select-text ${themeWrapperClasses}`}
    >
      {/* TOP CDI BAR */}
      <header
        className={`px-4 sm:px-6 py-2.5 border-b flex flex-wrap justify-between items-center gap-3 z-20 shrink-0 ${paneBgClasses}`}
      >
        {/* Left: Exit + Active Mode Info */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-800 bg-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Hub</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold">
            <span className="font-bold text-blue-700">
              {mode === 'full_test'
                ? sessionTitle ?? 'Full Multilevel Reading Test'
                : `Part ${activePart.partNumber} Practice`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate max-w-xs">{activePart.title}</span>
          </div>

          <button
            type="button"
            onClick={handleCopyCurrentTestLink}
            title="Copy direct link to this Reading test"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
              linkCopied
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
            }`}
          >
            {linkCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5" />
                <span>Copy Test Link</span>
              </>
            )}
          </button>
        </div>

        {/* Right: Timer + Font Size + Contrast Themes + Clear Highlights */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Timer */}
          <div
            className={`flex items-center gap-2 px-3 py-1 rounded-lg border ${cardBgClasses}`}
          >
            <Clock className="w-4 h-4 text-blue-600 shrink-0" />
            <span
              aria-label="Remaining time"
              className={`font-mono-tabular font-bold text-sm sm:text-base w-14 text-center ${
                remainingSeconds < 180 ? 'text-red-600' : ''
              }`}
            >
              {formatTimer(remainingSeconds)}
            </span>
            {!evaluationResult && (
              <button
                type="button"
                onClick={() => setIsTimerRunning((r) => !r)}
                aria-label={isTimerRunning ? 'Pause timer' : 'Resume timer'}
                className="p-1 rounded hover:bg-slate-200/60 transition-colors cursor-pointer"
              >
                {isTimerRunning ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
              </button>
            )}
          </div>

          {/* Font Size Switcher (A-, A, A+) */}
          <div
            role="group"
            aria-label="Font size controls"
            className="flex items-center bg-slate-200/80 text-slate-900 rounded-lg p-0.5"
          >
            <button
              type="button"
              onClick={() => setFontSize('small')}
              aria-label="Decrease text size"
              className={`px-2 py-0.5 text-xs font-bold rounded-md cursor-pointer transition ${
                fontSize === 'small'
                  ? 'bg-white shadow-2xs'
                  : 'hover:bg-white/60'
              }`}
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => setFontSize('normal')}
              aria-label="Normal text size"
              className={`px-2 py-0.5 text-xs font-bold rounded-md cursor-pointer transition ${
                fontSize === 'normal'
                  ? 'bg-white shadow-2xs'
                  : 'hover:bg-white/60'
              }`}
            >
              A
            </button>
            <button
              type="button"
              onClick={() => setFontSize('large')}
              aria-label="Increase text size"
              className={`px-2 py-0.5 text-xs font-bold rounded-md cursor-pointer transition ${
                fontSize === 'large'
                  ? 'bg-white shadow-2xs'
                  : 'hover:bg-white/60'
              }`}
            >
              A+
            </button>
          </div>

          {/* Accessibility Theme Toggles (Std, C1, C2) */}
          <div
            role="group"
            aria-label="Contrast theme controls"
            className="flex items-center bg-slate-200/80 rounded-lg p-0.5 gap-0.5"
          >
            <button
              type="button"
              onClick={() => setTheme('standard')}
              title="Standard Contrast"
              className={`px-2 py-0.5 text-xs font-bold rounded-md cursor-pointer ${
                theme === 'standard'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-700 hover:bg-white/60'
              }`}
            >
              Std
            </button>
            <button
              type="button"
              onClick={() => setTheme('c1')}
              title="Yellow on Black Contrast"
              className={`px-2 py-0.5 text-xs font-bold bg-black text-yellow-300 rounded-md cursor-pointer ${
                theme === 'c1' ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              C1
            </button>
            <button
              type="button"
              onClick={() => setTheme('c2')}
              title="Black on Yellow Contrast"
              className={`px-2 py-0.5 text-xs font-bold bg-yellow-300 text-black rounded-md cursor-pointer ${
                theme === 'c2' ? 'ring-2 ring-blue-600' : ''
              }`}
            >
              C2
            </button>
          </div>

          {onToggleAppTheme && (
            <ThemeToggleButton
              theme={appTheme}
              onToggle={() => {
                if (theme !== 'standard') setTheme('standard');
                onToggleAppTheme();
              }}
              variant="compact"
            />
          )}

          {/* Clear Highlights */}
          <button
            type="button"
            onClick={clearAllHighlights}
            title="Clear all text highlights"
            className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Clear Highlights</span>
          </button>

          {/* Post-test Answer Evidence Highlights Toggle */}
          {evaluationResult && (
            <button
              type="button"
              onClick={() => setShowAnswerEvidence((v) => !v)}
              aria-pressed={showAnswerEvidence}
              title="Toggle highlighted answer lines in the passage"
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                showAnswerEvidence
                  ? 'bg-emerald-700 text-white border-emerald-700 hover:bg-emerald-800'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              {showAnswerEvidence ? (
                <Eye className="w-3.5 h-3.5" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
              <span>
                {showAnswerEvidence
                  ? 'Answer Highlights: On'
                  : 'Answer Highlights: Off'}
              </span>
            </button>
          )}
        </div>
      </header>

      {/* SUBHEADER: Part Switcher Tabs */}
      <div
        className={`px-4 sm:px-6 py-2 border-b flex flex-wrap items-center justify-between gap-3 text-xs shrink-0 ${
          theme === 'standard'
            ? 'bg-slate-100/90 border-slate-300 text-slate-800'
            : paneBgClasses
        }`}
      >
        {mode === 'full_test' ? (
          <div
            role="tablist"
            aria-label="Exam Parts"
            className="flex items-center gap-1.5 overflow-x-auto"
          >
            {parts.map((p, idx) => {
              const answeredInPart = p.questions.filter((q) =>
                Boolean((userAnswers[getQuestionKey(p.id, q.id)] ?? '').trim())
              ).length;
              const isSelected = idx === activePartIndex;

              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePartIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-lg font-bold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                    isSelected
                      ? 'bg-blue-700 text-white shadow-2xs'
                      : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>Part {p.partNumber}</span>
                  <span className="font-mono-tabular text-[11px] opacity-90">
                    ({answeredInPart}/{p.questions.length})
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="font-bold text-blue-700">
              Part {activePart.partNumber} ({activePart.questionRangeLabel})
            </span>
            <span aria-hidden="true">·</span>
            <span>{activePart.instructions}</span>
          </div>
        )}
      </div>

      {/* INLINE CONFIRMATION BANNER IF SUBMITTING WITH UNANSWERED QUESTIONS */}
      {showSubmitConfirm && (
        <div
          role="alertdialog"
          aria-labelledby="unanswered-confirm-title"
          className="bg-amber-50 border-b border-amber-300 px-6 py-3 flex flex-wrap items-center justify-between gap-4 z-30 text-slate-900"
        >
          <div className="flex items-center gap-2.5 text-sm">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
            <span id="unanswered-confirm-title" className="font-semibold">
              You have {unansweredCount} unanswered question
              {unansweredCount > 1 ? 's' : ''}. Would you like to submit your
              test now anyway?
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowSubmitConfirm(false)}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100 cursor-pointer"
            >
              Continue Working
            </button>
            <button
              type="button"
              onClick={finalizeSubmission}
              className="px-4 py-1.5 text-xs font-bold text-white bg-emerald-700 rounded-md hover:bg-emerald-800 cursor-pointer"
            >
              Submit Test Now
            </button>
          </div>
        </div>
      )}

      {/* MAIN WORKSPACE: SINGLE UNIFIED SCREEN FOR PART 1 vs SPLIT SCREEN FOR PARTS 2–5 */}
      {isSingleScreenPart ? (
        <main
          onMouseUp={handlePaneMouseUp}
          className={`flex-1 overflow-y-auto p-5 sm:p-8 md:p-10 cdi-scrollbar leading-relaxed ${fontSizeClass} ${rightPaneBgClasses}`}
        >
          <div className="max-w-3xl mx-auto space-y-6 pb-12">
            {/* Instruction Header Box */}
            <div className={`p-5 rounded-2xl border shadow-2xs ${cardBgClasses}`}>
              <div className="flex items-center justify-between text-xs font-bold text-blue-700 mb-1.5">
                <span>PART 1 · {activePart.questionRangeLabel.toUpperCase()}</span>
                <span>Fill in each gap right in the text</span>
              </div>
              <p className="text-sm font-medium leading-relaxed">
                {activePart.instructions}
              </p>
            </div>

            {/* Unified Passage Card with Inline Gaps 1–6 */}
            <div
              className={`p-6 sm:p-8 md:p-10 rounded-2xl border shadow-2xs space-y-6 ${paneBgClasses}`}
            >
              <div className="border-b border-slate-200 pb-4 text-center">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {activePart.passageTitle}
                </h1>
              </div>

              {isPostTestHighlightActive && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                  <div className="flex items-center gap-2 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>
                      Answer evidence is highlighted with question badges like{' '}
                      <span className="inline-block bg-emerald-100 border-b-2 border-emerald-500 px-1 rounded-xs text-slate-900">
                        clue text
                        <span className="ml-1 px-1 rounded bg-emerald-700 text-white font-mono-tabular font-bold text-[10px]">
                          [1]
                        </span>
                      </span>
                      .
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    Click any [number] to jump to its explanation
                  </span>
                </div>
              )}

              {(() => {
                const seenAnchors = new Set<string>();
                return (
                  <div className="space-y-5 leading-loose">
                    {activePart.passageParagraphs.map((para) => (
                      <p key={para.id} className="leading-[2.25]">
                        {renderTextWithInlineGaps(
                          para.text,
                          activePart,
                          para.id,
                          seenAnchors
                        )}
                      </p>
                    ))}
                  </div>
                );
              })()}
            </div>

            {/* Post-Submission Inline Review Explanations for Part 1 */}
            {evaluationResult && (
              <div className="space-y-3 pt-2">
                <h2 className="text-base font-bold">
                  Part 1 Answer Review & Explanations
                </h2>
                {activePart.questions.map((q) => {
                  const qKey = getQuestionKey(activePart.id, q.id);
                  const userVal = userAnswers[qKey] ?? '';
                  const isCorrect = isAnswerCorrect(
                    userVal,
                    q.acceptedAnswers
                  );
                  const hasLocatedEvidence =
                    evidenceMap.locatedQuestionKeys.has(qKey);
                  return (
                    <div
                      key={qKey}
                      id={`part1-review-${qKey}`}
                      className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-red-50 border-red-200 text-red-950'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-sm">
                        <span>
                          Gap ({q.canonicalNumber}): Your answer &ldquo;
                          {userVal || '—'}&rdquo;
                        </span>
                        <div className="flex items-center gap-2">
                          {hasLocatedEvidence && (
                            <button
                              type="button"
                              onClick={() => locateQuestionEvidence(qKey)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-white/90 text-blue-700 border border-blue-200 hover:bg-blue-50 cursor-pointer"
                            >
                              <MapPin className="w-3 h-3" />
                              <span>Locate [{q.canonicalNumber}]</span>
                            </button>
                          )}
                          <span className="flex items-center gap-1">
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                                <span>Correct</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-4 h-4 text-red-700" />
                                <span>
                                  Correct Word:{' '}
                                  {formatCorrectAnswerDisplay(q, activePart)}
                                </span>
                              </>
                            )}
                          </span>
                        </div>
                      </div>
                      <p className="italic opacity-85">{q.quote}</p>
                      <p>{q.explanation}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      ) : (
        <main
          ref={mainSplitRef}
          onMouseUp={handlePaneMouseUp}
          className={`flex-1 flex flex-col md:flex-row overflow-hidden relative leading-relaxed ${fontSizeClass}`}
        >
          {/* LEFT PANE: READING PASSAGE OR STATEMENTS A–J */}
          <section
            aria-label="Reading Passage"
            style={{ width: `${leftPaneWidth}%` }}
            className={`max-md:!w-full h-1/2 md:h-full overflow-y-auto p-5 md:p-8 border-b md:border-b-0 md:border-r cdi-scrollbar ${paneBgClasses}`}
          >
            <div className="max-w-3xl mx-auto space-y-5">
              <div className="border-b border-slate-200 pb-3">
                <div className="flex items-center justify-between text-xs font-bold tracking-wide text-slate-500">
                  <span>READING PASSAGE · PART {activePart.partNumber}</span>
                  <span className="font-mono-tabular">
                    {activePart.questionRangeLabel}
                  </span>
                </div>
                <h1 className="text-xl md:text-2xl font-extrabold mt-1 tracking-tight">
                  {activePart.passageTitle}
                </h1>
                {activePart.passageSubtitle && (
                  <p className="text-sm italic opacity-75 mt-1">
                    {activePart.passageSubtitle}
                  </p>
                )}
              </div>

              {isPostTestHighlightActive && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                  <div className="flex items-center gap-2 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>
                      Answer evidence shown inline:{' '}
                      <span className="inline-block bg-emerald-100 border-b-2 border-emerald-500 px-1 rounded-xs text-slate-900">
                        correct line
                        <span className="ml-1 px-1 rounded bg-emerald-700 text-white font-mono-tabular font-bold text-[10px]">
                          [23]
                        </span>
                      </span>{' '}
                      <span className="inline-block bg-amber-100 border-b-2 border-amber-500 px-1 rounded-xs text-slate-900">
                        missed line
                        <span className="ml-1 px-1 rounded bg-amber-700 text-white font-mono-tabular font-bold text-[10px]">
                          [24]
                        </span>
                      </span>
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    Click any [number] to jump to its question
                  </span>
                </div>
              )}

              {/* Part 2 Special Rendering: Statements / Texts A–J */}
              {activePart.partNumber === 2 && activePart.matchingTexts ? (
                (() => {
                  const seenAnchors = new Set<string>();
                  return (
                    <div className="space-y-3.5">
                      {activePart.matchingTexts.map((item) => {
                        const isUsed = usedPart2Letters.has(item.letter);
                        const itemSpans =
                          evidenceMap.matchingTextSpans[item.letter] ?? [];
                        const linkedQuestions =
                          evidenceMap.matchingLetterQuestions[item.letter] ?? [];

                        const renderMatchingBody = () => {
                          if (!isPostTestHighlightActive) return item.text;
                          if (itemSpans.length > 0) {
                            return renderEvidenceSegments(
                              buildHighlightedSegments(item.text, itemSpans),
                              seenAnchors
                            );
                          }
                          if (linkedQuestions.length > 0) {
                            const synthSpans = linkedQuestions.map((lq) => ({
                              start: 0,
                              end: item.text.length,
                              questionId: lq.questionId,
                              canonicalNumber: lq.canonicalNumber,
                              questionKey: lq.questionKey,
                            }));
                            return renderEvidenceSegments(
                              buildHighlightedSegments(item.text, synthSpans),
                              seenAnchors
                            );
                          }
                          return item.text;
                        };

                        return (
                          <div
                            key={item.letter}
                            className={`p-4 rounded-xl border transition-colors ${cardBgClasses} ${
                              isUsed && !isPostTestHighlightActive
                                ? 'opacity-80 border-blue-400'
                                : ''
                            }`}
                          >
                            {item.title ? (
                              <>
                                <div className="flex items-baseline justify-between gap-2 mb-1">
                                  <div className="font-bold">
                                    <span className="inline-block w-7 font-mono-tabular text-blue-700 font-extrabold">
                                      {item.letter})
                                    </span>
                                    <span>{item.title}</span>
                                  </div>
                                  {isUsed && !isPostTestHighlightActive && (
                                    <span className="text-[11px] font-semibold text-blue-700 font-mono-tabular">
                                      Selected
                                    </span>
                                  )}
                                </div>
                                <p className="pl-7 leading-relaxed">
                                  {renderMatchingBody()}
                                </p>
                              </>
                            ) : (
                              <div className="flex items-start justify-between gap-3">
                                <p className="leading-relaxed">
                                  <span className="inline-block w-7 font-mono-tabular text-blue-700 font-extrabold">
                                    {item.letter})
                                  </span>
                                  <span className="font-medium">
                                    {renderMatchingBody()}
                                  </span>
                                </p>
                                {isUsed && !isPostTestHighlightActive && (
                                  <span className="text-[11px] font-semibold text-blue-700 font-mono-tabular shrink-0 pt-0.5">
                                    Selected
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  );
                })()
              ) : (
                /* Standard / Headings Passage Paragraphs */
                (() => {
                  const seenAnchors = new Set<string>();
                  return (
                    <div className="space-y-4">
                      {activePart.passageParagraphs.map((para) => {
                        const paraSpans =
                          evidenceMap.paragraphSpans[para.id] ?? [];
                        return (
                          <p key={para.id} className="leading-relaxed">
                            {para.label && (
                              <strong className="text-blue-700 font-extrabold mr-2 font-mono-tabular">
                                {para.label}.
                              </strong>
                            )}
                            {isPostTestHighlightActive && paraSpans.length > 0
                              ? renderEvidenceSegments(
                                  buildHighlightedSegments(
                                    para.text,
                                    paraSpans
                                  ),
                                  seenAnchors
                                )
                              : para.text}
                          </p>
                        );
                      })}
                    </div>
                  );
                })()
              )}
            </div>
          </section>

          {/* DRAGGABLE SPLIT RESIZER BAR */}
          <div
            role="separator"
            aria-orientation="vertical"
            title="Drag to resize panels (Double-click to reset 50/50)"
            onMouseDown={() => setIsDraggingSplit(true)}
            onDoubleClick={() => setLeftPaneWidth(50)}
            className="hidden md:flex w-2.5 bg-slate-300 hover:bg-blue-600 transition-colors cursor-col-resize items-center justify-center z-10 shrink-0 select-none"
          >
            <span className="text-[10px] text-slate-700 font-bold leading-none">
              ⋮
            </span>
          </div>

          {/* RIGHT PANE: QUESTIONS */}
          <section
            aria-label="Exam Questions"
            style={{ width: `${100 - leftPaneWidth}%` }}
            className={`max-md:!w-full h-1/2 md:h-full overflow-y-auto p-5 md:p-8 cdi-scrollbar ${rightPaneBgClasses}`}
          >
            <div className="max-w-3xl mx-auto space-y-6 pb-12">
              {/* Instruction Card & Part 3 List of Headings / Part 5 Summary Block */}
              <div className={`p-5 rounded-xl border ${cardBgClasses}`}>
                <div className="text-xs font-bold text-blue-700 mb-1">
                  {activePart.questionRangeLabel} · Instructions
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  {activePart.instructions}
                </p>

                {/* Part 3: List of Headings Box (A–H) */}
                {activePart.partNumber === 3 && activePart.headingsList && (
                  <div
                    className={`mt-4 border-2 border-slate-800 rounded-lg p-4 ${
                      theme === 'standard' ? 'bg-slate-50' : ''
                    }`}
                  >
                    <h2 className="font-bold text-center border-b border-slate-300 pb-2 mb-3 tracking-wide text-sm">
                      LIST OF HEADINGS
                    </h2>
                    <ul className="grid grid-cols-1 gap-2 text-sm font-medium">
                      {activePart.headingsList.map((h) => (
                        <li key={h.letter} className="flex items-baseline">
                          <span className="font-bold w-7 font-mono-tabular shrink-0 text-blue-700">
                            {h.letter})
                          </span>
                          <span>{h.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Part 5: Summary Completion Box with Inline Gaps (30–33 filled right here) */}
                {activePart.partNumber === 5 && activePart.summaryBlock && (
                  <div
                    className={`mt-4 border border-slate-300 rounded-xl p-5 space-y-3 ${
                      theme === 'standard' ? 'bg-slate-50' : ''
                    }`}
                  >
                    <div className="text-xs font-bold text-blue-700">
                      {activePart.summaryBlock.title ?? 'Summary Completion'}
                    </div>
                    <p className="text-xs opacity-80">
                      {activePart.summaryBlock.instruction}
                    </p>
                    <div className="space-y-3 text-sm leading-loose pt-1">
                      {activePart.summaryBlock.paragraphs.map((pText, sIdx) => (
                        <p key={sIdx} className="leading-[2.2]">
                          {renderTextWithInlineGaps(pText, activePart)}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* QUESTIONS LIST */}
              <div className="space-y-4">
                {rightPaneCardQuestions.map((q) => {
                  const qKey = getQuestionKey(activePart.id, q.id);
                  const userVal = userAnswers[qKey] ?? '';
                  const isFlagged = Boolean(flaggedKeys[qKey]);
                  const isCurrent = currentQuestionKey === qKey;
                  const displayNum = q.canonicalNumber;

                  const isReviewed = Boolean(evaluationResult);
                  const isCorrect =
                    isReviewed && isAnswerCorrect(userVal, q.acceptedAnswers);

                  return (
                    <div
                      key={qKey}
                      id={`question-card-${qKey}`}
                      onClick={() => setCurrentQuestionKey(qKey)}
                      className={`p-4 rounded-xl border transition-all ${cardBgClasses} ${
                        isCurrent ? 'ring-2 ring-blue-600' : ''
                      } ${
                        isReviewed
                          ? isCorrect
                            ? 'border-emerald-500'
                            : 'border-red-500'
                          : ''
                      }`}
                    >
                      {/* Question Header: Number + Prompt + Flag Button */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-start gap-2.5">
                          <span className="inline-flex items-center justify-center min-w-7 h-7 px-2 rounded-full bg-slate-900 text-white text-xs font-bold font-mono-tabular shrink-0">
                            {displayNum}
                          </span>
                          <span className="font-semibold leading-snug pt-0.5">
                            {isPostTestHighlightActive &&
                            (evidenceMap.promptSpans[qKey]?.length ?? 0) > 0
                              ? renderEvidenceSegments(
                                  buildHighlightedSegments(
                                    q.prompt,
                                    evidenceMap.promptSpans[qKey]
                                  ),
                                  new Set<string>()
                                )
                              : q.prompt}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFlag(qKey);
                          }}
                          aria-label={`Flag question ${displayNum} for review`}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
                            isFlagged
                              ? 'bg-amber-100 text-amber-900 border-amber-400'
                              : 'border-slate-300 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <Flag className="w-3 h-3" />
                          <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
                        </button>
                      </div>

                      {/* Question Control by Type */}
                      <div className="pl-9">
                        {/* Matching Situations (A–J) */}
                        {q.type === 'matching_situations' &&
                          activePart.matchingTexts && (
                            <div className="space-y-2.5">
                              <select
                                aria-label={`Question ${displayNum} matching text`}
                                value={userVal}
                                disabled={isReviewed}
                                onChange={(e) =>
                                  handleAnswerChange(
                                    activePart.id,
                                    q.id,
                                    e.target.value
                                  )
                                }
                                className={`w-full p-2.5 border rounded-lg text-sm font-medium outline-none focus:ring-2 ${inputClasses}`}
                              >
                                <option value="">
                                  -- Select Matching Text (A–J) --
                                </option>
                                {activePart.matchingTexts.map((m) => (
                                  <option key={m.letter} value={m.letter}>
                                    {m.letter}) {m.title ?? m.text}
                                  </option>
                                ))}
                              </select>

                              {/* Quick Letter Buttons A–J */}
                              <div className="flex flex-wrap gap-1.5">
                                {activePart.matchingTexts.map((m) => {
                                  const isSelected = userVal === m.letter;
                                  return (
                                    <button
                                      key={m.letter}
                                      type="button"
                                      disabled={isReviewed}
                                      onClick={() =>
                                        handleAnswerChange(
                                          activePart.id,
                                          q.id,
                                          isSelected ? '' : m.letter
                                        )
                                      }
                                      className={`w-8 h-8 rounded-md text-xs font-mono-tabular font-bold border transition-colors cursor-pointer ${
                                        isSelected
                                          ? 'bg-blue-700 text-white border-blue-700'
                                          : 'bg-slate-100 text-slate-800 border-slate-300 hover:border-blue-500'
                                      }`}
                                    >
                                      {m.letter}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                        {/* Matching Headings (A–H) */}
                        {q.type === 'matching_headings' &&
                          activePart.headingsList && (
                            <select
                              aria-label={`Question ${displayNum} heading`}
                              value={userVal}
                              disabled={isReviewed}
                              onChange={(e) =>
                                handleAnswerChange(
                                  activePart.id,
                                  q.id,
                                  e.target.value
                                )
                              }
                              className={`w-full p-2.5 border rounded-lg text-sm font-medium outline-none focus:ring-2 ${inputClasses}`}
                            >
                              <option value="">-- Choose Heading --</option>
                              {activePart.headingsList.map((h) => (
                                <option key={h.letter} value={h.letter}>
                                  {h.letter}) {h.text}
                                </option>
                              ))}
                            </select>
                          )}

                        {/* Multiple Choice (A–D) or True / False / No Information */}
                        {(q.type === 'multiple_choice' ||
                          q.type === 'true_false_ng') &&
                          q.options && (
                            <div
                              className={
                                q.type === 'true_false_ng'
                                  ? 'flex flex-wrap gap-3'
                                  : 'space-y-2'
                              }
                            >
                              {q.options.map((opt) => {
                                const isSelected = userVal === opt.label;
                                const selectedOptionClass =
                                  theme === 'c1'
                                    ? 'bg-yellow-400/20 border-yellow-300 text-yellow-200 font-bold'
                                    : theme === 'c2'
                                    ? 'bg-black text-yellow-300 border-black font-bold'
                                    : 'bg-blue-50 border-blue-600 text-slate-950 font-semibold';
                                const unselectedOptionClass =
                                  theme === 'c1'
                                    ? 'border-yellow-400/40 hover:bg-yellow-400/10'
                                    : theme === 'c2'
                                    ? 'border-black/50 hover:bg-black/10'
                                    : 'border-slate-200 hover:bg-slate-100/60';

                                return (
                                  <label
                                    key={opt.label}
                                    className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                                      isSelected
                                        ? selectedOptionClass
                                        : unselectedOptionClass
                                    }`}
                                  >
                                    <input
                                      type="radio"
                                      name={`radio-${qKey}`}
                                      value={opt.label}
                                      disabled={isReviewed}
                                      checked={isSelected}
                                      onChange={() =>
                                        handleAnswerChange(
                                          activePart.id,
                                          q.id,
                                          opt.label
                                        )
                                      }
                                      className="w-4 h-4 text-blue-700 accent-blue-700"
                                    />
                                    <span>
                                      <strong className="font-mono-tabular mr-1">
                                        {opt.label})
                                      </strong>{' '}
                                      {opt.text}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          )}

                        {/* Post-Submission Inline Review Box */}
                        {isReviewed && (
                          <div
                            className={`mt-3 p-3 rounded-lg border text-xs space-y-1 ${
                              isCorrect
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                                : 'bg-red-50 border-red-200 text-red-950'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                              <div className="flex items-center gap-1.5">
                                {isCorrect ? (
                                  <>
                                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                                    <span>Correct</span>
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="w-4 h-4 text-red-700" />
                                    <span>
                                      Incorrect — Correct Answer:{' '}
                                      {formatCorrectAnswerDisplay(
                                        q,
                                        activePart
                                      )}
                                    </span>
                                  </>
                                )}
                              </div>
                              {(evidenceMap.locatedQuestionKeys.has(qKey) ||
                                (activePart.partNumber === 2 &&
                                  Boolean(activePart.matchingTexts))) && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    locateQuestionEvidence(qKey);
                                  }}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/90 text-blue-700 border border-blue-200 hover:bg-blue-50 text-[11px] font-bold cursor-pointer"
                                >
                                  <MapPin className="w-3 h-3" />
                                  <span>Locate [{displayNum}]</span>
                                </button>
                              )}
                            </div>
                            <p className="italic opacity-85">{q.quote}</p>
                            <p>{q.explanation}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* BOTTOM CDI NAVIGATION FOOTER */}
      <footer
        className={`px-4 sm:px-6 py-2.5 border-t flex items-center justify-between gap-4 z-20 shrink-0 ${paneBgClasses}`}
      >
        {/* Question Number Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 flex-1 cdi-scrollbar">
          <span className="text-xs font-semibold opacity-70 mr-1 hidden sm:inline shrink-0">
            Questions:
          </span>
          {flatQuestions.map((item) => {
            const isAnswered = Boolean((userAnswers[item.key] ?? '').trim());
            const isFlagged = Boolean(flaggedKeys[item.key]);
            const isCurrent = item.key === currentQuestionKey;
            const isReviewed = Boolean(evaluationResult);
            const isCorrect =
              isReviewed &&
              isAnswerCorrect(
                userAnswers[item.key],
                item.question.acceptedAnswers
              );

            let btnStyle =
              'bg-slate-100 text-slate-700 border-slate-300 hover:border-blue-500';
            if (isReviewed) {
              btnStyle = isCorrect
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-red-600 text-white border-red-600';
            } else if (isAnswered) {
              btnStyle = 'bg-blue-700 text-white border-blue-700';
            }

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => navigateToQuestion(item)}
                aria-label={`Go to question ${item.displayNumber}`}
                className={`w-8 h-8 rounded-lg text-xs font-mono-tabular font-bold border flex items-center justify-center relative shrink-0 transition-all cursor-pointer ${btnStyle} ${
                  isCurrent ? 'ring-2 ring-blue-500 ring-offset-1' : ''
                }`}
              >
                <span>{item.displayNumber}</span>
                {isFlagged && (
                  <span
                    title="Flagged for review"
                    className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border border-white"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Prev / Next + Submit Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={currentFlatIndex <= 0}
            onClick={() => handlePrevNext(-1)}
            aria-label="Previous question"
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <button
            type="button"
            disabled={currentFlatIndex >= flatQuestions.length - 1}
            onClick={() => handlePrevNext(1)}
            aria-label="Next question"
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleRequestSubmit}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors shadow-xs cursor-pointer whitespace-nowrap"
          >
            {evaluationResult ? (
              <>
                <BarChart3 className="w-4 h-4" />
                <span>Score Report</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Finish Test</span>
              </>
            )}
          </button>
        </div>
      </footer>

      {/* FLOATING TEXT SELECTION HIGHLIGHT MENU */}
      {highlightMenu.visible && (
        <div
          style={{ left: highlightMenu.x, top: highlightMenu.y }}
          className="fixed bg-slate-900 text-white text-xs rounded-lg shadow-lg py-1.5 px-3 z-50 flex items-center gap-2.5 border border-slate-700"
        >
          <button
            type="button"
            onClick={applyHighlight}
            className="hover:text-yellow-300 flex items-center gap-1.5 font-semibold cursor-pointer"
          >
            <Highlighter className="w-3.5 h-3.5 text-yellow-400" />
            <span>Highlight</span>
          </button>
          <span className="text-slate-600">|</span>
          <button
            type="button"
            onClick={clearAllHighlights}
            className="hover:text-red-300 flex items-center gap-1.5 font-semibold cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>
        </div>
      )}

      {/* SCORE & DETAILED EXPLANATION MODAL */}
      {showEvaluationModal && evaluationResult && (
        <EvaluationModal
          evaluation={evaluationResult}
          onClose={() => setShowEvaluationModal(false)}
          onBackToHub={onExit}
          onLocateQuestion={handleLocateFromModal}
        />
      )}
    </div>
  );
};
