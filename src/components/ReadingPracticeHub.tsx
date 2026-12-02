import React, { useState } from 'react';
import {
  FileText,
  CheckCircle2,
  Eye,
  Trash2,
  Link2,
  Check,
  ClipboardCheck,
  ArrowRight,
  Play,
  Lightbulb,
} from 'lucide-react';
import {
  ExamSectionId,
  ReadingPartNumber,
  ReadingPartTest,
  TestEvaluationSummary,
} from '../types/exam';
import {
  READING_PART_DESCRIPTIONS,
  FullReadingMockExam,
} from '../data/readingTests';
import { formatTimer } from '../utils/scoring';
import { buildShareUrl, copyTextToClipboard } from '../utils/shareLink';

interface ReadingPracticeHubProps {
  allTests: ReadingPartTest[];
  fullMockExams: FullReadingMockExam[];
  attempts: TestEvaluationSummary[];
  onSelectSection: (section: ExamSectionId | 'history' | 'account' | 'home') => void;
  onStartPartByNumber: (partNumber: ReadingPartNumber) => void;
  onStartSpecificPartTest: (test: ReadingPartTest) => void;
  onStartFullTest: (exam?: FullReadingMockExam) => void;
  onReviewAttempt: (attempt: TestEvaluationSummary) => void;
  onClearHistory: () => void;
  showHistoryOnly?: boolean;
}

function getPassagePreviewSnippet(test: ReadingPartTest): string {
  const rawText =
    test.passageParagraphs?.[0]?.text ||
    test.matchingTexts?.[0]?.text ||
    test.subtitle ||
    '';
  const cleaned = rawText
    .replace(/\{\{\d+\}\}/g, '___')
    .replace(/\[\[\d+\]\]/g, '___')
    .replace(/^[A-Z]\.\s*/, '')
    .trim();
  if (!cleaned) {
    return 'Passage on the left, questions on the right.';
  }
  return cleaned.length > 110 ? `${cleaned.slice(0, 110).trim()}...` : cleaned;
}

export const ReadingPracticeHub: React.FC<ReadingPracticeHubProps> = ({
  allTests,
  fullMockExams,
  attempts,
  onStartPartByNumber,
  onStartSpecificPartTest,
  onStartFullTest,
  onReviewAttempt,
  onClearHistory,
  showHistoryOnly = false,
}) => {
  const [selectedPartFilter, setSelectedPartFilter] = useState<
    'all' | ReadingPartNumber
  >('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyItemLink = async (
    e: React.MouseEvent,
    params: { test?: string; mock?: string },
    itemId: string
  ) => {
    e.stopPropagation();
    const url = buildShareUrl(params);
    await copyTextToClipboard(url);
    setCopiedId(itemId);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === itemId ? null : prev));
    }, 2000);
  };

  const partNumbers: ReadingPartNumber[] = [1, 2, 3, 4, 5];
  const visibleParts =
    selectedPartFilter === 'all' ? partNumbers : [selectedPartFilter];

  if (showHistoryOnly) {
    return (
      <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              Results
            </h1>
            <p className="text-[15px] text-slate-500">
              Review your completed practice sessions and full mock tests.
            </p>
          </div>
          {attempts.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl hover:bg-red-100 transition-colors cursor-pointer self-start"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear history</span>
            </button>
          )}
        </div>

        {attempts.length === 0 ? (
          <div className="bg-white border border-slate-200/90 rounded-2xl p-10 text-center space-y-4">
            <FileText className="w-8 h-8 text-slate-400 mx-auto" />
            <div className="space-y-1">
              <h2 className="text-base font-bold text-slate-900">
                No completed tests yet
              </h2>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Start a Reading part or a full mock test to see your score here.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {attempts.map((attempt) => (
              <div
                key={attempt.id}
                className="bg-white border border-slate-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-0.5">
                  <h3 className="text-base font-bold text-slate-900">
                    {attempt.title}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {attempt.correctCount} / {attempt.totalQuestions} correct ·{' '}
                    {attempt.scaledScore} / 75 · {formatTimer(attempt.elapsedSeconds)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                    {attempt.cefrLevel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onReviewAttempt(attempt)}
                    className="px-4 py-2 rounded-xl border border-[#185ADB] text-[#185ADB] font-bold text-xs hover:bg-[#EBF2FF]/60 transition-colors cursor-pointer"
                  >
                    View results
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-9 space-y-8">
      {/* Header */}
      <div className="space-y-1.5">
        <h1 className="text-3xl sm:text-[34px] font-extrabold text-slate-900 tracking-tight">
          Reading
        </h1>
        <p className="text-[15px] text-slate-500">
          35 questions across 5 parts. Take a full mock test or practice a specific part below.
        </p>
      </div>

      {/* Full Reading Mock Exams (Engaging Blue Banner Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {fullMockExams.map((exam) => {
          const firstPartId = exam.parts[0]?.id ?? '';
          const completedExamAttempt = attempts.find(
            (a) =>
              a?.mode === 'full_test' &&
              ((Array.isArray(a.questionResults) &&
                a.questionResults.length > 0 &&
                typeof a.questionResults[0]?.questionKey === 'string' &&
                a.questionResults[0].questionKey.startsWith(
                  `${firstPartId}::`
                )) ||
                a.title === exam.title)
          );

          return (
            <div
              key={exam.id}
              className="relative overflow-hidden bg-gradient-to-br from-[#185ADB] via-[#1D63E8] to-[#2572FF] text-white rounded-2xl p-6 shadow-md shadow-blue-600/10 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
                    <ClipboardCheck className="w-5 h-5 text-white" />
                  </div>
                  {completedExamAttempt ? (
                    <span className="px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold">
                      {completedExamAttempt.cefrLevel} ({completedExamAttempt.scaledScore}/75)
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full bg-white/15 text-blue-50 text-xs font-bold">
                      35 Qs · 60m
                    </span>
                  )}
                </div>
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-white">{exam.title}</h2>
                  <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                    {exam.partsSummary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={(e) =>
                    handleCopyItemLink(e, { mock: exam.id }, exam.id)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedId === exam.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" />
                      <span>Link</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onStartFullTest(exam)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#185ADB] font-bold text-xs sm:text-sm hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                >
                  <span>Start mock test</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Featured Newly Added Passages (Part 3 Science Under Scrutiny & Part 4 The Invention of the Doorbell) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {['p3-set3-science-under-scrutiny', 'p4-set4-invention-of-the-doorbell'].map(
          (featuredId) => {
            const featuredTest = allTests.find((t) => t.id === featuredId);
            if (!featuredTest) return null;
            const isPart3 = featuredTest.partNumber === 3;
            return (
              <div
                key={featuredTest.id}
                className="bg-white border border-slate-200/80 rounded-2xl px-5 py-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                      isPart3
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'bg-violet-50 text-violet-600'
                    }`}
                  >
                    {isPart3 ? (
                      <FileText className="w-5 h-5" />
                    ) : (
                      <Lightbulb className="w-5 h-5" />
                    )}
                  </div>
                  <div className="space-y-0.5">
                    <h2 className="text-[15px] font-bold text-slate-900">
                      {featuredTest.title}
                    </h2>
                    <p className="text-xs text-slate-500">
                      Reading Part {featuredTest.partNumber} ·{' '}
                      {featuredTest.questionRangeLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                  <span className="px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                    Part {featuredTest.partNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => onStartSpecificPartTest(featuredTest)}
                    className="px-4 py-2 rounded-xl border border-[#185ADB] text-[#185ADB] font-bold text-xs hover:bg-[#EBF2FF]/60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Start Part {featuredTest.partNumber}
                  </button>
                </div>
              </div>
            );
          }
        )}
      </div>

      {/* Part Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <h2 className="text-lg font-bold text-slate-900">
          Practice by Part (Parts 1–5)
        </h2>

        <div
          role="tablist"
          aria-label="Filter Reading Parts"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedPartFilter === 'all'}
            onClick={() => setSelectedPartFilter('all')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-colors cursor-pointer ${
              selectedPartFilter === 'all'
                ? 'bg-[#EBF2FF] text-[#185ADB]'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            All Parts
          </button>
          {partNumbers.map((pNum) => (
            <button
              key={pNum}
              type="button"
              role="tab"
              aria-selected={selectedPartFilter === pNum}
              onClick={() => setSelectedPartFilter(pNum)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-colors cursor-pointer ${
                selectedPartFilter === pNum
                  ? 'bg-[#EBF2FF] text-[#185ADB]'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              Part {pNum}
            </button>
          ))}
        </div>
      </div>

      {/* Part-by-Part Sections */}
      <div className="space-y-8">
        {visibleParts.map((pNum) => {
          const meta = READING_PART_DESCRIPTIONS[pNum];
          const rawTestsForPart = allTests.filter((t) => t.partNumber === pNum);
          const testsForPart =
            pNum === 3
              ? [
                  ...rawTestsForPart.filter(
                    (t) => t.id === 'p3-set3-science-under-scrutiny'
                  ),
                  ...rawTestsForPart.filter(
                    (t) => t.id !== 'p3-set3-science-under-scrutiny'
                  ),
                ]
              : pNum === 4
              ? [
                  ...rawTestsForPart.filter(
                    (t) => t.id === 'p4-set4-invention-of-the-doorbell'
                  ),
                  ...rawTestsForPart.filter(
                    (t) => t.id !== 'p4-set4-invention-of-the-doorbell'
                  ),
                ]
              : rawTestsForPart;

          return (
            <section key={pNum} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {meta.name}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {meta.questionRange} ({meta.questionCount} questions) ·{' '}
                    {meta.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartPartByNumber(pNum)}
                  className="px-4 py-2 rounded-xl bg-[#EBF2FF] text-[#185ADB] font-bold text-xs hover:bg-blue-100 transition-colors cursor-pointer self-start sm:self-center shrink-0"
                >
                  Random Part {pNum} test
                </button>
              </div>

              <div
                role="region"
                aria-label={`Part ${pNum} Practice Tests`}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {testsForPart.map((testItem) => {
                  const completedAttempt = attempts.find(
                    (a) =>
                      a?.mode === 'part_random' &&
                      ((Array.isArray(a.questionResults) &&
                        a.questionResults.length > 0 &&
                        typeof a.questionResults[0]?.questionKey === 'string' &&
                        a.questionResults[0].questionKey.startsWith(
                          `${testItem.id}::`
                        )) ||
                        (Array.isArray(a.partBreakdowns) &&
                          a.partBreakdowns.length === 1 &&
                          a.partBreakdowns[0]?.partTitle === testItem.title))
                  );

                  return (
                    <div
                      key={testItem.id}
                      className="bg-white border border-slate-200/80 hover:border-blue-300 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                            Part {pNum} · {testItem.questionRangeLabel}
                          </span>
                          {completedAttempt ? (
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>
                                {completedAttempt.correctCount}/
                                {completedAttempt.totalQuestions}
                              </span>
                            </span>
                          ) : (
                            <span className="text-xs text-slate-400 font-semibold">
                              {testItem.questions.length} Qs
                            </span>
                          )}
                        </div>

                        <h4 className="text-lg font-bold text-slate-900">
                          {testItem.title}
                        </h4>
                        <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                          {getPassagePreviewSnippet(testItem)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) =>
                            handleCopyItemLink(
                              e,
                              { test: testItem.id },
                              testItem.id
                            )
                          }
                          title={`Copy link to ${testItem.title}`}
                          className="py-2.5 px-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                        >
                          {copiedId === testItem.id ? 'Copied' : 'Link'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartSpecificPartTest(testItem)}
                          className="flex-1 py-2.5 px-4 rounded-xl border border-[#185ADB]/80 text-[#185ADB] font-bold text-sm hover:bg-[#EBF2FF]/70 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-[#185ADB]" />
                          <span>{completedAttempt ? 'Continue' : 'Start'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Latest Completed Practice Strip */}
      {attempts.length > 0 && (
        <div className="space-y-3 pt-4">
          <h2 className="text-lg font-bold text-slate-900">
            Recent practice results
          </h2>
          {attempts.slice(0, 3).map((attempt) => (
            <div
              key={attempt.id}
              className="bg-white border border-slate-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-0.5">
                <h3 className="text-base font-bold text-slate-900">
                  {attempt.title}
                </h3>
                <p className="text-sm text-slate-500">
                  {attempt.correctCount} / {attempt.totalQuestions} correct ·{' '}
                  {attempt.scaledScore} / 75
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                  {attempt.cefrLevel}
                </span>
                <button
                  type="button"
                  onClick={() => onReviewAttempt(attempt)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#185ADB] text-[#185ADB] font-bold text-xs hover:bg-[#EBF2FF]/60 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View results</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
