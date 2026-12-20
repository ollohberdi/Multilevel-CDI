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
import { formatTimer } from '../utils/scoring';
import { buildShareUrl, copyTextToClipboard } from '../utils/shareLink';

interface ListeningPracticeHubProps {
  exams: ListeningMockExam[];
  attempts: TestEvaluationSummary[];
  onStartListeningExam: (
    exam: ListeningMockExam,
    focusPartNumber?: ListeningPartNumber
  ) => void;
  onReviewAttempt: (attempt: TestEvaluationSummary) => void;
}

export const ListeningPracticeHub: React.FC<ListeningPracticeHubProps> = ({
  exams,
  attempts,
  onStartListeningExam,
  onReviewAttempt,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedPartExamId, setSelectedPartExamId] = useState<string>(
    exams[0]?.id ?? ''
  );
  const primaryExam =
    exams.find((e) => e.id === selectedPartExamId) ?? exams[0];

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

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-9 space-y-8">
      {/* Page Header */}
      <div className="space-y-1.5">
        <h1 className="text-3xl sm:text-[34px] font-extrabold text-slate-900 tracking-tight">
          Listening
        </h1>
        <p className="text-[15px] text-slate-500">
          35 questions across 6 parts with official exam audio. Take the full mock test or practice a single part.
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

      {/* Practice by Part (Parts 1–6) */}
      {primaryExam && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Practice by Part (Parts 1–6)
              </h2>
              <p className="text-sm text-slate-500">
                Jump straight to a specific part — the audio automatically cues to that section.
              </p>
            </div>
            {exams.length > 1 && (
              <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-1 self-start sm:self-center">
                {exams.map((exam, idx) => {
                  const isSelected = exam.id === primaryExam.id;
                  return (
                    <button
                      key={exam.id}
                      type="button"
                      onClick={() => setSelectedPartExamId(exam.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#185ADB] text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Mock {idx + 1}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {partNumbers.map((pNum) => {
              const part = primaryExam.parts.find(
                (p) => p.partNumber === pNum
              );
              if (!part) return null;

              const completedPartAttempt = listeningAttempts.find(
                (a) =>
                  a.mode === 'part_random' &&
                  a.partBreakdowns?.[0]?.partNumber === pNum &&
                  a.questionResults[0]?.questionKey?.startsWith(
                    `${primaryExam.id}::`
                  )
              );

              return (
                <div
                  key={part.id}
                  className="bg-white border border-slate-200/80 hover:border-blue-300 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                        Part {pNum} · {part.questionRangeLabel.replace('Questions ', 'Q')}
                      </span>
                      {completedPartAttempt ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>
                            {completedPartAttempt.correctCount}/
                            {completedPartAttempt.totalQuestions}
                          </span>
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400 font-semibold inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{formatTimer(part.audioStartSeconds)}</span>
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
                      <span>{part.title}</span>
                    </h3>

                    <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                      {part.instructions}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartListeningExam(primaryExam, pNum)}
                    className="w-full py-2.5 px-4 rounded-xl border border-[#185ADB]/80 text-[#185ADB] font-bold text-sm hover:bg-[#EBF2FF]/70 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-[#185ADB]" />
                    <span>Practice Part {pNum}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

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
