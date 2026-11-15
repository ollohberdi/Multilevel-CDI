import React, { useState, useRef } from 'react';
import {
  BookOpen,
  Headphones,
  PenTool,
  Mic,
  Play,
  Clock,
  FileText,
  CheckCircle2,
  Eye,
  Trash2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Link2,
  Check,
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
  onSelectSection: (section: ExamSectionId) => void;
  onStartPartByNumber: (partNumber: ReadingPartNumber) => void;
  onStartSpecificPartTest: (test: ReadingPartTest) => void;
  onStartFullTest: (exam?: FullReadingMockExam) => void;
  onReviewAttempt: (attempt: TestEvaluationSummary) => void;
  onClearHistory: () => void;
  showHistoryOnly?: boolean;
}

export const ReadingPracticeHub: React.FC<ReadingPracticeHubProps> = ({
  allTests,
  fullMockExams,
  attempts,
  onSelectSection,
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

  const recyclerRefs = useRef<Partial<Record<ReadingPartNumber, HTMLDivElement | null>>>({});

  const scrollRecycler = (partNum: ReadingPartNumber, direction: 'left' | 'right') => {
    const container = recyclerRefs.current[partNum];
    if (!container) return;
    const scrollAmount = direction === 'left' ? -540 : 540;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const partNumbers: ReadingPartNumber[] = [1, 2, 3, 4, 5];
  const visibleParts =
    selectedPartFilter === 'all' ? partNumbers : [selectedPartFilter];

  if (showHistoryOnly) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Practice Test Results & CEFR Reports
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Review your completed Part 1–5 CDI practice sessions and Full 35-Question Reading tests.
            </p>
          </div>
          {attempts.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors cursor-pointer self-start"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          )}
        </div>

        {attempts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-4">
            <FileText className="w-8 h-8 text-slate-400 mx-auto" />
            <div className="space-y-1">
              <h2 className="text-base font-bold text-slate-900">
                No Completed Practice Tests Yet
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Complete a Reading Part test (Parts 1–5) or a Full 35-Question Reading test to see your Multilevel scaled score and detailed answer explanations here.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onStartPartByNumber(1)}
                className="px-4 py-2.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
              >
                Start Part 1 Practice
              </button>
              <button
                type="button"
                onClick={() => onStartFullTest(fullMockExams[0])}
                className="px-4 py-2.5 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Start Full Reading Test
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-5">Test Title</th>
                    <th className="py-3.5 px-5">Mode</th>
                    <th className="py-3.5 px-5 text-right">Raw Score</th>
                    <th className="py-3.5 px-5 text-right">Multilevel Scale</th>
                    <th className="py-3.5 px-5">CEFR Band</th>
                    <th className="py-3.5 px-5 text-right">Time Spent</th>
                    <th className="py-3.5 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {attempts.map((attempt) => (
                    <tr
                      key={attempt.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-3.5 px-5 font-semibold text-slate-900">
                        {attempt.title}
                      </td>
                      <td className="py-3.5 px-5 text-xs text-slate-600">
                        {attempt.mode === 'full_test'
                          ? 'Full Reading Exam (Parts 1–5)'
                          : 'Single Part Practice'}
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono-tabular font-semibold text-slate-900">
                        {attempt.correctCount} / {attempt.totalQuestions} (
                        {attempt.percentage}%)
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono-tabular font-bold text-blue-700">
                        {attempt.scaledScore} / 75
                      </td>
                      <td className="py-3.5 px-5 font-mono-tabular font-semibold text-slate-800">
                        {attempt.cefrLevel} · Band {attempt.ieltsEquivalent}
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono-tabular text-slate-600">
                        {formatTimer(attempt.elapsedSeconds)}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => onReviewAttempt(attempt)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Review Proof</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-10">
      {/* Hero & 4-Section Multilevel Exam Selector */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200/80 pb-7">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-blue-700">
              <span>Uzbekistan National Multilevel Exam</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-600 font-medium">CEFR B1 / B2 / C1 Computer-Delivered Format</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
              Multilevel Exam Practice Platform
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Prepare for the Uzbekistan Multilevel language exam in an authentic Computer-Delivered (CDI) workspace with text highlighting, contrast themes, question flagging, and detailed answer explanations.
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm font-mono-tabular text-slate-700 shrink-0 bg-white border border-slate-200/90 rounded-xl px-5 py-3.5">
            <div>
              <span className="text-xs text-slate-500 block font-sans">Reading Modules</span>
              <span className="text-base sm:text-lg font-bold text-slate-900 whitespace-nowrap">
                Parts 1–5 · 35 Qs
              </span>
            </div>
            <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
            <div>
              <span className="text-xs text-slate-500 block font-sans">Completed</span>
              <span className="text-base sm:text-lg font-bold text-blue-700 whitespace-nowrap">
                {attempts.length} {attempts.length === 1 ? 'Test' : 'Tests'}
              </span>
            </div>
          </div>
        </div>

        {/* 4 Multilevel Exam Sections Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1. Reading (Active) */}
          <button
            type="button"
            onClick={() => onSelectSection('reading')}
            className="text-left p-5 rounded-2xl bg-white border-2 border-blue-600 shadow-xs transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-base font-bold text-slate-900 block">
                    Reading
                  </span>
                  <span className="text-xs text-slate-500">5 Parts · 35 Questions</span>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Active</span>
              </span>
            </div>
            <div className="text-xs text-blue-700 font-semibold flex items-center justify-between pt-2 border-t border-slate-100">
              <span>Part Practice & Full Tests Ready</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          {/* 2. Listening */}
          <button
            type="button"
            onClick={() => onSelectSection('listening')}
            className="text-left p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-base font-bold text-slate-800 block">
                    Listening
                  </span>
                  <span className="text-xs text-slate-500">6 Parts · 35 Questions</span>
                </div>
              </div>
              <span className="text-xs font-medium text-slate-400">Upcoming</span>
            </div>
            <div className="text-xs text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100">
              <span>40 Mins · View syllabus</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </button>

          {/* 3. Writing */}
          <button
            type="button"
            onClick={() => onSelectSection('writing')}
            className="text-left p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center">
                  <PenTool className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-base font-bold text-slate-800 block">
                    Writing
                  </span>
                  <span className="text-xs text-slate-500">Task 1 & Task 2</span>
                </div>
              </div>
              <span className="text-xs font-medium text-slate-400">Upcoming</span>
            </div>
            <div className="text-xs text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100">
              <span>60 Mins · View syllabus</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </button>

          {/* 4. Speaking (Active) */}
          <button
            type="button"
            onClick={() => onSelectSection('speaking')}
            className="text-left p-5 rounded-2xl bg-white border border-blue-200 hover:border-blue-500 shadow-2xs transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-base font-bold text-slate-900 block">
                    Speaking
                  </span>
                  <span className="text-xs text-slate-500">
                    Parts 1.1, 1.2, 2 & 3
                  </span>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Active</span>
              </span>
            </div>
            <div className="text-xs text-blue-700 font-semibold flex items-center justify-between pt-2 border-t border-slate-100">
              <span>Voice Recorder & 1-File Audio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </section>

      {/* FULL MULTILEVEL READING EXAM BANNER */}
      <section aria-label="Full Reading Exam">
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tabular">
                <span className="font-bold text-blue-300 tracking-wide font-sans">
                  FULL MULTILEVEL READING EXAMS
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  <span>60 Minutes · 35 Questions · 0–75 Standard Scale</span>
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-blue-300 font-semibold">
                  {fullMockExams.length} Full Mock Tests Available
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Full Multilevel Reading Tests (All 5 Parts · Questions 1–35)
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Take a complete, standalone 60-minute Computer-Delivered Reading mock exam covering all 5 parts and receive your 0–75 Multilevel score and CEFR certificate band.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  onClick={() => onStartFullTest(exam)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onStartFullTest(exam);
                    }
                  }}
                  className="rounded-xl border border-slate-700/80 bg-slate-800/70 hover:bg-slate-800 hover:border-blue-400 p-5 flex flex-col justify-between gap-4 transition-all group text-left cursor-pointer"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-blue-300 bg-blue-950/80 border border-blue-800/60 px-2.5 py-1 rounded-md font-mono-tabular">
                        Mock Test {exam.testNumber} · 35 Questions · 60m
                      </span>
                      {completedExamAttempt && (
                        <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 font-mono-tabular">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>
                            {completedExamAttempt.correctCount}/
                            {completedExamAttempt.totalQuestions} (
                            {completedExamAttempt.scaledScore}/75 ·{' '}
                            {completedExamAttempt.cefrLevel})
                          </span>
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                        {exam.title}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1 font-mono-tabular">
                        {exam.partsSummary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-700/60 gap-2">
                    <button
                      type="button"
                      onClick={(e) =>
                        handleCopyItemLink(e, { mock: exam.id }, exam.id)
                      }
                      title="Copy direct link to this Full Reading Mock Exam"
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        copiedId === exam.id
                          ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700'
                          : 'bg-slate-900/70 text-slate-300 border-slate-700 hover:text-white hover:border-slate-500'
                      }`}
                    >
                      {copiedId === exam.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Link Copied!</span>
                        </>
                      ) : (
                        <>
                          <Link2 className="w-3.5 h-3.5" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                    <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-950 bg-white group-hover:bg-blue-50 rounded-lg transition-colors shadow-2xs">
                      <Play className="w-3.5 h-3.5 fill-current text-blue-700" />
                      <span>Start Full Test {exam.testNumber}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Part-by-Part CDI Practice Directory (Parts 1, 2, 3, 4, 5) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Reading Parts 1–5 Practice
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Choose any reading part or select a specific test card from the horizontal recycler view below.
            </p>
          </div>

          {/* Interactive Part Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter Reading Parts"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedPartFilter === 'all'}
              onClick={() => setSelectedPartFilter('all')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                selectedPartFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Parts (1–5)
            </button>
            {partNumbers.map((pNum) => (
              <button
                key={pNum}
                type="button"
                role="tab"
                aria-selected={selectedPartFilter === pNum}
                onClick={() => setSelectedPartFilter(pNum)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedPartFilter === pNum
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Part {pNum}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {visibleParts.map((pNum) => {
            const meta = READING_PART_DESCRIPTIONS[pNum];
            const testsForPart = allTests.filter((t) => t.partNumber === pNum);
            const officialTest = testsForPart[0];
            const hasHorizontalRecycler = testsForPart.length > 1;

            return (
              <div
                key={pNum}
                className="bg-white border border-slate-200/90 hover:border-blue-300 rounded-2xl p-6 transition-colors shadow-2xs space-y-5"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono-tabular">
                      <span className="font-bold text-blue-700">
                        {meta.questionRange}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{meta.questionCount} Questions</span>
                      {officialTest && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{officialTest.recommendedMinutes} mins</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-slate-700">
                        {testsForPart.length}{' '}
                        {testsForPart.length === 1 ? 'Test' : 'Tests'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>CEFR {meta.cefrFocus}</span>
                      <span aria-hidden="true">·</span>
                      <span>{meta.taskFormat}</span>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h3 className="text-lg font-bold text-slate-900">
                        {meta.name}
                      </h3>
                      {testsForPart.length === 1 && officialTest && (
                        <span className="text-sm font-semibold text-blue-700">
                          — {officialTest.title}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600">{meta.description}</p>
                  </div>

                  {hasHorizontalRecycler ? (
                    <div className="flex items-center gap-2.5 shrink-0 self-start md:self-center">
                      <span className="text-xs font-semibold text-slate-500">
                        Select a test ({testsForPart.length} available)
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => scrollRecycler(pNum, 'left')}
                          aria-label={`Scroll Part ${pNum} tests left`}
                          className="w-8 h-8 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => scrollRecycler(pNum, 'right')}
                          aria-label={`Scroll Part ${pNum} tests right`}
                          className="w-8 h-8 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    officialTest && (
                      <button
                        type="button"
                        onClick={() => onStartSpecificPartTest(officialTest)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-center shadow-2xs"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Start Part {pNum} Practice</span>
                      </button>
                    )
                  )}
                </div>

                {/* Horizontal Recycler View for Choosing a Specific Part Test */}
                {hasHorizontalRecycler && (
                  <div className="pt-2 border-t border-slate-100">
                    <div
                      ref={(el) => {
                        recyclerRefs.current[pNum] = el;
                      }}
                      role="region"
                      aria-label={`Part ${pNum} Practice Tests`}
                      className="flex items-stretch gap-3.5 overflow-x-auto pb-2 pt-1 snap-x snap-mandatory scroll-smooth cdi-scrollbar"
                    >
                      {testsForPart.map((testItem, idx) => {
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
                            onClick={() => onStartSpecificPartTest(testItem)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                onStartSpecificPartTest(testItem);
                              }
                            }}
                            className="min-w-[235px] sm:min-w-[250px] max-w-[250px] shrink-0 snap-start rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/50 hover:border-blue-400 p-4 flex flex-col justify-between gap-3.5 transition-all group text-left cursor-pointer"
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-blue-700 bg-blue-100/80 px-2.5 py-0.5 rounded-md font-mono-tabular">
                                  Test {idx + 1}
                                </span>
                                {completedAttempt ? (
                                  <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1 font-mono-tabular">
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>
                                      {completedAttempt.correctCount}/{completedAttempt.totalQuestions}
                                    </span>
                                  </span>
                                ) : (
                                  <span className="text-[11px] text-slate-500 font-mono-tabular">
                                    {testItem.questions.length} Qs · {testItem.recommendedMinutes}m
                                  </span>
                                )}
                              </div>

                              <div>
                                <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1">
                                  {testItem.title}
                                </h4>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  {testItem.questionRangeLabel} · CEFR {testItem.cefrTarget}
                                </p>
                              </div>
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
                                title={`Copy direct link to ${testItem.title}`}
                                className={`inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
                                  copiedId === testItem.id
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                                }`}
                              >
                                {copiedId === testItem.id ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Link2 className="w-3.5 h-3.5" />
                                    <span>Link</span>
                                  </>
                                )}
                              </button>
                              <div className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold text-white bg-blue-700 group-hover:bg-blue-800 transition-colors shadow-2xs">
                                <Play className="w-3 h-3 fill-current" />
                                <span>Start Test {idx + 1}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Attempts Summary at bottom if user has completed any test */}
      {attempts.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Recent Test Results
            </h2>
            <span className="text-xs text-slate-500 font-mono-tabular">
              Showing latest {Math.min(attempts.length, 5)} of {attempts.length}
            </span>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Test</th>
                    <th className="py-3 px-4 text-right">Score</th>
                    <th className="py-3 px-4 text-right">Multilevel Scale</th>
                    <th className="py-3 px-4">CEFR Band</th>
                    <th className="py-3 px-4 text-right">Review</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {attempts.slice(0, 5).map((attempt) => (
                    <tr key={attempt.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-semibold text-slate-900">
                        {attempt.title}
                      </td>
                      <td className="py-3 px-4 text-right font-mono-tabular">
                        {attempt.correctCount} / {attempt.totalQuestions} (
                        {attempt.percentage}%)
                      </td>
                      <td className="py-3 px-4 text-right font-mono-tabular font-bold text-blue-700">
                        {attempt.scaledScore} / 75
                      </td>
                      <td className="py-3 px-4 font-mono-tabular">
                        {attempt.cefrLevel} ({attempt.ieltsEquivalent})
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onReviewAttempt(attempt)}
                          className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                        >
                          View Explanations
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
