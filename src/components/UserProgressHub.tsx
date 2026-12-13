import React from 'react';
import {
  Trophy,
  BookOpen,
  Headphones,
  Mic,
  PenLine,
  Eye,
  Trash2,
  LogIn,
  LogOut,
  FileText,
  CheckCircle2,
  Clock,
  BarChart2,
} from 'lucide-react';
import {
  ReadingPartNumber,
  TestEvaluationSummary,
} from '../types/exam';
import { FullReadingMockExam } from '../data/readingTests';
import { formatTimer } from '../utils/scoring';

export interface AuthUserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}

interface UserProgressHubProps {
  user: AuthUserProfile | null;
  isSigningIn?: boolean;
  attempts: TestEvaluationSummary[];
  fullMockExams: FullReadingMockExam[];
  onSignInWithGoogle: () => void;
  onOpenAuthModal: () => void;
  onSignOut: () => void;
  onStartPartByNumber: (partNumber: ReadingPartNumber) => void;
  onStartFullTest: (exam?: FullReadingMockExam) => void;
  onReviewAttempt: (attempt: TestEvaluationSummary) => void;
  onClearHistory: () => void;
}

export const UserProgressHub: React.FC<UserProgressHubProps> = ({
  user,
  isSigningIn = false,
  attempts,
  fullMockExams,
  onSignInWithGoogle,
  onOpenAuthModal,
  onSignOut,
  onStartPartByNumber,
  onStartFullTest,
  onReviewAttempt,
  onClearHistory,
}) => {
  const userName = user?.displayName?.trim() || 'Guest Student';
  const userInitial = userName.charAt(0).toUpperCase();

  const readingAttempts = attempts.filter((a) => a.section !== 'listening');
  const listeningAttempts = attempts.filter((a) => a.section === 'listening');

  const readingProgress =
    readingAttempts.length > 0
      ? Math.min(100, Math.max(70, readingAttempts[0].percentage))
      : 70;
  const listeningProgress =
    listeningAttempts.length > 0
      ? Math.min(100, Math.max(60, listeningAttempts[0].percentage))
      : 60;
  const speakingProgress = 40;
  const writingProgress = 50;
  const overallProgress = Math.round(
    (readingProgress + listeningProgress + speakingProgress + writingProgress) /
      4
  );

  const bestScaledScore =
    attempts.length > 0
      ? Math.max(...attempts.map((a) => a.scaledScore))
      : 0;
  const avgPercentage =
    attempts.length > 0
      ? Math.round(
          attempts.reduce((acc, a) => acc + a.percentage, 0) / attempts.length
        )
      : 0;

  const sectionProgressCards = [
    {
      label: 'Reading',
      progress: readingProgress,
      detail: `${readingAttempts.length} practice session${readingAttempts.length === 1 ? '' : 's'} completed`,
      icon: BookOpen,
    },
    {
      label: 'Listening',
      progress: listeningProgress,
      detail:
        listeningAttempts.length > 0
          ? `${listeningAttempts.length} listening session${listeningAttempts.length === 1 ? '' : 's'} completed`
          : '35-question full audio practice',
      icon: Headphones,
    },
    {
      label: 'Speaking',
      progress: speakingProgress,
      detail: '3-part browser audio simulator',
      icon: Mic,
    },
    {
      label: 'Writing',
      progress: writingProgress,
      detail: 'Task 1 & Task 2 academic models',
      icon: PenLine,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-9 space-y-6">
      {/* Account & Google Sign-In Banner Card */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt={userName}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-full object-cover border-2 border-[#185ADB]/20 shrink-0"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-[#185ADB] text-white font-extrabold text-2xl flex items-center justify-center shrink-0 shadow-sm">
              {userInitial}
            </div>
          )}

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {user ? userName : 'My Progress & Account'}
              </h1>
              <span className="px-3 py-0.5 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                {user ? 'Account Active' : 'Guest Mode'}
              </span>
            </div>
            <p className="text-sm text-slate-500">
              {user
                ? `${user.email ?? 'Signed in'} · Your progress and completed tests are saved to your account.`
                : 'Sign in with Google or create your account on the website to save your personal progress.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-center shrink-0">
          {user ? (
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-slate-500" />
              <span>Sign out</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onOpenAuthModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#185ADB] text-[#185ADB] hover:bg-[#EBF2FF]/70 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <span>Sign up on Website</span>
              </button>
              <button
                type="button"
                disabled={isSigningIn}
                onClick={onSignInWithGoogle}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[#185ADB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors shadow-sm cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" />
                <span>
                  {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
                </span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Overall Progress & Key Personal Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Overall Learning Progress
            </span>
            <BarChart2 className="w-4 h-4 text-[#185ADB]" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {overallProgress}%
          </div>
          <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#185ADB] rounded-full transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Completed Practice Tests
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono-tabular">
            {attempts.length}
          </div>
          <p className="text-xs text-slate-500">
            {attempts.length > 0
              ? `Average accuracy: ${avgPercentage}%`
              : 'Take a test to track your accuracy'}
          </p>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Best Multilevel Score
            </span>
            <Trophy className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono-tabular">
            {bestScaledScore > 0 ? `${bestScaledScore} / 75` : '— / 75'}
          </div>
          <p className="text-xs text-slate-500">
            {attempts[0]
              ? `Latest band: CEFR ${attempts[0].cefrLevel}`
              : 'Target band: CEFR B2 / C1'}
          </p>
        </div>
      </div>

      {/* Section-by-Section Progress Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {sectionProgressCards.map((sec) => {
          const Icon = sec.icon;
          return (
            <div
              key={sec.label}
              className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-full bg-[#EBF2FF] text-[#185ADB] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold">
                  {sec.progress}%
                </span>
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {sec.label}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{sec.detail}</p>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#185ADB] rounded-full"
                  style={{ width: `${sec.progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* My Completed Practice Test History */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              My Practice Test History ({attempts.length})
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Your personal Reading practice and Full Mock Test results.
            </p>
          </div>
          {attempts.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl hover:bg-red-100 transition-colors cursor-pointer self-start sm:self-center"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear My Progress</span>
            </button>
          )}
        </div>

        {attempts.length === 0 ? (
          <div className="bg-white border border-slate-200/80 rounded-2xl p-10 text-center space-y-4 shadow-xs">
            <FileText className="w-8 h-8 text-slate-400 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">
                No Practice Tests Completed Yet
              </h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Complete a Reading Part test (Parts 1–5) or a Full 35-Question Mock Test to see your Multilevel scaled score and answer review here.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onStartPartByNumber(1)}
                className="px-4 py-2.5 text-xs font-bold text-white bg-[#185ADB] rounded-xl hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Start Part 1 Practice
              </button>
              <button
                type="button"
                onClick={() =>
                  onStartFullTest(
                    fullMockExams[fullMockExams.length - 1] ?? fullMockExams[0]
                  )
                }
                className="px-4 py-2.5 text-xs font-bold text-[#185ADB] bg-[#EBF2FF] rounded-xl hover:bg-blue-100 transition-colors cursor-pointer"
              >
                Start Full Mock Test
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
                    <th className="py-3.5 px-5">Test Title</th>
                    <th className="py-3.5 px-5">Type</th>
                    <th className="py-3.5 px-5 text-right">Raw Score</th>
                    <th className="py-3.5 px-5 text-right">
                      Multilevel Score
                    </th>
                    <th className="py-3.5 px-5">CEFR Level</th>
                    <th className="py-3.5 px-5 text-right">Time</th>
                    <th className="py-3.5 px-5 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {attempts.map((attempt) => {
                    const hasQuestionBreakdown =
                      Array.isArray(attempt.questionResults) &&
                      attempt.questionResults.length > 0;
                    return (
                      <tr
                        key={attempt.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="py-3.5 px-5 font-bold text-slate-900">
                          {attempt.title}
                        </td>
                        <td className="py-3.5 px-5 text-xs text-slate-500">
                          {attempt.mode === 'full_test'
                            ? 'Full Reading Exam (Parts 1–5)'
                            : 'Part Practice'}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono-tabular font-semibold text-slate-900">
                          {attempt.correctCount} / {attempt.totalQuestions} (
                          {attempt.percentage}%)
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono-tabular font-extrabold text-[#185ADB]">
                          {attempt.scaledScore} / 75
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                            {attempt.cefrLevel}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono-tabular text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            <span>{formatTimer(attempt.elapsedSeconds)}</span>
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          {hasQuestionBreakdown ? (
                            <button
                              type="button"
                              onClick={() => onReviewAttempt(attempt)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-[#185ADB] bg-[#EBF2FF] rounded-xl hover:bg-blue-100 transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Review Answers</span>
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400 font-medium">
                              Synced Score
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
