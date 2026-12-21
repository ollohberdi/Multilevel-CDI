import React, { useState } from 'react';
import {
  Headphones,
  Play,
  ArrowRight,
  Link2,
  Check,
  CheckCircle2,
  Eye,
  Volume2,
  Clock,
  MapPin,
  FileText,
} from 'lucide-react';
import { TestEvaluationSummary } from '../types/exam';
import {
  ListeningMockExam,
  ListeningPartNumber,
} from '../types/listening';
import {
  LISTENING_PART_DESCRIPTIONS,
  STANDALONE_LISTENING_PART_TESTS,
} from '../data/listeningTests';
import { formatTimer } from '../utils/scoring';
import { buildShareUrl, copyTextToClipboard } from '../utils/shareLink';

interface ListeningPracticeHubProps {
  exams: ListeningMockExam[];
  attempts: TestEvaluationSummary[];
  part1ExerciseCount?: number;
  part1StartedCount?: number;
  onOpenPart1List?: () => void;
  onStartListeningExam: (
    exam: ListeningMockExam,
    focusPartNumber?: ListeningPartNumber
  ) => void;
  onReviewAttempt: (attempt: TestEvaluationSummary) => void;
}

export const ListeningPracticeHub: React.FC<ListeningPracticeHubProps> = ({
  exams,
  attempts,
  part1ExerciseCount = 0,
  part1StartedCount = 0,
  onOpenPart1List,
  onStartListeningExam,
  onReviewAttempt,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const listeningAttempts = attempts.filter(
    (a) =>
      a.section === 'listening' ||
      (Array.isArray(a.questionResults) &&
        a.questionResults[0]?.questionKey?.includes('::lq'))
  );

  const handleCopyExamLink = async (
    e: React.MouseEvent,
    examId: string
  ) => {
    e.stopPropagation();
    const url = buildShareUrl({ listening: examId });
    await copyTextToClipboard(url);
    setCopiedId(examId);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === examId ? null : prev));
    }, 2000);
  };

  const partNumbers: ListeningPartNumber[] = [1, 2, 3, 4, 5, 6];
  const fullMockIds = new Set(exams.map((e) => e.id));

  // Strictly keep separate part tests isolated from full mock exams
  const dedicatedPartTests = STANDALONE_LISTENING_PART_TESTS.filter(
    (t) => !fullMockIds.has(t.id)
  );

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-9 space-y-8">
      {/* Page Header */}
      <div className="space-y-1.5">
        <h1 className="text-3xl sm:text-[34px] font-extrabold text-slate-900 tracking-tight">
          Listening
        </h1>
        <p className="text-[15px] text-slate-500">
          35 questions across 6 parts with official exam audio. Take a full mock test below, or practice separate part tests when available.
        </p>
      </div>

      {/* Full Listening Mock Exams Grid */}
      <div className="grid grid-cols-1 gap-5">
        {exams.map((exam) => {
          const completedFullAttempt = listeningAttempts.find(
            (a) =>
              a.mode === 'full_test' &&
              (a.title.includes(exam.title) ||
                a.questionResults[0]?.questionKey?.startsWith(`${exam.id}::`))
          );

          return (
            <div
              key={exam.id}
              className="relative overflow-hidden bg-gradient-to-br from-[#185ADB] via-[#1D63E8] to-[#2572FF] text-white rounded-2xl p-6 sm:p-7 shadow-md shadow-blue-600/10 flex flex-col justify-between gap-5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-12 w-72 h-48 bg-white/10 rotate-12 rounded-3xl"
              />
              <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                      <Headphones className="w-5 h-5 text-white" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/15 text-blue-50 text-xs font-bold">
                      {exam.totalQuestions} Qs · {exam.durationMinutes} min · 6 Parts
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/15 text-blue-50 text-xs font-bold inline-flex items-center gap-1.5">
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Real Exam Audio ({formatTimer(exam.audioDurationSeconds)})</span>
                    </span>
                    {completedFullAttempt && (
                      <span className="px-3 py-1 rounded-full bg-emerald-400/25 border border-emerald-200/40 text-white text-xs font-bold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>
                          {completedFullAttempt.cefrLevel} (
                          {completedFullAttempt.scaledScore}/75)
                        </span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-2xl font-bold text-white">
                      {exam.title}
                    </h2>
                    <p className="text-sm text-blue-100 leading-relaxed">
                      {exam.partsSummary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start md:self-center">
                  <button
                    type="button"
                    onClick={(e) => handleCopyExamLink(e, exam.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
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
                    onClick={() => onStartListeningExam(exam)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#185ADB] font-bold text-sm hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                  >
                    <Play className="w-3.5 h-3.5 fill-[#185ADB]" />
                    <span>Start full listening test</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Separate Practice by Part (Parts 1–6) — never pulls from Full Mocks */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-900">
            Practice by Part (Parts 1–6)
          </h2>
          <p className="text-sm text-slate-500">
            Dedicated standalone tests kept separate from the full mock exams above.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {partNumbers.map((pNum) => {
            const meta = LISTENING_PART_DESCRIPTIONS[pNum];
            const matchingTests = dedicatedPartTests.filter((t) =>
              t.parts.some((p) => p.partNumber === pNum)
            );
            const firstAvailableTest = matchingTests[0] ?? null;

            const completedPartAttempt = firstAvailableTest
              ? listeningAttempts.find(
                  (a) =>
                    a.mode === 'part_random' &&
                    a.partBreakdowns?.[0]?.partNumber === pNum &&
                    !Array.from(fullMockIds).some((mockId) =>
                      a.questionResults[0]?.questionKey?.startsWith(`${mockId}::`)
                    )
                )
              : undefined;

            const isPart1DirectoryActive =
              pNum === 1 && part1ExerciseCount > 0 && Boolean(onOpenPart1List);

            const isCardActive = Boolean(firstAvailableTest) || isPart1DirectoryActive;

            return (
              <div
                key={`standalone-part-${pNum}`}
                className={`bg-white border rounded-2xl p-5 shadow-xs transition-all flex flex-col justify-between gap-4 ${
                  isCardActive
                    ? 'border-slate-200/80 hover:border-blue-300 hover:shadow-md'
                    : 'border-slate-200/70'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                      Part {pNum} · {meta.questionRange}
                    </span>
                    {isPart1DirectoryActive ? (
                      <div className="flex items-center gap-1.5">
                        {part1StartedCount > 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                            {part1StartedCount} started
                          </span>
                        )}
                        <span className="text-xs text-slate-600 font-bold">
                          {part1ExerciseCount} exercises
                        </span>
                      </div>
                    ) : completedPartAttempt ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>
                          {completedPartAttempt.correctCount}/
                          {completedPartAttempt.totalQuestions}
                        </span>
                      </span>
                    ) : firstAvailableTest ? (
                      <span className="text-xs text-slate-500 font-semibold">
                        {matchingTests.length} {matchingTests.length === 1 ? 'test' : 'tests'}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 font-semibold inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Coming soon</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    {pNum === 4 ? (
                      <MapPin className="w-4 h-4 text-[#185ADB] shrink-0" />
                    ) : pNum === 2 || pNum === 6 ? (
                      <FileText className="w-4 h-4 text-[#185ADB] shrink-0" />
                    ) : (
                      <Headphones className="w-4 h-4 text-[#185ADB] shrink-0" />
                    )}
                    <span>{meta.name.replace(/^Part \d+:\s*/, '')}</span>
                  </h3>

                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                    {isPart1DirectoryActive
                      ? '50 standalone sentence-reply exercises. Browse Exercise 1–50, preview questions, and save your A/B/C draft answers while audio is added.'
                      : meta.description}
                  </p>
                </div>

                {isPart1DirectoryActive ? (
                  <button
                    type="button"
                    onClick={onOpenPart1List}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#185ADB] hover:bg-[#134BB8] text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>Browse {part1ExerciseCount} exercises</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : firstAvailableTest ? (
                  <button
                    type="button"
                    onClick={() => onStartListeningExam(firstAvailableTest, pNum)}
                    className="w-full py-2.5 px-4 rounded-xl border border-[#185ADB]/80 text-[#185ADB] font-bold text-sm hover:bg-[#EBF2FF]/70 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-[#185ADB]" />
                    <span>Practice Part {pNum}</span>
                  </button>
                ) : (
                  <div className="w-full py-2.5 px-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-slate-500 font-semibold text-xs text-center">
                    No separate Part {pNum} tests yet
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Listening Practice Results */}
      {listeningAttempts.length > 0 && (
        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-slate-900">
            Recent listening results
          </h2>
          {listeningAttempts.slice(0, 4).map((attempt) => (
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
                  {attempt.scaledScore} / 75 ·{' '}
                  {formatTimer(attempt.elapsedSeconds)}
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
