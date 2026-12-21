import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  History,
  PenLine,
  Search,
  Shuffle,
  Trash2,
  X,
} from 'lucide-react';
import type {
  WritingAttemptResult,
  WritingGradeApiRawResponse,
  WritingHistoryEntry,
  WritingLanguage,
  WritingPart1Question,
  WritingPracticeMode,
  WritingTask2Question,
  WritingTaskId,
  WritingTaskResult,
} from '../types/writing';
import { WRITING_QUESTIONS } from '../data/writingQuestions';
import {
  translateWriting,
  WRITING_RANGES,
  WRITING_TARGETS,
} from '../data/writingI18n';
import {
  buildWritingAttemptResult,
  buildWritingTaskPromptText,
  cleanWritingResult,
  clearWritingHistory,
  countWritingWords,
  getWritingLevelText,
  getWritingModeLabel,
  getWritingTaskKindLabel,
  loadWritingDraft,
  loadWritingHistory,
  loadWritingLang,
  saveWritingDraft,
  saveWritingHistoryEntry,
  saveWritingLang,
  tasksForWritingMode,
} from '../utils/writingGrading';
import { WritingResultsView } from './WritingResultsView';

type WritingView = 'home' | 'setup' | 'write' | 'loading' | 'result' | 'history';

interface ToastState {
  message: string;
  isError: boolean;
}

const MODE_CARD_STYLE: Record<
  WritingPracticeMode,
  { badge: string; ring: string; max: number }
> = {
  '1.1': {
    badge:
      'bg-amber-200 dark:bg-amber-500/30 text-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-500/50',
    ring: 'hover:border-amber-400 dark:hover:border-amber-400/70',
    max: 5,
  },
  '1.2': {
    badge:
      'bg-blue-100 dark:bg-blue-500/30 text-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-500/50',
    ring: 'hover:border-blue-400 dark:hover:border-blue-400/70',
    max: 6,
  },
  '2': {
    badge:
      'bg-rose-100 dark:bg-rose-500/30 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-500/50',
    ring: 'hover:border-rose-400 dark:hover:border-rose-400/70',
    max: 6,
  },
  full: {
    badge:
      'bg-[#185ADB] text-white border border-blue-700 dark:bg-blue-500 dark:border-blue-400',
    ring: 'hover:border-[#185ADB] dark:hover:border-blue-400',
    max: 17,
  },
};

const TASK_TAB_ACTIVE_STYLE: Record<WritingTaskId, string> = {
  '1.1':
    'bg-amber-100 dark:bg-amber-500/25 border-amber-400 dark:border-amber-400 text-amber-950 dark:text-amber-100',
  '1.2':
    'bg-blue-100 dark:bg-blue-500/25 border-blue-400 dark:border-blue-400 text-blue-950 dark:text-blue-100',
  '2': 'bg-rose-100 dark:bg-rose-500/25 border-rose-400 dark:border-rose-400 text-rose-950 dark:text-rose-100',
};

class GradingApiError extends Error {
  status: number;
  code: string;

  constructor(message: string, status: number, code: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const WritingPracticeHub: React.FC = () => {
  const [lang, setLang] = useState<WritingLanguage>(() => loadWritingLang());
  const [view, setView] = useState<WritingView>('home');
  const [mode, setMode] = useState<WritingPracticeMode>('full');
  const [p1Id, setP1Id] = useState<string | null>(null);
  const [p2Id, setP2Id] = useState<string | null>(null);
  const [activeTask, setActiveTask] = useState<WritingTaskId>('1.1');
  const [answers, setAnswers] = useState<Partial<Record<WritingTaskId, string>>>({});
  const [result, setResult] = useState<WritingAttemptResult | null>(null);
  const [history, setHistory] = useState<WritingHistoryEntry[]>(() =>
    loadWritingHistory()
  );
  const [busy, setBusy] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);

  // Search state for question picker
  const [p1Search, setP1Search] = useState('');
  const [p2Search, setP2Search] = useState('');
  const toastTimerRef = useRef<number | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);

  const t = (
    key: Parameters<typeof translateWriting>[1],
    vars?: Record<string, string | number>
  ) => translateWriting(lang, key, vars);

  const showToast = (message: string, isError = false) => {
    setToast({ message, isError });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const go = (next: WritingView) => {
    setView(next);
    setErrorBanner(null);
    if (next !== 'history') setConfirmClearHistory(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSetLang = (nextLang: WritingLanguage) => {
    setLang(nextLang);
    saveWritingLang(nextLang);
  };

  const filteredPart1 = useMemo(() => {
    const needle = p1Search.trim().toLowerCase();
    if (!needle) return WRITING_QUESTIONS.task1;
    return WRITING_QUESTIONS.task1.filter((q) =>
      q.topic.toLowerCase().includes(needle)
    );
  }, [p1Search]);

  const filteredTask2 = useMemo(() => {
    const needle = p2Search.trim().toLowerCase();
    if (!needle) return WRITING_QUESTIONS.task2;
    return WRITING_QUESTIONS.task2.filter((q) =>
      `${q.question} ${q.section}`.toLowerCase().includes(needle)
    );
  }, [p2Search]);

  const groupedTask2 = useMemo(() => {
    const groups: Array<{ section: string; items: WritingTask2Question[] }> = [];
    for (const q of filteredTask2) {
      const last = groups[groups.length - 1];
      if (!last || last.section !== q.section) {
        groups.push({ section: q.section, items: [q] });
      } else {
        last.items.push(q);
      }
    }
    return groups;
  }, [filteredTask2]);

  const pickRandomId = <T extends { id: string }>(list: T[]): string => {
    return list[Math.floor(Math.random() * list.length)].id;
  };

  const startSetup = (nextMode: WritingPracticeMode) => {
    setMode(nextMode);
    setP1Id(null);
    setP2Id(null);
    setP1Search('');
    setP2Search('');
    setAnswers({});
    go('setup');
  };

  const beginWriting = (
    targetMode: WritingPracticeMode,
    nextP1Id: string | null,
    nextP2Id: string | null,
    presetAnswers?: Partial<Record<WritingTaskId, string>>
  ) => {
    const tasks = tasksForWritingMode(targetMode);
    const hydrated: Partial<Record<WritingTaskId, string>> = {};
    for (const tk of tasks) {
      if (presetAnswers && presetAnswers[tk] != null) {
        hydrated[tk] = presetAnswers[tk];
      } else {
        hydrated[tk] = loadWritingDraft(nextP1Id, nextP2Id, tk);
      }
    }
    setMode(targetMode);
    setP1Id(nextP1Id);
    setP2Id(nextP2Id);
    setAnswers(hydrated);
    setActiveTask(tasks[0]);
    go('write');
  };

  const handleRandomStart = (nextMode: WritingPracticeMode) => {
    const nextP1 = nextMode === '2' ? null : pickRandomId(WRITING_QUESTIONS.task1);
    const nextP2 =
      nextMode === '2' || nextMode === 'full'
        ? pickRandomId(WRITING_QUESTIONS.task2)
        : null;
    beginWriting(nextMode, nextP1, nextP2);
  };

  const handleAnswerChange = (task: WritingTaskId, value: string) => {
    setAnswers((prev) => ({ ...prev, [task]: value }));
    saveWritingDraft(p1Id, p2Id, task, value);
    if (errorBanner) setErrorBanner(null);
  };

  const getQuestionForTask = (
    task: WritingTaskId
  ): WritingPart1Question | WritingTask2Question | undefined => {
    if (task === '2') {
      return WRITING_QUESTIONS.task2.find((q) => q.id === p2Id);
    }
    return WRITING_QUESTIONS.task1.find((q) => q.id === p1Id);
  };

  const gradeSingleTask = async (
    task: WritingTaskId,
    answerText: string
  ): Promise<WritingTaskResult> => {
    const question = getQuestionForTask(task);
    if (!question) {
      throw new GradingApiError('Missing selected question.', 400, 'invalid_input');
    }

    const promptText = buildWritingTaskPromptText(task, question);
    const wordCount = countWritingWords(answerText);

    const response = await fetch('/api/evaluate-writing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        task,
        promptText,
        answer: answerText,
        wordCount,
        lang,
      }),
    });

    const payload = (await response.json().catch(() => ({}))) as
      | WritingGradeApiRawResponse
      | { error?: string; code?: string };

    if (!response.ok) {
      const errObj = payload as { error?: string; code?: string };
      throw new GradingApiError(
        errObj.error || t('fail'),
        response.status,
        errObj.code || 'upstream_error'
      );
    }

    return cleanWritingResult(
      task,
      payload as WritingGradeApiRawResponse,
      answerText
    );
  };

  const handleSubmit = async () => {
    if (busy) return;
    const tasks = tasksForWritingMode(mode);
    const missingTask = tasks.find((tk) => countWritingWords(answers[tk] || '') === 0);
    if (missingTask) {
      const msg = mode === 'full' ? t('needAll') : t('needOne');
      setErrorBanner(msg);
      if (mode === 'full') setActiveTask(missingTask);
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setErrorBanner(t('offline'));
      return;
    }

    setBusy(true);
    setErrorBanner(null);
    go('loading');

    try {
      // Grade first task first to surface any missing-key/rate-limit error fast, then remaining in parallel
      const first = await gradeSingleTask(tasks[0], (answers[tasks[0]] || '').trim());
      const rest = await Promise.all(
        tasks
          .slice(1)
          .map((tk) => gradeSingleTask(tk, (answers[tk] || '').trim()))
      );

      const attempt = buildWritingAttemptResult(mode, lang, p1Id, p2Id, [
        first,
        ...rest,
      ]);
      const nextHistory = saveWritingHistoryEntry(attempt);
      setHistory(nextHistory);
      setResult(attempt);
      setBusy(false);
      go('result');
    } catch (err) {
      setBusy(false);
      let userMsg = t('fail');
      if (err instanceof GradingApiError) {
        if (err.code === 'rate_limited' || err.status === 429) {
          userMsg = t('limit');
        } else if (err.code === 'missing_key' || err.code === 'invalid_key') {
          userMsg = t('noKey');
        } else if (err.message) {
          userMsg = err.message;
        }
      }
      setErrorBanner(userMsg);
      setView('write');
    }
  };

  const openHistory = () => {
    setHistory(loadWritingHistory());
    go('history');
  };

  const handleConfirmClearHistory = () => {
    clearWritingHistory();
    setHistory([]);
    setConfirmClearHistory(false);
  };

  const needP1 = mode !== '2';
  const needP2 = mode === '2' || mode === 'full';
  const canStart = (!needP1 || Boolean(p1Id)) && (!needP2 || Boolean(p2Id));

  const tasksInWrite = tasksForWritingMode(mode);
  const currentAnswer = answers[activeTask] || '';
  const currentWordCount = countWritingWords(currentAnswer);
  const [okFrom, okTo, barScale] = WRITING_RANGES[activeTask];
  const countStatus =
    currentWordCount > okTo
      ? 'over'
      : currentWordCount >= okFrom
      ? 'ok'
      : 'short';
  const barWidthPct = Math.min(100, (currentWordCount / barScale) * 100);

  const selectedP1 = WRITING_QUESTIONS.task1.find((q) => q.id === p1Id);
  const selectedP2 = WRITING_QUESTIONS.task2.find((q) => q.id === p2Id);

  return (
    <div
      ref={topRef}
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6"
    >
      {/* Top Writing Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-700 print:hidden">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-[#185ADB] text-white flex items-center justify-center shrink-0 shadow-xs">
            <PenLine className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-tight">
              {t('brand')}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
              {t('tagline')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Practice / My results navigation */}
          <nav
            className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1"
            aria-label="Writing views"
          >
            <button
              type="button"
              onClick={() => go('home')}
              aria-current={view !== 'history' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                view !== 'history'
                  ? 'bg-[#EBF2FF] dark:bg-blue-900/50 text-[#185ADB] dark:text-blue-200'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <PenLine className="w-4 h-4" />
              <span>{t('home')}</span>
            </button>
            <button
              type="button"
              onClick={openHistory}
              aria-current={view === 'history' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                view === 'history'
                  ? 'bg-[#EBF2FF] dark:bg-blue-900/50 text-[#185ADB] dark:text-blue-200'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <History className="w-4 h-4" />
              <span>{t('history')}</span>
            </button>
          </nav>

          {/* EN / UZ language toggle */}
          <div
            className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1"
            role="group"
            aria-label={t('lang')}
          >
            {(['en', 'uz'] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                onClick={() => handleSetLang(code)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer ${
                  lang === code
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inline Toast */}
      {toast && (
        <div
          role="status"
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium print:hidden ${
            toast.isError
              ? 'bg-red-50 dark:bg-red-900/35 border-red-200 dark:border-red-700/60 text-red-800 dark:text-red-100'
              : 'bg-emerald-50 dark:bg-emerald-900/35 border-emerald-200 dark:border-emerald-700/60 text-emerald-800 dark:text-emerald-100'
          }`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="p-0.5 rounded hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ---------------- HOME VIEW ---------------- */}
      {view === 'home' && (
        <section className="space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
              {t('homeTitle')}
            </h2>
            <p className="text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
              {t('sub')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(['1.1', '1.2', '2', 'full'] as WritingPracticeMode[]).map((m) => {
              const style = MODE_CARD_STYLE[m];
              const titleKey =
                m === 'full' ? 'mfull' : (`m${m.replace('.', '')}` as 'm11' | 'm12' | 'm2');
              const subKey = `${titleKey}s` as 'm11s' | 'm12s' | 'm2s' | 'mfulls';
              return (
                <div
                  key={m}
                  className={`flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-xs transition-colors ${style.ring}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center justify-center min-w-[2.6rem] h-10 px-2.5 rounded-xl text-sm font-bold ${style.badge}`}
                    >
                      {m === 'full' ? '1+2' : m}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {t('outOf', { n: style.max })}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    {t(titleKey)}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 flex-1">
                    {t(subKey)}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 mt-5">
                    <button
                      type="button"
                      onClick={() => startSetup(m)}
                      className="flex-1 min-w-[96px] rounded-xl bg-[#185ADB] hover:bg-blue-700 text-white font-semibold px-3.5 py-2 text-sm transition-colors cursor-pointer"
                    >
                      {t('choose')}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRandomStart(m)}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold px-3 py-2 text-sm transition-colors cursor-pointer"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                      <span>{t(m === 'full' ? 'randomTest' : 'rnd')}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ---------------- SETUP VIEW ---------------- */}
      {view === 'setup' && (
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              {getWritingModeLabel(mode, lang)}: {t('setupTitle')}
            </h2>
            <button
              type="button"
              onClick={() => go('home')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold px-3.5 py-2 text-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {t('back')}
            </button>
          </div>

          <div
            className={`grid grid-cols-1 gap-5 ${
              needP1 && needP2 ? 'lg:grid-cols-2' : ''
            }`}
          >
            {needP1 && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {t('part1Q')}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t('questionsCount', { n: WRITING_QUESTIONS.task1.length })}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setP1Id(pickRandomId(WRITING_QUESTIONS.task1))}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-3 py-1.5 text-xs transition-colors cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    {t('random')}
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={p1Search}
                    onChange={(e) => setP1Search(e.target.value)}
                    placeholder={t('search')}
                    aria-label={`${t('part1Q')} ${t('search')}`}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>

                <ul
                  role="radiogroup"
                  aria-label={t('part1Q')}
                  className="cdi-scrollbar max-h-[420px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 pr-1"
                >
                  {filteredPart1.length === 0 ? (
                    <li className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                      {t('noMatch')}
                    </li>
                  ) : (
                    filteredPart1.map((q) => {
                      const selected = p1Id === q.id;
                      return (
                        <li key={q.id}>
                          <label
                            className={`flex items-start gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                              selected
                                ? 'bg-[#EBF2FF] dark:bg-blue-900/45 text-slate-900 dark:text-white font-semibold'
                                : 'hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            <input
                              type="radio"
                              name="writing-p1"
                              value={q.id}
                              checked={selected}
                              onChange={() => setP1Id(q.id)}
                              className="mt-1 accent-[#185ADB]"
                            />
                            <span className="text-sm leading-snug">{q.topic}</span>
                          </label>
                        </li>
                      );
                    })
                  )}
                </ul>
              </div>
            )}

            {needP2 && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {t('task2Q')}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t('questionsCount', { n: WRITING_QUESTIONS.task2.length })}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setP2Id(pickRandomId(WRITING_QUESTIONS.task2))}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-3 py-1.5 text-xs transition-colors cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    {t('random')}
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={p2Search}
                    onChange={(e) => setP2Search(e.target.value)}
                    placeholder={t('search')}
                    aria-label={`${t('task2Q')} ${t('search')}`}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>

                <div
                  role="radiogroup"
                  aria-label={t('task2Q')}
                  className="cdi-scrollbar max-h-[420px] overflow-y-auto space-y-3 pr-1"
                >
                  {groupedTask2.length === 0 ? (
                    <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                      {t('noMatch')}
                    </p>
                  ) : (
                    groupedTask2.map((group) => (
                      <div key={group.section}>
                        <p className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/80 rounded-md mb-1">
                          {group.section}
                        </p>
                        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                          {group.items.map((q) => {
                            const selected = p2Id === q.id;
                            return (
                              <li key={q.id}>
                                <label
                                  className={`flex items-start gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                                    selected
                                      ? 'bg-[#EBF2FF] dark:bg-blue-900/45 text-slate-900 dark:text-white font-semibold'
                                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name="writing-p2"
                                    value={q.id}
                                    checked={selected}
                                    onChange={() => setP2Id(q.id)}
                                    className="mt-1 accent-[#185ADB]"
                                  />
                                  <span className="text-sm leading-snug">
                                    {q.question}
                                  </span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={!canStart}
              onClick={() => beginWriting(mode, p1Id, p2Id)}
              className="rounded-xl bg-[#185ADB] hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:text-slate-500 dark:disabled:text-slate-400 disabled:cursor-not-allowed text-white font-semibold px-6 py-2.5 text-sm transition-colors cursor-pointer"
            >
              {t('start')}
            </button>
            {mode === 'full' && (
              <button
                type="button"
                onClick={() => handleRandomStart('full')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold px-4 py-2.5 text-sm transition-colors cursor-pointer"
              >
                <Shuffle className="w-4 h-4" />
                {t('randomTest')}
              </button>
            )}
          </div>
        </section>
      )}

      {/* ---------------- WRITE VIEW ---------------- */}
      {view === 'write' && (
        <section className="space-y-5">
          {/* Task Tabs for Full Test */}
          {tasksInWrite.length > 1 && (
            <div
              role="tablist"
              aria-label="Writing tasks"
              className="flex flex-wrap gap-2"
            >
              {tasksInWrite.map((tk) => {
                const isSelected = activeTask === tk;
                const hasText = countWritingWords(answers[tk] || '') > 0;
                return (
                  <button
                    key={tk}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTask(tk)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? TASK_TAB_ACTIVE_STYLE[tk]
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>
                      {t('taskWord')} {tk}
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        hasText
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                      aria-label={hasText ? t('tab_done') : undefined}
                    >
                      {hasText ? <Check className="w-3.5 h-3.5 inline" /> : '·'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {errorBanner && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-300 dark:border-red-700/70 bg-red-50 dark:bg-red-900/35 px-4 py-3 text-sm text-red-800 dark:text-red-100"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600 dark:text-red-300" />
              <span>{errorBanner}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Sticky Task Brief */}
            <aside className="lg:col-span-5 lg:sticky lg:top-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
              {activeTask === '2' && selectedP2 ? (
                <>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedP2.frame}
                  </p>
                  <blockquote className="rounded-xl border-l-4 border-[#185ADB] dark:border-blue-400 bg-slate-50 dark:bg-slate-800/80 px-4 py-3 text-[15px] font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {selectedP2.question}
                  </blockquote>
                  <div className="rounded-xl bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-700/50 p-4 space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-200">
                      {t('taskWord')} 2: {getWritingTaskKindLabel('2', lang)}
                    </p>
                    <p className="text-sm text-slate-800 dark:text-slate-100">
                      {selectedP2.instruction}
                    </p>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400 pt-1">
                      {t('aim', { t: WRITING_TARGETS[lang]['2'] })}
                    </p>
                  </div>
                </>
              ) : selectedP1 ? (
                <>
                  {selectedP1.intro && (
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {selectedP1.intro}
                    </p>
                  )}
                  {selectedP1.message.length > 0 && (
                    <div className="rounded-xl border-l-4 border-[#185ADB] dark:border-blue-400 bg-slate-50 dark:bg-slate-800/80 px-4 py-3 space-y-2 text-[14.5px] leading-relaxed text-slate-900 dark:text-slate-100">
                      {selectedP1.message.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  )}
                  {(() => {
                    const tk = activeTask === '1.1' ? selectedP1.t11 : selectedP1.t12;
                    return (
                      <div
                        className={`rounded-xl border p-4 space-y-2 ${
                          activeTask === '1.1'
                            ? 'bg-amber-50 dark:bg-amber-900/25 border-amber-200 dark:border-amber-700/50'
                            : 'bg-blue-50 dark:bg-blue-900/25 border-blue-200 dark:border-blue-700/50'
                        }`}
                      >
                        <p
                          className={`text-xs font-bold uppercase tracking-wider ${
                            activeTask === '1.1'
                              ? 'text-amber-900 dark:text-amber-200'
                              : 'text-blue-900 dark:text-blue-200'
                          }`}
                        >
                          {t('taskWord')} {activeTask}:{' '}
                          {getWritingTaskKindLabel(activeTask, lang)}
                        </p>
                        <p className="text-sm text-slate-800 dark:text-slate-100">
                          {tk.text}
                        </p>
                        {tk.points.length > 0 && (
                          <ul className="list-disc pl-5 text-sm text-slate-700 dark:text-slate-200 space-y-1">
                            {tk.points.map((pt, i) => (
                              <li key={i}>{pt}</li>
                            ))}
                          </ul>
                        )}
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-400 pt-1">
                          {t('aim', { t: WRITING_TARGETS[lang][activeTask] })}
                        </p>
                      </div>
                    );
                  })()}
                </>
              ) : null}
            </aside>

            {/* Answer Editor */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col gap-3 shadow-xs">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="writing-answer-textarea"
                    className="text-sm font-bold text-slate-800 dark:text-slate-100"
                  >
                    {t('yourAnswer')} ({t('taskWord')} {activeTask})
                  </label>
                  <span
                    className={`text-xs font-bold font-mono-tabular px-2.5 py-1 rounded-full ${
                      countStatus === 'ok'
                        ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200'
                        : countStatus === 'over'
                        ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                    data-testid="writing-word-count"
                  >
                    {t('words', { n: currentWordCount })}
                  </span>
                </div>

                <textarea
                  id="writing-answer-textarea"
                  value={currentAnswer}
                  onChange={(e) => handleAnswerChange(activeTask, e.target.value)}
                  spellCheck
                  autoCapitalize="sentences"
                  placeholder={t('placeholder')}
                  className="w-full min-h-[360px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60 focus:bg-white dark:focus:bg-slate-950 p-4 font-serif-passage text-[16.5px] leading-relaxed text-slate-900 dark:text-slate-100 resize-y outline-none focus:ring-2 focus:ring-blue-500/40"
                />

                {/* Word count progress bar */}
                <div className="space-y-1.5">
                  <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-200 ${
                        countStatus === 'ok'
                          ? 'bg-emerald-500 dark:bg-emerald-400'
                          : countStatus === 'over'
                          ? 'bg-amber-500 dark:bg-amber-400'
                          : 'bg-[#185ADB] dark:bg-blue-400'
                      }`}
                      style={{ width: `${barWidthPct}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t('aim', { t: WRITING_TARGETS[lang][activeTask] })}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => go('setup')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2.5 text-sm transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t('back')}
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={busy}
                  className="rounded-xl bg-[#185ADB] hover:bg-blue-700 disabled:opacity-60 text-white font-semibold px-6 py-2.5 text-sm transition-colors cursor-pointer shadow-xs"
                >
                  {t('check')}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------------- LOADING VIEW ---------------- */}
      {view === 'loading' && (
        <section
          role="status"
          className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-6 py-20 text-center flex flex-col items-center justify-center gap-4"
        >
          <svg
            viewBox="0 0 160 60"
            className="w-40 h-14 stroke-[#185ADB] dark:stroke-blue-400 fill-none animate-pulse"
            strokeWidth="3.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M8 40 C 30 10, 40 55, 62 28 S 100 45, 120 20 S 145 30, 152 14" />
          </svg>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {t('marking')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            {t('markingSub')}
          </p>
        </section>
      )}

      {/* ---------------- RESULT VIEW ---------------- */}
      {view === 'result' && result && (
        <WritingResultsView
          result={result}
          lang={lang}
          onNewPractice={() => go('home')}
          onWriteAgain={() => {
            const preset: Partial<Record<WritingTaskId, string>> = {};
            for (const item of result.tasks) {
              preset[item.task] = item.answer;
            }
            beginWriting(result.mode, result.part1_id, result.task2_id, preset);
          }}
          onToast={showToast}
        />
      )}

      {/* ---------------- HISTORY VIEW ---------------- */}
      {view === 'history' && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              {t('historyTitle')}
            </h2>
            {history.length > 0 && !confirmClearHistory && (
              <button
                type="button"
                onClick={() => setConfirmClearHistory(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 dark:border-red-700/60 bg-white dark:bg-slate-900 hover:bg-red-50 dark:hover:bg-red-900/35 text-red-700 dark:text-red-300 font-semibold px-3 py-1.5 text-xs transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t('clearHistory')}
              </button>
            )}
          </div>

          {confirmClearHistory && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 dark:border-red-700/60 bg-red-50 dark:bg-red-900/30 px-4 py-3 text-sm text-red-900 dark:text-red-100">
              <span>{t('clearHistoryConfirm')}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleConfirmClearHistory}
                  className="rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold px-3 py-1.5 text-xs cursor-pointer"
                >
                  {t('clearHistory')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearHistory(false)}
                  className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold px-3 py-1.5 text-xs cursor-pointer"
                >
                  {t('cancel')}
                </button>
              </div>
            </div>
          )}

          {history.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t('historyEmpty')}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {history.map((entry) => {
                const r = entry.result;
                const first = r.tasks[0];
                const summary =
                  r.mode === 'full' && r.overall_level
                    ? `${r.total ?? 0} / 17, ${getWritingLevelText(r.overall_level, lang)} (${r.standard_score ?? 0})`
                    : `${first?.band ?? 0} / ${first?.max_band ?? 6}, ${getWritingLevelText(first?.level || 'No attempt', lang)}`;
                const formattedDate = new Date(entry.created).toLocaleDateString(
                  lang === 'uz' ? 'uz-UZ' : 'en-GB',
                  { day: 'numeric', month: 'short', year: 'numeric' }
                );
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setResult(r);
                      go('result');
                    }}
                    className="w-full flex items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#185ADB] dark:hover:border-blue-400 px-4 py-3.5 text-left transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 dark:text-slate-100">
                        {getWritingModeLabel(r.mode, lang)}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {summary}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">
                      {formattedDate}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => go('home')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2.5 text-sm transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('back')}
          </button>
        </section>
      )}

      {/* Honest Disclaimer Footer */}
      <footer className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
        {t('footer')}
      </footer>
    </div>
  );
};
