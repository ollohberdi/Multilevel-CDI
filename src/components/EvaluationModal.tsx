import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  BookOpen,
  ArrowRight,
  Compass,
  MapPin,
} from 'lucide-react';
import {
  EvaluatedQuestionResult,
  TestEvaluationSummary,
} from '../types/exam';
import { formatTimer } from '../utils/scoring';

interface EvaluationModalProps {
  evaluation: TestEvaluationSummary;
  onClose: () => void;
  onBackToHub: () => void;
  onNextPassage?: () => void;
  onLocateQuestion?: (item: EvaluatedQuestionResult) => void;
}

export const EvaluationModal: React.FC<EvaluationModalProps> = ({
  evaluation,
  onClose,
  onBackToHub,
  onNextPassage,
  onLocateQuestion,
}) => {
  const [partFilter, setPartFilter] = useState<'all' | number>('all');
  const isListening = evaluation.section === 'listening';
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'incorrect' | 'correct'
  >('all');

  const incorrectCount = evaluation.questionResults.filter(
    (q) => !q.isCorrect
  ).length;
  const correctCount = evaluation.questionResults.filter(
    (q) => q.isCorrect
  ).length;

  const filteredQuestions = evaluation.questionResults.filter((q) => {
    if (partFilter !== 'all' && q.partNumber !== partFilter) return false;
    if (statusFilter === 'incorrect' && q.isCorrect) return false;
    if (statusFilter === 'correct' && !q.isCorrect) return false;
    return true;
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="evaluation-modal-title"
      className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs z-50 flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-xl border border-slate-200 overflow-hidden text-slate-900">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div>
            <span className="text-xs font-mono-tabular font-bold text-blue-700 block">
              OFFICIAL MULTILEVEL SCORE REPORT & VERBATIM TEXT PROOF
            </span>
            <h2
              id="evaluation-modal-title"
              className="font-display text-xl font-extrabold text-slate-950 mt-0.5"
            >
              {evaluation.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close score report"
            className="p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 cdi-scrollbar">
          {/* Score Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center font-mono-tabular">
            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200">
              <span className="text-xs text-slate-600 font-semibold block font-sans">
                Raw Score
              </span>
              <span className="text-2xl font-extrabold text-blue-700 mt-1 block">
                {evaluation.correctCount} / {evaluation.totalQuestions}
              </span>
              <span className="text-xs text-slate-600 mt-0.5 block">
                {evaluation.percentage}% Accuracy
              </span>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <span className="text-xs text-slate-600 font-semibold block font-sans">
                Rasch Scaled Score
              </span>
              <span className="text-2xl font-extrabold text-emerald-700 mt-1 block">
                {evaluation.scaledScore} / 75
              </span>
              <span className="text-xs text-slate-600 mt-0.5 block">
                Official 0–75 Scale
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-100 border border-slate-200">
              <span className="text-xs text-slate-600 font-semibold block font-sans">
                CEFR Level Achieved
              </span>
              <span className="text-2xl font-extrabold text-slate-900 mt-1 block">
                {evaluation.cefrLevel}
              </span>
              <span className="text-xs text-slate-600 mt-0.5 block font-sans">
                {evaluation.scaledScore >= 65
                  ? 'Advanced (65–75)'
                  : evaluation.scaledScore >= 51
                  ? 'Upper-Intermediate (51–64)'
                  : evaluation.scaledScore >= 38
                  ? 'Intermediate (38–50)'
                  : 'Below B1 (<38)'}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-100 border border-slate-200">
              <span className="text-xs text-slate-600 font-semibold block font-sans">
                Time Elapsed
              </span>
              <span className="text-2xl font-extrabold text-slate-900 mt-1 block">
                {formatTimer(evaluation.elapsedSeconds)}
              </span>
              <span className="text-xs text-slate-600 mt-0.5 block font-sans">
                CDI Exam Session
              </span>
            </div>
          </div>

          {/* Educational Next-Step Advice Banner */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3 text-xs">
            <Compass className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold text-slate-900 block">
                Study Recommendation Based on Your Score ({evaluation.scaledScore}/75 · CEFR {evaluation.cefrLevel}):
              </span>
              <p className="text-slate-600 leading-relaxed">
                {incorrectCount === 0
                  ? 'Outstanding performance! You answered every question correctly. Challenge yourself with another passage or a Full 60-Minute Reading Mock.'
                  : `Review the ${incorrectCount} missed ${
                      incorrectCount === 1 ? 'question' : 'questions'
                    } below. Pay close attention to the verbatim Text Proof quote from the passage to see how synonyms and paraphrases signal the correct answer.`}
              </p>
            </div>
          </div>

          {/* Part-by-Part Breakdown if Full Test */}
          {evaluation.partBreakdowns.length > 1 && (
            <div className="space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Part-by-Part Performance Breakdown (Click any part to filter)
              </h3>
              <div
                className={`grid grid-cols-1 gap-3 ${
                  evaluation.partBreakdowns.length === 6
                    ? 'sm:grid-cols-3 lg:grid-cols-6'
                    : 'sm:grid-cols-5'
                }`}
              >
                {evaluation.partBreakdowns.map((pb) => (
                  <button
                    key={pb.partNumber}
                    type="button"
                    onClick={() =>
                      setPartFilter(
                        partFilter === pb.partNumber ? 'all' : pb.partNumber
                      )
                    }
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      partFilter === pb.partNumber
                        ? 'border-blue-600 bg-blue-50/50'
                        : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                      <span>Part {pb.partNumber}</span>
                      <span className="font-mono-tabular text-blue-700">
                        {pb.correct}/{pb.total}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-1">
                      {pb.partTitle}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Answers & Text Proof */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                Detailed Explanation & Verbatim Text Proof ({filteredQuestions.length}{' '}
                Questions)
              </h3>

              {/* Filter by All / Incorrect / Correct */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setStatusFilter('all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    statusFilter === 'all'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  All ({evaluation.questionResults.length})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('incorrect')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    statusFilter === 'incorrect'
                      ? 'bg-red-700 text-white border-red-700'
                      : 'bg-white text-red-700 border-red-200 hover:bg-red-50'
                  }`}
                >
                  Mistakes to Review ({incorrectCount})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('correct')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    statusFilter === 'correct'
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  Correct ({correctCount})
                </button>
                {partFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setPartFilter('all')}
                    className="text-xs font-semibold text-blue-700 hover:underline ml-2 cursor-pointer"
                  >
                    Reset Part Filter
                  </button>
                )}
              </div>
            </div>

            {filteredQuestions.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600">
                No questions match the selected filter.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredQuestions.map((item) => (
                  <div
                    key={item.questionKey}
                    className={`p-4 rounded-xl border ${
                      item.isCorrect
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : 'border-red-200 bg-red-50/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="text-sm font-bold text-slate-900">
                        <span className="font-mono-tabular mr-1.5">
                          Q{item.canonicalNumber}:
                        </span>
                        <span>{item.prompt}</span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-bold shrink-0 ${
                          item.isCorrect
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {item.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Correct</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Incorrect</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mb-3">
                      <div>
                        <span className="font-semibold text-slate-600">
                          Your Answer:{' '}
                        </span>
                        <span
                          className={`font-bold ${
                            item.isCorrect ? 'text-emerald-700' : 'text-red-700'
                          }`}
                        >
                          {item.userAnswer || '(Not Answered)'}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-600">
                          Correct Answer:{' '}
                        </span>
                        <span className="font-bold text-slate-900">
                          {item.correctAnswerDisplay}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs space-y-1.5">
                      <div className="flex items-start justify-between gap-3">
                        <p className="italic text-slate-600 flex-1">
                          <strong className="not-italic text-slate-800">
                            {isListening ? 'Audio Proof: ' : 'Text Proof: '}
                          </strong>
                          {item.quote}
                        </p>
                        {!isListening && onLocateQuestion && (
                          <button
                            type="button"
                            onClick={() => onLocateQuestion(item)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 shrink-0 cursor-pointer transition-colors"
                          >
                            <MapPin className="w-3 h-3" />
                            <span>Locate [{item.canonicalNumber}]</span>
                          </button>
                        )}
                      </div>
                      <p className="text-slate-800 font-medium">
                        <strong className="text-slate-900">
                          Explanation:{' '}
                        </strong>
                        {item.explanation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-200 flex flex-wrap justify-between items-center gap-3 bg-slate-50">
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {isListening ? 'Back to Listening Hub' : 'Back to Reading Hub'}
            </span>
          </button>

          <div className="flex items-center gap-3">
            {onNextPassage && (
              <button
                type="button"
                onClick={onNextPassage}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
              >
                <span>Next Passage in Part</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                {isListening
                  ? 'Review Questions & Answers'
                  : 'Review Passage & Answers'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
