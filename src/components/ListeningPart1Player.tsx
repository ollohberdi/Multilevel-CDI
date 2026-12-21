import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Headphones,
  RotateCcw,
  Link2,
  Check,
  Clock,
  Volume2,
  CheckCircle2,
  XCircle,
  FileText,
  Trophy,
  MinusCircle,
} from 'lucide-react';
import { CDIFontSize } from '../types/exam';
import { StandaloneListeningPart1Exercise } from '../types/listening';
import {
  hasExerciseAudio,
  hasExerciseAnswerKey,
  scorePart1Exercise,
  formatPart1Duration,
} from '../data/listeningPart1Exercises';
import { ThemeMode } from '../utils/theme';
import { buildShareUrl, copyTextToClipboard } from '../utils/shareLink';
import { ThemeToggleButton } from './ThemeToggleButton';

interface ListeningPart1PlayerProps {
  exercise: StandaloneListeningPart1Exercise;
  totalExercises: number;
  selectedAnswers: Record<number, 'A' | 'B' | 'C'>;
  appTheme: ThemeMode;
  onToggleAppTheme: () => void;
  onSelectAnswer: (questionId: number, choice: 'A' | 'B' | 'C') => void;
  onClearAnswers: () => void;
  onNavigateExercise: (direction: 'prev' | 'next') => void;
  onBackToList: () => void;
}

export const ListeningPart1Player: React.FC<ListeningPart1PlayerProps> = ({
  exercise,
  totalExercises,
  selectedAnswers,
  appTheme,
  onToggleAppTheme,
  onSelectAnswer,
  onClearAnswers,
  onNavigateExercise,
  onBackToList,
}) => {
  const [fontSize, setFontSize] = useState<CDIFontSize>('normal');
  const [linkCopied, setLinkCopied] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const resultsRef = useRef<HTMLElement | null>(null);
  const scriptReviewRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setIsSubmitted(false);
    setShowReview(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [exercise.id]);

  const audioAvailable = hasExerciseAudio(exercise);
  const answerKeyAvailable = hasExerciseAnswerKey(exercise);
  const canGrade = audioAvailable && answerKeyAvailable;

  const answeredCount = exercise.questions.filter(
    (q) =>
      selectedAnswers[q.id] === 'A' ||
      selectedAnswers[q.id] === 'B' ||
      selectedAnswers[q.id] === 'C'
  ).length;
  const totalQuestions = exercise.questions.length;
  const durationLabel = formatPart1Duration(exercise.audioDurationSeconds);

  const scoreSummary = useMemo(
    () => (canGrade ? scorePart1Exercise(exercise, selectedAnswers) : null),
    [canGrade, exercise, selectedAnswers]
  );

  const canGoPrev = exercise.exerciseNumber > 1;
  const canGoNext = exercise.exerciseNumber < totalExercises;

  const optionTextSize =
    fontSize === 'small'
      ? 'text-[13px]'
      : fontSize === 'large'
      ? 'text-[17px]'
      : 'text-[15px]';

  const handleCopyLink = async () => {
    const shareUrl = buildShareUrl({
      listeningPart: 1,
      listeningExercise: exercise.id,
    });
    await copyTextToClipboard(shareUrl);
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2000);
  };

  const scrollToQuestion = (qId: number) => {
    const el = document.getElementById(`lp1-q-${exercise.id}-${qId}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = () => {
    if (!canGrade) return;
    setIsSubmitted(true);
    setShowReview(false);
    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleRedoTest = () => {
    onClearAnswers();
    setIsSubmitted(false);
    setShowReview(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleReview = () => {
    setShowReview((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => {
          scriptReviewRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 60);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB] text-slate-900">
      {/* Top Dark Exam Header matching ListeningTestEnvironment */}
      <header className="sticky top-0 z-30 bg-slate-950 text-white border-b border-slate-800 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackToList}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Part 1 List</span>
          </button>

          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-white truncate">
              Listening Part 1 — {exercise.title}
            </h1>
            <p className="text-[11px] text-slate-400 truncate">
              {isSubmitted && scoreSummary
                ? `Score: ${scoreSummary.correctCount} / ${scoreSummary.totalQuestions} (${scoreSummary.percentage}%) · Exercise ${exercise.exerciseNumber} of ${totalExercises}`
                : `${answeredCount} of ${totalQuestions} selected · Exercise ${exercise.exerciseNumber} of ${totalExercises}`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Font size switcher */}
          <div className="hidden sm:flex items-center bg-slate-900 border border-slate-700 rounded-lg p-0.5 text-xs">
            {(['small', 'normal', 'large'] as CDIFontSize[]).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                aria-label={
                  sz === 'small'
                    ? 'Decrease font size'
                    : sz === 'normal'
                    ? 'Normal font size'
                    : 'Increase font size'
                }
                className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                  fontSize === sz
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {sz === 'small' ? 'A-' : sz === 'normal' ? 'A' : 'A+'}
              </button>
            ))}
          </div>

          <ThemeToggleButton
            theme={appTheme}
            onToggle={onToggleAppTheme}
            variant="headerDark"
          />

          <button
            type="button"
            onClick={handleCopyLink}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
          >
            {linkCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </>
            )}
          </button>

          {answeredCount > 0 && !isSubmitted && (
            <button
              type="button"
              onClick={onClearAnswers}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Audio Player / Pending Notice */}
        {audioAvailable && exercise.audioUrl ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#185ADB]">
                <Volume2 className="w-4 h-4" />
                <span>{exercise.title} Audio Track</span>
              </div>
              {durationLabel && (
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-mono-tabular font-bold">
                  Duration {durationLabel}
                </span>
              )}
            </div>
            <audio
              ref={audioRef}
              key={exercise.id}
              controls
              preload="metadata"
              src={exercise.audioUrl}
              aria-label={`${exercise.title} listening audio`}
              className="w-full h-11"
            />
          </div>
        ) : (
          <div
            role="status"
            className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 flex items-start gap-3.5"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
              <Clock className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-bold text-amber-950">
                Audio coming soon for {exercise.title}
              </div>
              <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-100 leading-relaxed">
                This exercise currently contains the printed reply options (A, B, and C) only. You can select answers freely—your choices save automatically in this browser until the audio file{answerKeyAvailable ? '' : ' and answer key'} are added.
              </p>
            </div>
          </div>
        )}

        {/* Results Panel (shown after submitting graded exercises) */}
        {isSubmitted && scoreSummary && (
          <section
            ref={resultsRef}
            aria-label="Exercise results"
            className="scroll-mt-20 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      scoreSummary.percentage >= 75
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                        : scoreSummary.percentage >= 50
                        ? 'bg-amber-50 border border-amber-200 text-amber-700'
                        : 'bg-red-50 border border-red-200 text-red-700'
                    }`}
                  >
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {exercise.title} Results
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono-tabular">
                      {scoreSummary.correctCount} / {scoreSummary.totalQuestions}
                      <span className="ml-2 text-base sm:text-lg font-bold text-[#185ADB]">
                        ({scoreSummary.percentage}%)
                      </span>
                    </h2>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{scoreSummary.correctCount} correct</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 border border-red-200 text-red-700">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>{scoreSummary.incorrectCount} incorrect</span>
                  </span>
                  {scoreSummary.unansweredCount > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700">
                      <MinusCircle className="w-3.5 h-3.5" />
                      <span>{scoreSummary.unansweredCount} skipped</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Quick per-question result pills */}
              <div className="flex flex-wrap items-center gap-2">
                {scoreSummary.results.map((res) => (
                  <button
                    key={res.questionId}
                    type="button"
                    onClick={() => scrollToQuestion(res.questionId)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono-tabular font-bold transition-colors cursor-pointer ${
                      res.isCorrect
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:border-emerald-500'
                        : res.isUnanswered
                        ? 'bg-slate-100 border-slate-300 text-slate-700 hover:border-slate-500'
                        : 'bg-red-50 border-red-300 text-red-800 hover:border-red-500'
                    }`}
                  >
                    <span>Q{res.questionId}</span>
                    {res.isCorrect ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : res.isUnanswered ? (
                      <MinusCircle className="w-3.5 h-3.5" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Action buttons directly below results: Redo test & Review */}
            <div className="px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleRedoTest}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 text-sm font-bold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Redo test</span>
              </button>

              <button
                type="button"
                onClick={handleToggleReview}
                aria-expanded={showReview}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  showReview
                    ? 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-blue-600 dark:hover:bg-blue-500'
                    : 'bg-[#185ADB] hover:bg-blue-700 text-white'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>{showReview ? 'Hide review script' : 'Review'}</span>
              </button>
            </div>
          </section>
        )}

        {/* Full Listening Script Review Section (revealed when clicking Review) */}
        {isSubmitted && showReview && scoreSummary && (
          <section
            ref={scriptReviewRef}
            aria-label="Listening script review"
            className="scroll-mt-20 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#185ADB]" />
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Audio Script Review — {exercise.title}
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                Read the spoken sentences alongside the correct replies
              </span>
            </div>

            <div className="space-y-3">
              {exercise.questions.map((q) => {
                const res = scoreSummary.results.find(
                  (r) => r.questionId === q.id
                );
                const correctOpt = q.options.find(
                  (o) => o.label === q.acceptedAnswer
                );
                const selectedOpt = res?.selected
                  ? q.options.find((o) => o.label === res.selected)
                  : undefined;

                return (
                  <div
                    key={q.id}
                    className={`rounded-xl border p-4 space-y-2 ${
                      res?.isCorrect
                        ? 'bg-emerald-50/60 border-emerald-200'
                        : res?.isUnanswered
                        ? 'bg-slate-50 border-slate-200'
                        : 'bg-red-50/40 border-red-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-md bg-slate-900 text-white dark:bg-blue-600 text-[11px] font-mono-tabular font-extrabold flex items-center justify-center shrink-0">
                          {q.id}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wide text-slate-600">
                          Spoken sentence
                        </span>
                      </div>

                      {res?.isCorrect ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Correct</span>
                        </span>
                      ) : res?.isUnanswered ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[11px] font-bold">
                          <MinusCircle className="w-3 h-3" />
                          <span>Not answered</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-100 text-red-800 text-[11px] font-bold">
                          <XCircle className="w-3 h-3" />
                          <span>Incorrect</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                      “{q.audioProof}”
                    </p>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs sm:text-sm">
                      {!res?.isCorrect && (
                        <span className="text-red-700 font-semibold">
                          Your answer:{' '}
                          {selectedOpt
                            ? `${selectedOpt.label}) ${selectedOpt.text}`
                            : 'None'}
                        </span>
                      )}
                      {correctOpt && (
                        <span className="text-emerald-800 font-bold">
                          Correct reply: {correctOpt.label}) {correctOpt.text}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Instructions & Question Jumper Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
              <Headphones className="w-3.5 h-3.5" />
              <span>Part 1 · Questions 1–{totalQuestions}</span>
            </span>
            <span className="text-xs text-slate-500 font-medium">
              {exercise.sourceTag}
            </span>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">
            {exercise.instructions}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {exercise.questions.map((q) => {
              const selected = selectedAnswers[q.id];
              const res = isSubmitted
                ? scoreSummary?.results.find((r) => r.questionId === q.id)
                : undefined;

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => scrollToQuestion(q.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-mono-tabular font-bold transition-colors cursor-pointer ${
                    res
                      ? res.isCorrect
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : res.isUnanswered
                        ? 'bg-slate-100 border-slate-300 text-slate-700'
                        : 'bg-red-50 border-red-300 text-red-800'
                      : selected
                      ? 'bg-[#185ADB] border-[#185ADB] text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-400'
                  }`}
                >
                  <span>{q.id}</span>
                  {selected && (
                    <span className="text-[10px]">({selected})</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-4">
          {exercise.questions.map((q) => {
            const currentChoice = selectedAnswers[q.id];
            const res = isSubmitted
              ? scoreSummary?.results.find((r) => r.questionId === q.id)
              : undefined;

            return (
              <div
                key={q.id}
                id={`lp1-q-${exercise.id}-${q.id}`}
                className={`bg-white border rounded-2xl p-5 space-y-3.5 shadow-2xs ${
                  res
                    ? res.isCorrect
                      ? 'border-emerald-300'
                      : res.isUnanswered
                      ? 'border-slate-300'
                      : 'border-red-300'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-7 h-7 rounded-lg text-white text-xs font-mono-tabular font-extrabold flex items-center justify-center shrink-0 ${
                        res
                          ? res.isCorrect
                            ? 'bg-emerald-600'
                            : res.isUnanswered
                            ? 'bg-slate-500'
                            : 'bg-red-600'
                          : 'bg-[#185ADB]'
                      }`}
                    >
                      {q.id}
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      Question {q.id} — Choose the correct reply (A, B, or C)
                    </span>
                  </div>

                  {res ? (
                    res.isCorrect ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Correct</span>
                      </span>
                    ) : res.isUnanswered ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold">
                        <span>Skipped · Answer: {q.acceptedAnswer}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Wrong · Answer: {q.acceptedAnswer}</span>
                      </span>
                    )
                  ) : (
                    currentChoice && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                        Selected: {currentChoice}
                      </span>
                    )
                  )}
                </div>

                {/* Inline spoken script when reviewing */}
                {isSubmitted && showReview && q.audioProof && (
                  <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-2.5 flex items-start gap-2.5">
                    <Volume2 className="w-4 h-4 text-[#185ADB] shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm leading-relaxed">
                      <span className="font-bold text-[#185ADB] mr-1.5">
                        Script:
                      </span>
                      <span className="font-semibold text-slate-900">
                        “{q.audioProof}”
                      </span>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  {q.options.map((opt) => {
                    const isSelected = currentChoice === opt.label;
                    const isCorrectOpt =
                      isSubmitted && q.acceptedAnswer === opt.label;
                    const isWrongSelected =
                      isSubmitted && isSelected && !isCorrectOpt;

                    return (
                      <button
                        key={opt.label}
                        type="button"
                        disabled={isSubmitted}
                        aria-pressed={isSelected}
                        onClick={() =>
                          onSelectAnswer(q.id, opt.label as 'A' | 'B' | 'C')
                        }
                        className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                          isSubmitted ? 'cursor-default' : 'cursor-pointer'
                        } ${
                          isCorrectOpt
                            ? 'bg-emerald-50 border-emerald-500 text-slate-950 font-semibold'
                            : isWrongSelected
                            ? 'bg-red-50 border-red-500 text-slate-950 font-semibold'
                            : isSelected
                            ? 'bg-[#EBF2FF] border-[#185ADB] ring-1 ring-[#185ADB]/30 text-slate-950 font-semibold'
                            : 'bg-slate-50/70 border-slate-200 text-slate-800'
                        } ${
                          !isSubmitted && !isSelected
                            ? 'hover:border-blue-300 hover:bg-blue-50/30'
                            : ''
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                              isCorrectOpt
                                ? 'bg-emerald-600 text-white'
                                : isWrongSelected
                                ? 'bg-red-600 text-white'
                                : isSelected
                                ? 'bg-[#185ADB] text-white'
                                : 'bg-white border border-slate-300 text-slate-700'
                            }`}
                          >
                            {opt.label}
                          </span>
                          <span className={`${optionTextSize} leading-snug`}>
                            {opt.text}
                          </span>
                        </div>

                        {isCorrectOpt && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {isWrongSelected && (
                          <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Check Answers / Submit Box for Graded Exercises */}
        {canGrade && !isSubmitted && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
            <div className="space-y-0.5">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Finished listening to {exercise.title}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                {answeredCount === totalQuestions
                  ? 'All questions answered. Submit to see your score and review the audio script.'
                  : `${answeredCount} of ${totalQuestions} selected. You can check your answers now or finish the remaining items first.`}
              </p>
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#185ADB] hover:bg-blue-700 text-white text-sm font-bold transition-colors cursor-pointer shrink-0"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Check Answers</span>
            </button>
          </div>
        )}
      </main>

      {/* Bottom Exercise Navigation Bar */}
      <footer className="sticky bottom-0 z-20 bg-white/95 backdrop-blur-xs border-t border-slate-200 px-4 sm:px-6 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={() => onNavigateExercise('prev')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Previous Exercise</span>
            <span className="sm:hidden">Previous</span>
          </button>

          {canGrade && !isSubmitted ? (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#185ADB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                Check ({answeredCount}/{totalQuestions})
              </span>
            </button>
          ) : (
            <span className="text-xs font-mono-tabular font-bold text-slate-500 hidden sm:inline">
              Exercise {exercise.exerciseNumber} / {totalExercises} ·{' '}
              {isSubmitted && scoreSummary
                ? `Score ${scoreSummary.correctCount}/${scoreSummary.totalQuestions}`
                : `${answeredCount}/${totalQuestions} selected`}
            </span>
          )}

          <button
            type="button"
            disabled={!canGoNext}
            onClick={() => onNavigateExercise('next')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#185ADB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span className="hidden sm:inline">Next Exercise</span>
            <span className="sm:hidden">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
