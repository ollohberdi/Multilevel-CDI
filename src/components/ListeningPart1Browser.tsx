import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Headphones,
  Search,
  Volume2,
  Clock,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { StandaloneListeningPart1Exercise } from '../types/listening';
import {
  Part1DraftMap,
  Part1RangeFilter,
  countExerciseDraftAnswers,
  filterPart1Exercises,
  hasExerciseAudio,
} from '../data/listeningPart1Exercises';

interface ListeningPart1BrowserProps {
  exercises: StandaloneListeningPart1Exercise[];
  drafts: Part1DraftMap;
  onSelectExercise: (exercise: StandaloneListeningPart1Exercise) => void;
  onBack: () => void;
}

export const ListeningPart1Browser: React.FC<ListeningPart1BrowserProps> = ({
  exercises,
  drafts,
  onSelectExercise,
  onBack,
}) => {
  const [range, setRange] = useState<Part1RangeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(
    () => filterPart1Exercises(exercises, range, searchQuery),
    [exercises, range, searchQuery]
  );

  const audioReadyCount = useMemo(
    () => exercises.filter((e) => hasExerciseAudio(e)).length,
    [exercises]
  );

  const startedCount = useMemo(
    () =>
      exercises.filter((e) => countExerciseDraftAnswers(drafts, e.id) > 0)
        .length,
    [exercises, drafts]
  );

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-9 space-y-6">
      {/* Header & Back */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Listening Hub</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
              <Headphones className="w-3.5 h-3.5" />
              <span>Listening · Part 1 · {exercises.length} Separate Exercises</span>
            </div>
            <h1 className="text-3xl sm:text-[34px] font-extrabold text-slate-900 tracking-tight">
              Part 1: Short Sentence Replies
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-500 max-w-2xl">
              Choose any exercise below to practice Part 1 replies. Exercises with audio ready include instant scoring, redo, and full script review; remaining tracks are added in batches.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
            <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700">
              {startedCount} / {exercises.length} started
            </span>
            <span
              className={`px-3 py-1.5 rounded-xl border inline-flex items-center gap-1.5 ${
                audioReadyCount > 0
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-amber-50 border-amber-200 text-amber-800'
              }`}
            >
              {audioReadyCount === 0 ? (
                <>
                  <Clock className="w-3.5 h-3.5" />
                  <span>Audio pending</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{audioReadyCount} / {exercises.length} with audio</span>
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter exercise range"
          className="inline-flex items-center gap-1 bg-slate-100 rounded-xl p-1 self-start"
        >
          {(
            [
              { id: 'all', label: `All (${exercises.length})` },
              { id: '1-25', label: '1–25' },
              { id: '26-50', label: '26–50' },
            ] as { id: Part1RangeFilter; label: string }[]
          ).map((pill) => {
            const active = range === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setRange(pill.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#185ADB] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Find exercise (e.g. 12)..."
            aria-label="Search Part 1 exercises"
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#185ADB]/30 focus:border-[#185ADB]"
          />
        </div>
      </div>

      {/* Exercise Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
          <p className="text-base font-bold text-slate-900">
            No matching exercises found
          </p>
          <p className="text-sm text-slate-500">
            Try clearing the search box or switching to All exercises.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filtered.map((ex) => {
            const draftCount = countExerciseDraftAnswers(drafts, ex.id);
            const totalQ = ex.questions.length;
            const isCompleteDraft = draftCount === totalQ && totalQ > 0;
            const audioAvailable = hasExerciseAudio(ex);

            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => onSelectExercise(ex)}
                className="group text-left bg-white border border-slate-200/90 hover:border-[#185ADB] rounded-2xl p-4 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-3 cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-8 h-8 rounded-lg bg-[#EBF2FF] text-[#185ADB] font-mono-tabular font-extrabold text-sm flex items-center justify-center shrink-0">
                      {ex.exerciseNumber}
                    </span>
                    {audioAvailable ? (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold inline-flex items-center gap-1">
                        <Volume2 className="w-3 h-3" />
                        <span>Audio ready</span>
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Audio pending</span>
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-slate-900 group-hover:text-[#185ADB] transition-colors">
                      {ex.title}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {totalQ} {totalQ === 1 ? 'question' : 'questions'} · Options A, B, C
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  {draftCount > 0 ? (
                    <span
                      className={`font-bold inline-flex items-center gap-1 ${
                        isCompleteDraft ? 'text-emerald-700' : 'text-[#185ADB]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {draftCount}/{totalQ} selected
                      </span>
                    </span>
                  ) : (
                    <span className="font-medium text-slate-400">
                      Not started
                    </span>
                  )}

                  <span className="inline-flex items-center gap-0.5 font-bold text-[#185ADB]">
                    <span>Open</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
