import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Lightbulb,
  Printer,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type {
  WritingAttemptResult,
  WritingCriteriaFeedback,
  WritingErrorType,
  WritingLanguage,
  WritingTaskId,
  WritingTaskResult,
} from '../types/writing';
import { translateWriting } from '../data/writingI18n';
import {
  formatWritingCopySummary,
  getWritingLevelText,
  getWritingModeLabel,
  getWritingTaskKindLabel,
} from '../utils/writingGrading';
import { WritingMarkedScript } from './WritingMarkedScript';

interface WritingResultsViewProps {
  result: WritingAttemptResult;
  lang: WritingLanguage;
  onNewPractice: () => void;
  onWriteAgain: () => void;
  onToast: (message: string, isError?: boolean) => void;
}

const CRITERIA_KEYS: Array<keyof WritingCriteriaFeedback> = [
  'task',
  'register',
  'grammar',
  'vocabulary',
  'organisation',
];

const ERROR_TYPE_STYLES: Record<WritingErrorType, string> = {
  grammar:
    'bg-red-50 dark:bg-red-900/40 text-red-700 dark:text-red-200 border-red-200 dark:border-red-700/60',
  vocabulary:
    'bg-violet-50 dark:bg-violet-900/40 text-violet-700 dark:text-violet-200 border-violet-200 dark:border-violet-700/60',
  spelling:
    'bg-amber-50 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 border-amber-200 dark:border-amber-700/60',
  punctuation:
    'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600',
  register:
    'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-200 border-blue-200 dark:border-blue-700/60',
};

const TASK_ACCENT_STROKE: Record<WritingTaskId, string> = {
  '1.1': 'stroke-amber-500 dark:stroke-amber-400',
  '1.2': 'stroke-blue-600 dark:stroke-blue-400',
  '2': 'stroke-rose-500 dark:stroke-rose-400',
};

interface ScoreRingProps {
  value: number;
  max: number;
  size?: 'lg' | 'sm';
  strokeClass?: string;
}

const ScoreRing: React.FC<ScoreRingProps> = ({
  value,
  max,
  size = 'lg',
  strokeClass = 'stroke-[#185ADB] dark:stroke-blue-400',
}) => {
  const pct = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const radius = size === 'lg' ? 44 : 28;
  const strokeWidth = size === 'lg' ? 9 : 6;
  const box = (radius + strokeWidth) * 2;
  const center = box / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - pct);

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${
        size === 'lg' ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-16 h-16'
      }`}
      aria-label={`${value} / ${max}`}
    >
      <svg
        viewBox={`0 0 ${box} ${box}`}
        className="w-full h-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-slate-200 dark:stroke-slate-700"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className={strokeClass}
        />
      </svg>
      <div className="absolute inset-0 flex items-baseline justify-center pt-[34%] font-display">
        <span
          className={`font-bold leading-none text-slate-900 dark:text-slate-100 font-mono-tabular ${
            size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-lg'
          }`}
        >
          {value}
        </span>
        <span
          className={`font-medium text-slate-500 dark:text-slate-400 ml-0.5 ${
            size === 'lg' ? 'text-sm' : 'text-[11px]'
          }`}
        >
          /{max}
        </span>
      </div>
    </div>
  );
};

interface TaskResultSectionProps {
  taskResult: WritingTaskResult;
  lang: WritingLanguage;
}

const TaskResultSection: React.FC<TaskResultSectionProps> = ({
  taskResult,
  lang,
}) => {
  const [showFix, setShowFix] = useState(true);
  const t = (key: Parameters<typeof translateWriting>[1], vars?: Record<string, string | number>) =>
    translateWriting(lang, key, vars);

  const visibleCriteria = CRITERIA_KEYS.filter(
    (k) => taskResult.criteria[k] && taskResult.criteria[k].trim().length > 0
  );

  return (
    <section
      id={`writing-task-${taskResult.task.replace('.', '-')}`}
      className="pt-6 border-t border-slate-200 dark:border-slate-700 first:border-t-0 first:pt-0 scroll-mt-6"
    >
      <header className="flex flex-wrap items-center gap-4 mb-5">
        <ScoreRing
          value={taskResult.band}
          max={taskResult.max_band}
          size="sm"
          strokeClass={TASK_ACCENT_STROKE[taskResult.task]}
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            {t('taskWord')} {taskResult.task}:{' '}
            {getWritingTaskKindLabel(taskResult.task, lang)}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            {getWritingLevelText(taskResult.level, lang)} ·{' '}
            {t('words', { n: taskResult.word_count })}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            {t('comment')}
          </h4>
          <div className="space-y-2.5 text-[15px] leading-relaxed text-slate-800 dark:text-slate-200">
            {taskResult.comment
              .split(/\n+/)
              .filter(Boolean)
              .map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
          </div>
          {taskResult.confidence === 'low' && (
            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-300 dark:border-amber-600/60 bg-amber-50 dark:bg-amber-900/35 px-3.5 py-2.5 text-sm text-amber-900 dark:text-amber-100">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-300" />
              <span>{t('close')}</span>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            {t('criteriaT')}
          </h4>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {visibleCriteria.map((key) => (
              <li
                key={key}
                className="py-2.5 first:pt-0 last:pb-0 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
              >
                <span className="font-bold text-slate-900 dark:text-slate-100 mr-1.5">
                  {t(`crit_${key}`)}:
                </span>
                {taskResult.criteria[key]}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t('marked')}
          </h4>
          <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer select-none print:hidden">
            <input
              type="checkbox"
              checked={showFix}
              onChange={(e) => setShowFix(e.target.checked)}
              className="w-4 h-4 rounded accent-[#185ADB]"
            />
            <span>{t('showFix')}</span>
          </label>
        </div>
        <WritingMarkedScript
          text={taskResult.answer}
          errors={taskResult.errors}
          showCorrections={showFix}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            {t('mistakes')}
          </h4>
          {taskResult.errors.length === 0 ? (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t('noMistakes')}
            </p>
          ) : (
            <ul className="space-y-3">
              {taskResult.errors.map((err, i) => (
                <li
                  key={`${err.original}-${i}`}
                  className="flex flex-col sm:flex-row sm:items-start gap-2 text-sm pb-3 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0"
                >
                  <span
                    className={`inline-flex items-center self-start shrink-0 px-2 py-0.5 rounded-md border text-[11px] font-semibold uppercase tracking-wide ${
                      ERROR_TYPE_STYLES[err.type]
                    }`}
                  >
                    {t(`t_${err.type}`)}
                  </span>
                  <div className="min-w-0 leading-relaxed">
                    <span className="line-through text-red-700 dark:text-red-300 decoration-red-500/70">
                      {err.original}
                    </span>{' '}
                    <span className="text-slate-400 dark:text-slate-500">→</span>{' '}
                    <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                      {err.correction}
                    </span>
                    {err.note && (
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {err.note}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {taskResult.tips.length > 0 && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">
            <h4 className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              {t('tips')}
            </h4>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200 list-disc pl-5">
              {taskResult.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export const WritingResultsView: React.FC<WritingResultsViewProps> = ({
  result,
  lang,
  onNewPractice,
  onWriteAgain,
  onToast,
}) => {
  const [copied, setCopied] = useState(false);
  const isFull = result.mode === 'full';
  const t = (key: Parameters<typeof translateWriting>[1], vars?: Record<string, string | number>) =>
    translateWriting(lang, key, vars);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatWritingCopySummary(result));
      setCopied(true);
      onToast(t('copied'));
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast(t('copyFail'), true);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const headlineLevel =
    isFull && result.overall_level
      ? getWritingLevelText(result.overall_level, lang)
      : getWritingLevelText(result.tasks[0]?.level || 'No attempt', lang);

  return (
    <div className="space-y-6" data-testid="writing-results-view">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {t('result')}: {getWritingModeLabel(result.mode, lang)}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 hidden print:block">
          {t('printNote')}
        </p>
      </div>

      {/* Summary card */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center gap-6">
        <ScoreRing
          value={isFull ? result.total ?? 0 : result.tasks[0]?.band ?? 0}
          max={isFull ? result.max_total ?? 17 : result.tasks[0]?.max_band ?? 6}
          size="lg"
        />

        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {isFull && (
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t('standard')}
              </dt>
              <dd className="text-3xl font-bold font-mono-tabular text-slate-900 dark:text-slate-100 mt-0.5">
                {result.standard_score ?? 0}
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400 ml-1">
                  / 75
                </span>
              </dd>
            </div>
          )}
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('level')}
            </dt>
            <dd className="text-3xl font-bold text-[#185ADB] dark:text-blue-400 mt-0.5">
              {headlineLevel}
            </dd>
          </div>
        </dl>
      </div>

      {/* Full-test quick jump cards */}
      {isFull && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 print:hidden">
          {result.tasks.map((taskRes) => (
            <button
              key={taskRes.task}
              type="button"
              onClick={() => {
                document
                  .getElementById(`writing-task-${taskRes.task.replace('.', '-')}`)
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#185ADB] dark:hover:border-blue-400 px-4 py-3.5 text-left transition-colors cursor-pointer"
            >
              <div>
                <p className="font-bold text-slate-900 dark:text-slate-100">
                  {t('taskWord')} {taskRes.task}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {getWritingLevelText(taskRes.level, lang)}
                </p>
              </div>
              <span className="font-mono-tabular font-bold text-slate-900 dark:text-slate-100">
                {taskRes.band} / {taskRes.max_band}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Per-task breakdowns */}
      <div className="space-y-8">
        {result.tasks.map((taskRes) => (
          <TaskResultSection key={taskRes.task} taskResult={taskRes} lang={lang} />
        ))}
      </div>

      {/* Bottom actions */}
      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-700 print:hidden">
        <button
          type="button"
          onClick={onNewPractice}
          className="inline-flex items-center gap-2 rounded-xl bg-[#185ADB] hover:bg-blue-700 text-white font-semibold px-5 py-2.5 text-sm transition-colors cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          {t('fresh')}
        </button>
        <button
          type="button"
          onClick={onWriteAgain}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold px-4 py-2.5 text-sm transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          {t('again')}
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold px-4 py-2.5 text-sm transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          {t('copy')}
        </button>
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold px-4 py-2.5 text-sm transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          {t('pdf')}
        </button>
      </div>
    </div>
  );
};
