import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowLeft,
  Clock,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Flag,
  Send,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Link2,
  Check,
  AlertTriangle,
  Headphones,
  Lock,
  Unlock,
} from 'lucide-react';
import { CDIFontSize, TestEvaluationSummary } from '../types/exam';
import {
  ListeningMockExam,
  ListeningPart,
  ListeningPartNumber,
  ListeningQuestion,
} from '../types/listening';
import {
  evaluateListeningSession,
  formatListeningCorrectAnswerDisplay,
  formatTimer,
  getListeningQuestionKey,
  isAnswerCorrect,
} from '../utils/scoring';
import { buildShareUrl, copyTextToClipboard } from '../utils/shareLink';
import { ThemeMode } from '../utils/theme';
import { EvaluationModal } from './EvaluationModal';
import { ThemeToggleButton } from './ThemeToggleButton';

interface ListeningTestEnvironmentProps {
  exam: ListeningMockExam;
  focusPartNumber?: ListeningPartNumber;
  appTheme?: ThemeMode;
  onToggleAppTheme?: () => void;
  onExit: () => void;
  onCompleteEvaluation: (summary: TestEvaluationSummary) => void;
}

export const ListeningTestEnvironment: React.FC<
  ListeningTestEnvironmentProps
> = ({
  exam,
  focusPartNumber,
  appTheme = 'light',
  onToggleAppTheme,
  onExit,
  onCompleteEvaluation,
}) => {
  const visibleParts = useMemo(
    () =>
      focusPartNumber
        ? exam.parts.filter((p) => p.partNumber === focusPartNumber)
        : exam.parts,
    [exam.parts, focusPartNumber]
  );

  const [activePartIndex, setActivePartIndex] = useState<number>(0);
  const activePart: ListeningPart =
    visibleParts[activePartIndex] ?? visibleParts[0];

  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [flaggedNumbers, setFlaggedNumbers] = useState<Record<number, boolean>>(
    {}
  );
  const [activeQuestionNumber, setActiveQuestionNumber] = useState<number>(
    visibleParts[0]?.questions[0]?.canonicalNumber ?? 1
  );

  const initialSeconds = focusPartNumber
    ? 10 * 60
    : exam.durationMinutes * 60;
  const [remainingSeconds, setRemainingSeconds] =
    useState<number>(initialSeconds);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);
  const [fontSize, setFontSize] = useState<CDIFontSize>('normal');

  // Audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState<number>(
    focusPartNumber ? (visibleParts[0]?.audioStartSeconds ?? 0) : 0
  );
  const [audioDuration, setAudioDuration] = useState<number>(
    exam.audioDurationSeconds
  );
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [strictExamAudioLock, setStrictExamAudioLock] =
    useState<boolean>(false);
  const [hasStartedStrictAudio, setHasStartedStrictAudio] =
    useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  // Submission & modal state
  const [evaluationResult, setEvaluationResult] =
    useState<TestEvaluationSummary | null>(null);
  const [showEvaluationModal, setShowEvaluationModal] =
    useState<boolean>(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState<boolean>(false);
  const [linkCopied, setLinkCopied] = useState<boolean>(false);

  const flatQuestions = useMemo(
    () =>
      visibleParts.flatMap((part, pIdx) =>
        part.questions.map((q) => ({
          partIndex: pIdx,
          part,
          question: q,
          key: getListeningQuestionKey(exam.id, q.canonicalNumber),
        }))
      ),
    [visibleParts, exam.id]
  );

  // Reset state if exam or focusPartNumber changes
  useEffect(() => {
    setActivePartIndex(0);
    setUserAnswers({});
    setFlaggedNumbers({});
    setActiveQuestionNumber(
      visibleParts[0]?.questions[0]?.canonicalNumber ?? 1
    );
    setRemainingSeconds(
      focusPartNumber ? 10 * 60 : exam.durationMinutes * 60
    );
    setIsTimerRunning(true);
    setEvaluationResult(null);
    setShowEvaluationModal(false);
    setShowSubmitConfirm(false);

    const startTime = focusPartNumber
      ? (visibleParts[0]?.audioStartSeconds ?? 0)
      : 0;
    setAudioCurrentTime(startTime);
    setAudioDuration(exam.audioDurationSeconds);
    setAudioError(null);
    setIsPlaying(false);
    setHasStartedStrictAudio(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = startTime;
    }
  }, [exam, focusPartNumber, visibleParts]);

  // Countdown Timer
  useEffect(() => {
    if (!isTimerRunning || evaluationResult) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isTimerRunning, evaluationResult]);

  // Sync audio playbackRate & mute
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = strictExamAudioLock ? 1 : playbackRate;
      audioRef.current.muted = isMuted;
    }
  }, [playbackRate, isMuted, strictExamAudioLock]);

  const seekAudioTo = (seconds: number, autoPlay = false) => {
    if (strictExamAudioLock && hasStartedStrictAudio) return;
    const el = audioRef.current;
    const target = Math.max(0, Math.min(seconds, audioDuration || exam.audioDurationSeconds));
    setAudioCurrentTime(target);
    if (el) {
      el.currentTime = target;
      if (autoPlay) {
        el.play()
          .then(() => {
            setIsPlaying(true);
            setAudioError(null);
          })
          .catch(() => {
            setAudioError('Click Play to start audio playback.');
          });
      }
    }
  };

  const handleTogglePlayPause = async () => {
    const el = audioRef.current;
    if (!el) return;

    if (isPlaying) {
      if (strictExamAudioLock) return; // Exam mode plays once continuously
      el.pause();
      setIsPlaying(false);
      return;
    }

    const desiredTime =
      focusPartNumber && audioCurrentTime < activePart.audioStartSeconds - 2
        ? activePart.audioStartSeconds
        : null;

    if (desiredTime !== null && el.readyState >= 1) {
      el.currentTime = desiredTime;
    }

    const attemptPlay = async () => {
      await el.play();
      setIsPlaying(true);
      setAudioError(null);
      if (strictExamAudioLock) {
        setHasStartedStrictAudio(true);
      }
    };

    try {
      // If the element previously errored or hasn't initialized source cleanly, reload once first
      if (el.error || el.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        el.load();
      }
      await attemptPlay();
    } catch (err) {
      // Retry once after reloading (handles stale streams / proxy range resets)
      try {
        el.load();
        if (desiredTime !== null) {
          el.currentTime = desiredTime;
        }
        await attemptPlay();
      } catch (retryErr) {
        const finalErr = retryErr ?? err;
        const reason =
          finalErr instanceof Error && finalErr.message
            ? finalErr.message
            : 'Please try clicking Play again.';
        setIsPlaying(false);
        setAudioError(`Unable to play audio: ${reason}`);
      }
    }
  };

  const handleSelectPartTab = (idx: number, alsoCueAudio = false) => {
    setActivePartIndex(idx);
    const chosenPart = visibleParts[idx];
    if (chosenPart?.questions[0]) {
      setActiveQuestionNumber(chosenPart.questions[0].canonicalNumber);
    }
    if (alsoCueAudio && chosenPart && !strictExamAudioLock) {
      seekAudioTo(chosenPart.audioStartSeconds, true);
    }
  };

  const handleAnswerChange = (canonicalNum: number, value: string) => {
    if (evaluationResult) return;
    const key = getListeningQuestionKey(exam.id, canonicalNum);
    setUserAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
    setActiveQuestionNumber(canonicalNum);
  };

  const toggleFlag = (canonicalNum: number) => {
    setFlaggedNumbers((prev) => ({
      ...prev,
      [canonicalNum]: !prev[canonicalNum],
    }));
  };

  const handleJumpToQuestion = (partIndex: number, canonicalNum: number) => {
    setActivePartIndex(partIndex);
    setActiveQuestionNumber(canonicalNum);
    window.setTimeout(() => {
      const target =
        document.getElementById(`listening-q-${canonicalNum}`) ||
        document.getElementById(`listening-gap-${canonicalNum}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (target instanceof HTMLInputElement) {
          target.focus();
        }
      }
    }, 40);
  };

  const handleSubmitTest = () => {
    const elapsed = Math.max(0, initialSeconds - remainingSeconds);
    const summary = evaluateListeningSession(
      exam,
      userAnswers,
      elapsed,
      focusPartNumber
    );
    setEvaluationResult(summary);
    setShowSubmitConfirm(false);
    setShowEvaluationModal(true);
    setIsTimerRunning(false);
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
    onCompleteEvaluation(summary);
  };

  const handleCopyShareLink = async () => {
    const url = buildShareUrl({ listening: exam.id });
    await copyTextToClipboard(url);
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2000);
  };

  const answeredCount = flatQuestions.filter(
    (item) => (userAnswers[item.key] ?? '').trim().length > 0
  ).length;
  const totalCount = flatQuestions.length;

  const fontSizeClass =
    fontSize === 'small'
      ? 'text-[14px]'
      : fontSize === 'large'
      ? 'text-[17px]'
      : 'text-[15px]';

  // Render inline blanks {{9}} or {{30}} inside Part 2 & Part 6 note boxes
  const renderNoteParagraph = (
    paragraphText: string,
    partQuestions: ListeningQuestion[]
  ) => {
    const tokens = paragraphText.split(/(\{\{\d+\}\})/g);
    return tokens.map((token, idx) => {
      const match = token.match(/^\{\{(\d+)\}\}$/);
      if (!match) {
        return <span key={idx}>{token}</span>;
      }

      const qNum = Number(match[1]);
      const question = partQuestions.find((q) => q.canonicalNumber === qNum);
      const qKey = getListeningQuestionKey(exam.id, qNum);
      const val = userAnswers[qKey] ?? '';
      const isCorrect =
        evaluationResult && question
          ? isAnswerCorrect(val, question.acceptedAnswers)
          : null;

      return (
        <span
          key={idx}
          className="inline-flex items-center gap-1 mx-1 align-baseline"
        >
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#EBF2FF] text-[#185ADB] text-[11px] font-bold font-mono-tabular">
            {qNum}
          </span>
          <input
            id={`listening-gap-${qNum}`}
            type="text"
            aria-label={`Question ${qNum}`}
            disabled={Boolean(evaluationResult)}
            value={val}
            onFocus={() => setActiveQuestionNumber(qNum)}
            onChange={(e) => handleAnswerChange(qNum, e.target.value)}
            placeholder="type answer..."
            className={`w-36 sm:w-44 px-2.5 py-1 rounded-lg border text-sm font-semibold transition-colors focus:outline-none ${
              evaluationResult
                ? isCorrect
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                  : 'bg-red-50 border-red-400 text-red-800'
                : activeQuestionNumber === qNum
                ? 'bg-blue-50/40 border-[#185ADB] text-slate-900 ring-2 ring-blue-500/15'
                : 'bg-slate-50 border-slate-300 text-slate-900 hover:border-slate-400'
            }`}
          />
          {evaluationResult && question && !isCorrect && (
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
              {question.acceptedAnswers[0]}
            </span>
          )}
        </span>
      );
    });
  };

  // Used letters in Part 3 for quick visual reference
  const usedSpeakerLetters = useMemo(() => {
    const used = new Map<string, number>();
    if (activePart.partNumber === 3) {
      for (const q of activePart.questions) {
        const val = (
          userAnswers[getListeningQuestionKey(exam.id, q.canonicalNumber)] ?? ''
        )
          .trim()
          .toUpperCase();
        if (val) {
          used.set(val, q.canonicalNumber);
        }
      }
    }
    return used;
  }, [activePart, userAnswers, exam.id]);

  // Used letters in Part 4 map
  const mapAssignmentsByLetter = useMemo(() => {
    const map = new Map<string, ListeningQuestion>();
    const part4 = exam.parts.find((p) => p.partNumber === 4);
    if (part4) {
      for (const q of part4.questions) {
        const val = (
          userAnswers[getListeningQuestionKey(exam.id, q.canonicalNumber)] ?? ''
        )
          .trim()
          .toUpperCase();
        if (val) {
          map.set(val, q);
        }
      }
    }
    return map;
  }, [exam.parts, exam.id, userAnswers]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB] text-slate-900">
      {/* Hidden Real Audio Element */}
      <audio
        key={exam.audioUrl}
        ref={audioRef}
        src={exam.audioUrl}
        preload="metadata"
        playsInline
        onLoadedMetadata={(e) => {
          const dur = e.currentTarget.duration;
          if (dur && Number.isFinite(dur)) {
            setAudioDuration(Math.floor(dur));
          }
          setAudioError(null);
          if (focusPartNumber && visibleParts[0]) {
            e.currentTarget.currentTime = visibleParts[0].audioStartSeconds;
          }
        }}
        onTimeUpdate={(e) => {
          setAudioCurrentTime(e.currentTarget.currentTime);
        }}
        onEnded={() => {
          setIsPlaying(false);
        }}
        onError={(e) => {
          setIsPlaying(false);
          const code = e.currentTarget.error?.code;
          const detail =
            code === 2
              ? 'Network error while loading audio.'
              : code === 3
              ? 'Audio decoding error.'
              : code === 4
              ? 'Audio format not supported or file unavailable.'
              : 'Audio file could not be loaded.';
          setAudioError(detail);
        }}
      />

      {/* Top Exam Header Bar */}
      <header className="sticky top-0 z-30 bg-slate-950 text-white border-b border-slate-800 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-white truncate">
              {focusPartNumber
                ? `${exam.title} — Part ${focusPartNumber}`
                : exam.title}
            </h1>
            <p className="text-[11px] text-slate-400 truncate">
              {answeredCount} of {totalCount} answered · Uzbekistan Multilevel Listening
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Font size quick buttons */}
          <div className="hidden sm:flex items-center bg-slate-900 border border-slate-700 rounded-lg p-0.5 text-xs">
            {(['small', 'normal', 'large'] as CDIFontSize[]).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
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

          {onToggleAppTheme && (
            <ThemeToggleButton
              theme={appTheme}
              onToggle={onToggleAppTheme}
              variant="headerDark"
            />
          )}

          {/* Timer */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono-tabular font-bold">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span
              className={
                remainingSeconds < 300 ? 'text-amber-300' : 'text-white'
              }
            >
              {formatTimer(remainingSeconds)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyShareLink}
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

          {evaluationResult ? (
            <button
              type="button"
              onClick={() => setShowEvaluationModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>
                Score Report ({evaluationResult.scaledScore}/75 ·{' '}
                {evaluationResult.cefrLevel})
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowSubmitConfirm(true)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#185ADB] hover:bg-blue-600 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Test</span>
            </button>
          )}
        </div>
      </header>

      {/* Persistent Audio Control Deck */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 shadow-2xs sticky top-[52px] z-20">
        <div className="max-w-6xl mx-auto space-y-2.5">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            {/* Play/Pause & Mode Toggle */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleTogglePlayPause}
                disabled={strictExamAudioLock && isPlaying}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-colors cursor-pointer ${
                  isPlaying
                    ? strictExamAudioLock
                      ? 'bg-emerald-600 text-white cursor-default'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                    : 'bg-[#185ADB] hover:bg-blue-700 text-white shadow-xs'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>{strictExamAudioLock ? 'Playing Exam Audio...' : 'Pause Audio'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    <span>
                      {audioCurrentTime > 5 ? 'Resume Audio' : 'Play Exam Audio'}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!hasStartedStrictAudio) {
                    setStrictExamAudioLock((prev) => !prev);
                  }
                }}
                disabled={hasStartedStrictAudio}
                title="Toggle between Practice Mode (scrub/jump freely) and Real Exam Mode (audio plays once)"
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60 ${
                  strictExamAudioLock
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {strictExamAudioLock ? (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Exam Lock (1×)</span>
                  </>
                ) : (
                  <>
                    <Unlock className="w-3.5 h-3.5" />
                    <span>Practice Seek</span>
                  </>
                )}
              </button>
            </div>

            {/* Progress Scrub Slider */}
            <div className="flex-1 flex items-center gap-3 min-w-0">
              <span className="text-xs font-mono-tabular font-bold text-slate-700 w-12 text-right shrink-0">
                {formatTimer(audioCurrentTime)}
              </span>
              <input
                type="range"
                aria-label="Audio progress"
                min={0}
                max={audioDuration || exam.audioDurationSeconds}
                value={Math.min(
                  audioCurrentTime,
                  audioDuration || exam.audioDurationSeconds
                )}
                disabled={strictExamAudioLock && hasStartedStrictAudio}
                onChange={(e) => seekAudioTo(Number(e.target.value), false)}
                className="flex-1 accent-[#185ADB] cursor-pointer disabled:cursor-not-allowed"
              />
              <span className="text-xs font-mono-tabular font-semibold text-slate-500 w-12 shrink-0">
                {formatTimer(audioDuration)}
              </span>
            </div>

            {/* Volume & Speed */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-red-600" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              {!strictExamAudioLock && (
                <div className="flex items-center bg-slate-100 rounded-lg p-0.5 text-[11px] font-bold">
                  {[0.9, 1, 1.15].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setPlaybackRate(rate)}
                      className={`px-2 py-1 rounded-md cursor-pointer ${
                        playbackRate === rate
                          ? 'bg-white text-[#185ADB] shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {rate}×
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {audioError && (
            <p className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
              {audioError}
            </p>
          )}

          {/* Part Audio Cue Chips (visible in Full Test + Practice Seek mode) */}
          {!focusPartNumber && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1 shrink-0">
                Jump audio:
              </span>
              {visibleParts.map((part, idx) => (
                <button
                  key={part.id}
                  type="button"
                  disabled={strictExamAudioLock && hasStartedStrictAudio}
                  onClick={() => handleSelectPartTab(idx, true)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-50 ${
                    activePartIndex === idx
                      ? 'bg-[#EBF2FF] text-[#185ADB] border border-blue-200'
                      : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Headphones className="w-3 h-3" />
                  <span>
                    Part {part.partNumber} ({formatTimer(part.audioStartSeconds)})
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Part Tabs */}
        {visibleParts.length > 1 && (
          <div className="flex flex-wrap items-center gap-2">
            {visibleParts.map((part, idx) => {
              const partAnswered = part.questions.filter(
                (q) =>
                  (
                    userAnswers[
                      getListeningQuestionKey(exam.id, q.canonicalNumber)
                    ] ?? ''
                  ).trim().length > 0
              ).length;
              const isActive = idx === activePartIndex;

              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => handleSelectPartTab(idx, false)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#185ADB] text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-300'
                  }`}
                >
                  <span>
                    Part {part.partNumber} ({part.questionRangeLabel.replace('Questions ', 'Q')})
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[11px] font-mono-tabular ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {partAnswered}/{part.questions.length}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Part Card Container */}
        <section
          className={`bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-xs space-y-6 ${fontSizeClass}`}
        >
          {/* Part Instructions Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                  PART {activePart.partNumber} · {activePart.questionRangeLabel}
                </span>
                {!strictExamAudioLock && (
                  <button
                    type="button"
                    onClick={() =>
                      seekAudioTo(activePart.audioStartSeconds, true)
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#185ADB] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>
                      Play Part {activePart.partNumber} audio (
                      {formatTimer(activePart.audioStartSeconds)})
                    </span>
                  </button>
                )}
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                {activePart.title}
              </h2>
              <p className="text-sm text-slate-600">{activePart.instructions}</p>
              {activePart.exampleNote && (
                <p className="text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 mt-2">
                  {activePart.exampleNote}
                </p>
              )}
            </div>
          </div>

          {/* PART 1: Short Sentence Replies (Q1-Q8) */}
          {activePart.partNumber === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activePart.questions.map((q) => {
                const qKey = getListeningQuestionKey(exam.id, q.canonicalNumber);
                const selectedVal = userAnswers[qKey] ?? '';
                const isFlagged = Boolean(flaggedNumbers[q.canonicalNumber]);
                const correctFlag = evaluationResult
                  ? isAnswerCorrect(selectedVal, q.acceptedAnswers)
                  : null;

                return (
                  <div
                    key={q.canonicalNumber}
                    id={`listening-q-${q.canonicalNumber}`}
                    className={`rounded-xl border p-4 space-y-3 transition-colors ${
                      evaluationResult
                        ? correctFlag
                          ? 'border-emerald-300 bg-emerald-50/30'
                          : 'border-red-300 bg-red-50/30'
                        : activeQuestionNumber === q.canonicalNumber
                        ? 'border-[#185ADB] bg-blue-50/20'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular font-bold text-sm text-slate-900">
                        Question {q.canonicalNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleFlag(q.canonicalNumber)}
                        aria-label={`Flag question ${q.canonicalNumber}`}
                        className={`p-1 rounded-md cursor-pointer ${
                          isFlagged
                            ? 'text-amber-600 bg-amber-50'
                            : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <Flag className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      {q.options?.map((opt) => {
                        const isChosen =
                          selectedVal.toUpperCase() === opt.label.toUpperCase();
                        const isOptCorrect =
                          evaluationResult &&
                          q.acceptedAnswers[0]?.toUpperCase() ===
                            opt.label.toUpperCase();

                        return (
                          <button
                            key={opt.label}
                            type="button"
                            disabled={Boolean(evaluationResult)}
                            onClick={() =>
                              handleAnswerChange(q.canonicalNumber, opt.label)
                            }
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition-all flex items-center gap-3 cursor-pointer disabled:cursor-default ${
                              evaluationResult
                                ? isOptCorrect
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                                  : isChosen
                                  ? 'border-red-400 bg-red-50 text-red-900'
                                  : 'border-slate-200 bg-white text-slate-600'
                                : isChosen
                                ? 'border-[#185ADB] bg-[#EBF2FF] text-[#185ADB] font-semibold'
                                : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50 text-slate-800'
                            }`}
                          >
                            <span
                              className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                                isChosen
                                  ? 'bg-[#185ADB] text-white'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {opt.label}
                            </span>
                            <span>{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>

                    {evaluationResult && (
                      <div className="pt-1 text-xs text-slate-600 space-y-0.5">
                        <p className="italic">{q.audioProof}</p>
                        <p className="font-semibold text-slate-800">
                          {formatListeningCorrectAnswerDisplay(q, activePart)}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* PART 2 & PART 6: Note Completion Box */}
          {(activePart.partNumber === 2 || activePart.partNumber === 6) &&
            activePart.noteBox && (
              <div className="space-y-5">
                <div className="border-2 border-slate-800 rounded-2xl overflow-hidden bg-white">
                  <div className="bg-slate-100 border-b-2 border-slate-800 px-5 py-3 text-center">
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                      {activePart.noteBox.title}
                    </h3>
                  </div>
                  <div className="p-5 sm:p-7 leading-[2.3] text-slate-800 space-y-4">
                    {activePart.noteBox.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>
                        {renderNoteParagraph(para, activePart.questions)}
                      </p>
                    ))}
                    {activePart.noteBox.footerNote && (
                      <p className="text-sm text-slate-600 pt-2 border-t border-slate-200 leading-relaxed">
                        {activePart.noteBox.footerNote}
                      </p>
                    )}
                  </div>
                </div>

                {/* Question Check Strip with Flagging & Post-Submit Feedback */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {activePart.questions.map((q) => {
                    const qKey = getListeningQuestionKey(
                      exam.id,
                      q.canonicalNumber
                    );
                    const val = userAnswers[qKey] ?? '';
                    const isFlagged = Boolean(flaggedNumbers[q.canonicalNumber]);
                    const correctFlag = evaluationResult
                      ? isAnswerCorrect(val, q.acceptedAnswers)
                      : null;

                    return (
                      <div
                        key={q.canonicalNumber}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-bold text-slate-900">
                            Q{q.canonicalNumber}:{' '}
                          </span>
                          <span className="font-semibold text-[#185ADB] break-words">
                            {val.trim() || '—'}
                          </span>
                          {evaluationResult && (
                            <span
                              className={`ml-2 font-bold ${
                                correctFlag
                                  ? 'text-emerald-700'
                                  : 'text-red-700'
                              }`}
                            >
                              {correctFlag
                                ? '✓'
                                : `→ ${q.acceptedAnswers[0]}`}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleFlag(q.canonicalNumber)}
                          aria-label={`Flag question ${q.canonicalNumber}`}
                          className={`p-1 rounded cursor-pointer shrink-0 ${
                            isFlagged ? 'text-amber-600' : 'text-slate-400'
                          }`}
                        >
                          <Flag className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          {/* PART 3: Speaker Matching (Q15-Q19) */}
          {activePart.partNumber === 3 && activePart.speakerOptions && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Speakers List */}
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Speakers ({activePart.questionRangeLabel})
                </h3>
                {activePart.questions.map((q) => {
                  const qKey = getListeningQuestionKey(
                    exam.id,
                    q.canonicalNumber
                  );
                  const val = (userAnswers[qKey] ?? '').toUpperCase();
                  const isFlagged = Boolean(flaggedNumbers[q.canonicalNumber]);
                  const correctFlag = evaluationResult
                    ? isAnswerCorrect(val, q.acceptedAnswers)
                    : null;

                  return (
                    <div
                      key={q.canonicalNumber}
                      id={`listening-q-${q.canonicalNumber}`}
                      className={`p-4 rounded-xl border space-y-2.5 ${
                        evaluationResult
                          ? correctFlag
                            ? 'border-emerald-300 bg-emerald-50/40'
                            : 'border-red-300 bg-red-50/40'
                          : activeQuestionNumber === q.canonicalNumber
                          ? 'border-[#185ADB] bg-blue-50/20'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-bold text-slate-900">
                          <span className="font-mono-tabular text-[#185ADB] mr-2">
                            {q.canonicalNumber}.
                          </span>
                          <span>{q.prompt}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Select statement for ${q.prompt}`}
                            disabled={Boolean(evaluationResult)}
                            value={val}
                            onFocus={() =>
                              setActiveQuestionNumber(q.canonicalNumber)
                            }
                            onChange={(e) =>
                              handleAnswerChange(
                                q.canonicalNumber,
                                e.target.value
                              )
                            }
                            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-900 cursor-pointer"
                          >
                            <option value="">
                              Select {activePart.speakerOptions?.[0]?.letter ?? 'A'}–
                              {activePart.speakerOptions?.[
                                activePart.speakerOptions.length - 1
                              ]?.letter ?? 'H'}
                            </option>
                            {activePart.speakerOptions?.map((opt) => (
                              <option key={opt.letter} value={opt.letter}>
                                {opt.letter}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => toggleFlag(q.canonicalNumber)}
                            aria-label={`Flag question ${q.canonicalNumber}`}
                            className={`p-1 rounded cursor-pointer ${
                              isFlagged ? 'text-amber-600' : 'text-slate-400'
                            }`}
                          >
                            <Flag className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {val && (
                        <p className="text-xs text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                          <strong>{val}:</strong>{' '}
                          {
                            activePart.speakerOptions?.find(
                              (o) => o.letter === val
                            )?.text
                          }
                        </p>
                      )}

                      {evaluationResult && !correctFlag && (
                        <p className="text-xs font-bold text-emerald-700">
                          Correct Answer:{' '}
                          {formatListeningCorrectAnswerDisplay(q, activePart)}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Statements Bank A-H */}
              <div className="lg:col-span-7 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Statements ({activePart.speakerOptions[0]?.letter ?? 'A'}–
                  {activePart.speakerOptions[
                    activePart.speakerOptions.length - 1
                  ]?.letter ?? 'H'}{' '}
                  ·{' '}
                  {Math.max(
                    0,
                    activePart.speakerOptions.length -
                      activePart.questions.length
                  )}{' '}
                  extra)
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {activePart.speakerOptions.map((opt) => {
                    const assignedToQ = usedSpeakerLetters.get(opt.letter);
                    return (
                      <button
                        key={opt.letter}
                        type="button"
                        disabled={Boolean(evaluationResult)}
                        onClick={() =>
                          handleAnswerChange(activeQuestionNumber, opt.letter)
                        }
                        className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${
                          assignedToQ === activeQuestionNumber
                            ? 'border-[#185ADB] bg-[#EBF2FF] text-[#185ADB] font-semibold'
                            : assignedToQ
                            ? 'border-slate-200 bg-slate-50 text-slate-500'
                            : 'border-slate-200 bg-white hover:border-blue-300 text-slate-800'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                              assignedToQ === activeQuestionNumber
                                ? 'bg-[#185ADB] text-white'
                                : 'bg-slate-100 text-slate-800'
                            }`}
                          >
                            {opt.letter}
                          </span>
                          <span className="text-sm pt-0.5">{opt.text}</span>
                        </div>
                        {assignedToQ && (
                          <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-600 shrink-0">
                            Q{assignedToQ}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* PART 4: Interactive Map Labelling (Image Map or Vector Floor Plan) */}
          {activePart.partNumber === 4 && activePart.mapConfig && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    {activePart.mapConfig.title}
                  </span>
                  <span className="text-xs text-[#185ADB] font-semibold">
                    Click a letter to assign to Q{activeQuestionNumber}
                  </span>
                </div>

                {activePart.mapConfig.imageUrl ? (
                  <div className="space-y-3">
                    <div className="bg-white border-2 border-slate-800 rounded-xl overflow-hidden">
                      <img
                        src={activePart.mapConfig.imageUrl}
                        alt={
                          activePart.mapConfig.imageAlt ||
                          activePart.mapConfig.title
                        }
                        className="listening-map-img w-full h-auto block select-none"
                      />
                    </div>
                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                      {activePart.mapConfig.letters.map((letter) => {
                        const assignedQ = mapAssignmentsByLetter.get(letter);
                        const isActiveForCurrent =
                          assignedQ?.canonicalNumber === activeQuestionNumber;

                        return (
                          <button
                            key={letter}
                            type="button"
                            disabled={Boolean(evaluationResult)}
                            onClick={() =>
                              handleAnswerChange(activeQuestionNumber, letter)
                            }
                            aria-label={`Assign map location ${letter} to question ${activeQuestionNumber}`}
                            className={`relative px-2 py-2.5 rounded-xl border text-sm font-extrabold transition-colors cursor-pointer disabled:cursor-default flex flex-col items-center justify-center gap-0.5 ${
                              isActiveForCurrent
                                ? 'bg-[#185ADB] border-[#1E40AF] text-white'
                                : assignedQ
                                ? 'bg-[#EBF2FF] border-[#185ADB] text-[#185ADB]'
                                : 'bg-white border-slate-300 text-slate-900 hover:border-blue-400 hover:bg-blue-50/40'
                            }`}
                          >
                            <span>{letter}</span>
                            {assignedQ && (
                              <span
                                className={`text-[10px] font-mono-tabular font-bold leading-none ${
                                  isActiveForCurrent
                                    ? 'text-blue-100'
                                    : 'text-slate-600'
                                }`}
                              >
                                Q{assignedQ.canonicalNumber}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                <svg
                  viewBox="0 0 640 420"
                  role="img"
                  aria-label="Stadium Club Museum First and Second Floor Map"
                  className="listening-svg-map w-full h-auto bg-white border-2 border-slate-800 rounded-xl select-none"
                >
                  {/* Floor Titles */}
                  <text
                    x="36"
                    y="28"
                    fontSize="16"
                    fontWeight="700"
                    fill="#334155"
                  >
                    Second floor
                  </text>
                  <text
                    x="470"
                    y="28"
                    fontSize="16"
                    fontWeight="700"
                    fill="#334155"
                  >
                    First floor
                  </text>

                  {/* Outer Building Frame */}
                  <rect
                    x="22"
                    y="40"
                    width="596"
                    height="350"
                    fill="#FFFFFF"
                    stroke="#1E293B"
                    strokeWidth="3"
                  />

                  {/* Center Floor Divider */}
                  <line
                    x1="286"
                    y1="95"
                    x2="286"
                    y2="390"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                  />

                  {/* Stairs at top center */}
                  <g>
                    {Array.from({ length: 13 }).map((_, idx) => (
                      <line
                        key={idx}
                        x1={212 + idx * 10}
                        y1={42}
                        x2={212 + idx * 10}
                        y2={70}
                        stroke="#475569"
                        strokeWidth="2.5"
                      />
                    ))}
                    <text
                      x="275"
                      y="90"
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="700"
                      fill="#334155"
                    >
                      stairs
                    </text>
                  </g>

                  {/* Corridor Walls (match schematic layout) */}
                  {/* Top-left room A pocket */}
                  <rect
                    x="130"
                    y="40"
                    width="75"
                    height="56"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />
                  {/* Second floor C */}
                  <rect
                    x="38"
                    y="142"
                    width="95"
                    height="62"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />
                  {/* Second floor F */}
                  <rect
                    x="38"
                    y="224"
                    width="95"
                    height="58"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />
                  {/* Second floor I */}
                  <rect
                    x="74"
                    y="296"
                    width="124"
                    height="58"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />

                  {/* First floor B top-right corridor */}
                  <rect
                    x="355"
                    y="40"
                    width="122"
                    height="56"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />
                  {/* First floor D */}
                  <rect
                    x="306"
                    y="142"
                    width="98"
                    height="62"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />
                  {/* First floor G */}
                  <rect
                    x="306"
                    y="226"
                    width="98"
                    height="58"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />
                  {/* First floor right wing E, H, J */}
                  <rect
                    x="472"
                    y="112"
                    width="126"
                    height="54"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />
                  <rect
                    x="472"
                    y="174"
                    width="126"
                    height="54"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />
                  <rect
                    x="472"
                    y="236"
                    width="126"
                    height="54"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2"
                  />

                  {/* Exit & Main Entrance labels */}
                  <g>
                    <text
                      x="118"
                      y="381"
                      fontSize="14"
                      fontWeight="700"
                      fill="#1E293B"
                    >
                      exit
                    </text>
                    <path
                      d="M162 374 L162 404 L152 404 L168 416 L184 404 L174 404 L174 374 Z"
                      fill="#1E293B"
                    />
                  </g>
                  <g>
                    <text
                      x="456"
                      y="346"
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="700"
                      fill="#1E293B"
                    >
                      main entrance
                    </text>
                    <path
                      d="M446 410 L446 376 L436 376 L454 360 L472 376 L462 376 L462 410 Z"
                      fill="#1E293B"
                    />
                  </g>

                  {/* Interactive Clickable Room Hotspots A-J */}
                  {(
                    [
                      { letter: 'A', x: 168, y: 68 },
                      { letter: 'B', x: 416, y: 68 },
                      { letter: 'C', x: 85, y: 173 },
                      { letter: 'D', x: 355, y: 173 },
                      { letter: 'E', x: 535, y: 139 },
                      { letter: 'F', x: 85, y: 253 },
                      { letter: 'G', x: 355, y: 255 },
                      { letter: 'H', x: 535, y: 201 },
                      { letter: 'I', x: 136, y: 325 },
                      { letter: 'J', x: 535, y: 263 },
                    ] as const
                  ).map((node) => {
                    const assignedQ = mapAssignmentsByLetter.get(node.letter);
                    const isActiveForCurrent =
                      assignedQ?.canonicalNumber === activeQuestionNumber;

                    return (
                      <g
                        key={node.letter}
                        onClick={() => {
                          if (!evaluationResult) {
                            handleAnswerChange(
                              activeQuestionNumber,
                              node.letter
                            );
                          }
                        }}
                        className={
                          evaluationResult ? 'cursor-default' : 'cursor-pointer'
                        }
                      >
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={20}
                          fill={
                            isActiveForCurrent
                              ? '#185ADB'
                              : assignedQ
                              ? '#DBEAFE'
                              : '#F1F5F9'
                          }
                          stroke={
                            isActiveForCurrent
                              ? '#1E40AF'
                              : assignedQ
                              ? '#185ADB'
                              : '#64748B'
                          }
                          strokeWidth="2"
                        />
                        <text
                          x={node.x}
                          y={node.y + 5}
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="800"
                          fill={isActiveForCurrent ? '#FFFFFF' : '#0F172A'}
                        >
                          {node.letter}
                        </text>
                        {assignedQ && (
                          <g>
                            <rect
                              x={node.x + 12}
                              y={node.y - 24}
                              width="28"
                              height="16"
                              rx="6"
                              fill="#0F172A"
                            />
                            <text
                              x={node.x + 26}
                              y={node.y - 12}
                              textAnchor="middle"
                              fontSize="10"
                              fontWeight="700"
                              fill="#FFFFFF"
                            >
                              Q{assignedQ.canonicalNumber}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </svg>
                )}
              </div>

              {/* Part 4 Selection List */}
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  {activePart.mapConfig.imageUrl ? 'Places to Locate' : 'Exhibits to Locate'} ({activePart.questionRangeLabel})
                </h3>
                {activePart.questions.map((q) => {
                  const qKey = getListeningQuestionKey(
                    exam.id,
                    q.canonicalNumber
                  );
                  const val = (userAnswers[qKey] ?? '').toUpperCase();
                  const isFlagged = Boolean(flaggedNumbers[q.canonicalNumber]);
                  const correctFlag = evaluationResult
                    ? isAnswerCorrect(val, q.acceptedAnswers)
                    : null;

                  return (
                    <div
                      key={q.canonicalNumber}
                      id={`listening-q-${q.canonicalNumber}`}
                      onClick={() => setActiveQuestionNumber(q.canonicalNumber)}
                      className={`p-4 rounded-xl border space-y-2 transition-colors cursor-pointer ${
                        evaluationResult
                          ? correctFlag
                            ? 'border-emerald-300 bg-emerald-50/40'
                            : 'border-red-300 bg-red-50/40'
                          : activeQuestionNumber === q.canonicalNumber
                          ? 'border-[#185ADB] bg-blue-50/30'
                          : 'border-slate-200 bg-white hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-bold text-slate-900">
                          <span className="font-mono-tabular text-[#185ADB] mr-2">
                            {q.canonicalNumber}.
                          </span>
                          <span>{q.prompt}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Location for ${q.prompt}`}
                            disabled={Boolean(evaluationResult)}
                            value={val}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) =>
                              handleAnswerChange(
                                q.canonicalNumber,
                                e.target.value
                              )
                            }
                            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-900 cursor-pointer"
                          >
                            <option value="">
                              {activePart.mapConfig?.letters[0] ?? 'A'}–
                              {activePart.mapConfig?.letters[
                                activePart.mapConfig.letters.length - 1
                              ] ?? 'J'}
                            </option>
                            {activePart.mapConfig?.letters.map((letter) => (
                              <option key={letter} value={letter}>
                                {letter}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFlag(q.canonicalNumber);
                            }}
                            aria-label={`Flag question ${q.canonicalNumber}`}
                            className={`p-1 rounded cursor-pointer ${
                              isFlagged ? 'text-amber-600' : 'text-slate-400'
                            }`}
                          >
                            <Flag className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {evaluationResult && (
                        <p
                          className={`text-xs font-bold ${
                            correctFlag ? 'text-emerald-700' : 'text-red-700'
                          }`}
                        >
                          {correctFlag
                            ? `✓ Correct (${q.acceptedAnswers[0]})`
                            : `Correct location: ${q.acceptedAnswers[0]}`}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* PART 5: Three Extracts (Q24-Q29) */}
          {activePart.partNumber === 5 && activePart.extracts && (
            <div className="space-y-6">
              {activePart.extracts.map((ext) => {
                const extQuestions = activePart.questions.filter(
                  (q) => q.extractId === ext.id
                );

                return (
                  <div
                    key={ext.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 space-y-4"
                  >
                    <div className="space-y-0.5">
                      <h3 className="text-base font-extrabold text-slate-900">
                        {ext.label}
                      </h3>
                      <p className="text-sm italic text-slate-600">
                        {ext.context}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {extQuestions.map((q) => {
                        const qKey = getListeningQuestionKey(
                          exam.id,
                          q.canonicalNumber
                        );
                        const selectedVal = userAnswers[qKey] ?? '';
                        const isFlagged = Boolean(
                          flaggedNumbers[q.canonicalNumber]
                        );
                        const correctFlag = evaluationResult
                          ? isAnswerCorrect(selectedVal, q.acceptedAnswers)
                          : null;

                        return (
                          <div
                            key={q.canonicalNumber}
                            id={`listening-q-${q.canonicalNumber}`}
                            className={`bg-white rounded-xl border p-4 space-y-3 ${
                              evaluationResult
                                ? correctFlag
                                  ? 'border-emerald-300'
                                  : 'border-red-300'
                                : activeQuestionNumber === q.canonicalNumber
                                ? 'border-[#185ADB]'
                                : 'border-slate-200'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-bold text-slate-900 text-sm">
                                <span className="font-mono-tabular text-[#185ADB] mr-1.5">
                                  {q.canonicalNumber}.
                                </span>
                                {q.prompt}
                              </p>
                              <button
                                type="button"
                                onClick={() => toggleFlag(q.canonicalNumber)}
                                aria-label={`Flag question ${q.canonicalNumber}`}
                                className={`p-1 rounded cursor-pointer shrink-0 ${
                                  isFlagged
                                    ? 'text-amber-600'
                                    : 'text-slate-400'
                                }`}
                              >
                                <Flag className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="space-y-2">
                              {q.options?.map((opt) => {
                                const isChosen =
                                  selectedVal.toUpperCase() ===
                                  opt.label.toUpperCase();
                                const isOptCorrect =
                                  evaluationResult &&
                                  q.acceptedAnswers[0]?.toUpperCase() ===
                                    opt.label.toUpperCase();

                                return (
                                  <button
                                    key={opt.label}
                                    type="button"
                                    disabled={Boolean(evaluationResult)}
                                    onClick={() =>
                                      handleAnswerChange(
                                        q.canonicalNumber,
                                        opt.label
                                      )
                                    }
                                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition-all flex items-start gap-3 cursor-pointer disabled:cursor-default ${
                                      evaluationResult
                                        ? isOptCorrect
                                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                                          : isChosen
                                          ? 'border-red-400 bg-red-50 text-red-900'
                                          : 'border-slate-200 bg-white text-slate-600'
                                        : isChosen
                                        ? 'border-[#185ADB] bg-[#EBF2FF] text-[#185ADB] font-semibold'
                                        : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50 text-slate-800'
                                    }`}
                                  >
                                    <span
                                      className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                                        isChosen
                                          ? 'bg-[#185ADB] text-white'
                                          : 'bg-slate-100 text-slate-700'
                                      }`}
                                    >
                                      {opt.label}
                                    </span>
                                    <span className="pt-0.5">{opt.text}</span>
                                  </button>
                                );
                              })}
                            </div>

                            {evaluationResult && (
                              <p className="text-xs font-semibold text-slate-700">
                                {correctFlag ? (
                                  <span className="text-emerald-700">
                                    ✓ Correct
                                  </span>
                                ) : (
                                  <span className="text-red-700">
                                    Answer:{' '}
                                    {formatListeningCorrectAnswerDisplay(
                                      q,
                                      activePart
                                    )}
                                  </span>
                                )}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Previous / Next Part Row */}
          {visibleParts.length > 1 && (
            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <button
                type="button"
                disabled={activePartIndex === 0}
                onClick={() => handleSelectPartTab(activePartIndex - 1, false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Part</span>
              </button>

              {activePartIndex < visibleParts.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    handleSelectPartTab(activePartIndex + 1, false)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EBF2FF] text-[#185ADB] font-bold text-xs hover:bg-blue-100 cursor-pointer"
                >
                  <span>Next Part (Part {activePart.partNumber + 1})</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                !evaluationResult && (
                  <button
                    type="button"
                    onClick={() => setShowSubmitConfirm(true)}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#185ADB] text-white font-bold text-xs hover:bg-blue-700 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Finish & Submit Test</span>
                  </button>
                )
              )}
            </div>
          )}
        </section>
      </main>

      {/* Bottom Question Palette Strip */}
      <footer className="sticky bottom-0 z-20 bg-white border-t border-slate-200 px-4 py-2">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
          {flatQuestions.map((item) => {
            const val = (userAnswers[item.key] ?? '').trim();
            const isAnswered = val.length > 0;
            const isFlagged = Boolean(
              flaggedNumbers[item.question.canonicalNumber]
            );
            const isActive =
              item.question.canonicalNumber === activeQuestionNumber;
            const correctFlag = evaluationResult
              ? isAnswerCorrect(val, item.question.acceptedAnswers)
              : null;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() =>
                  handleJumpToQuestion(
                    item.partIndex,
                    item.question.canonicalNumber
                  )
                }
                className={`relative w-7 h-7 rounded-md text-[11px] font-mono-tabular font-bold shrink-0 flex items-center justify-center transition-all cursor-pointer ${
                  evaluationResult
                    ? correctFlag
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-red-100 text-red-800 border border-red-300'
                    : isActive
                    ? 'bg-[#185ADB] text-white shadow-xs'
                    : isAnswered
                    ? 'bg-[#EBF2FF] text-[#185ADB] border border-blue-200'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {item.question.canonicalNumber}
                {isFlagged && !evaluationResult && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500" />
                )}
              </button>
            );
          })}
        </div>
      </footer>

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-[#185ADB] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900">
                  Submit Listening Test?
                </h3>
                <p className="text-sm text-slate-600">
                  You have answered <strong>{answeredCount}</strong> of{' '}
                  <strong>{totalCount}</strong> questions. Your answers will be
                  graded against the official Multilevel 0–75 scale.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Keep Reviewing
              </button>
              <button
                type="button"
                onClick={handleSubmitTest}
                className="px-5 py-2 rounded-xl bg-[#185ADB] hover:bg-blue-700 text-white font-bold text-xs cursor-pointer"
              >
                Confirm & Grade
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Official Score Report Modal */}
      {showEvaluationModal && evaluationResult && (
        <EvaluationModal
          evaluation={evaluationResult}
          onClose={() => setShowEvaluationModal(false)}
          onBackToHub={onExit}
        />
      )}
    </div>
  );
};
