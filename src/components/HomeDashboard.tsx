import React from 'react';
import {
  BookOpen,
  Headphones,
  Mic,
  PenLine,
  ClipboardCheck,
  Calendar,
  ArrowRight,
  ChevronRight,
  Play,
  FileText,
  Lightbulb,
  Trophy,
  LogIn,
  UserCheck,
} from 'lucide-react';
import {
  ExamSectionId,
  ReadingPartTest,
  TestEvaluationSummary,
} from '../types/exam';
import { FullReadingMockExam } from '../data/readingTests';
import { AuthUserProfile } from './UserProgressHub';
import { NavTabId } from './SidebarNav';

interface HomeDashboardProps {
  user: AuthUserProfile | null;
  isSigningIn?: boolean;
  attempts: TestEvaluationSummary[];
  fullMockExams: FullReadingMockExam[];
  allReadingTests: ReadingPartTest[];
  onSelectSection: (section: NavTabId) => void;
  onStartFullTest: (exam?: FullReadingMockExam) => void;
  onStartSpecificPartTest: (test: ReadingPartTest) => void;
  onReviewAttempt: (attempt: TestEvaluationSummary) => void;
  onSignInWithGoogle: () => void;
  onOpenAuthModal: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  user,
  isSigningIn = false,
  attempts,
  fullMockExams,
  allReadingTests,
  onSelectSection,
  onStartFullTest,
  onStartSpecificPartTest,
  onReviewAttempt,
  onSignInWithGoogle,
  onOpenAuthModal,
}) => {
  const latestAttempt = attempts[0] ?? null;
  const sciencePart3Test = allReadingTests.find(
    (t) => t.id === 'p3-set3-science-under-scrutiny'
  );
  const doorbellPart4Test = allReadingTests.find(
    (t) => t.id === 'p4-set4-invention-of-the-doorbell'
  );

  const todayDisplay = new Date().toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  const formattedLatestDate = latestAttempt
    ? new Date(latestAttempt.completedAt).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '28 November 2024';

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

  const sections: {
    id: ExamSectionId;
    title: string;
    description: string;
    progress: number;
    buttonLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'reading',
      title: 'Reading',
      description: '35 questions · Passage on the left, questions on the right.',
      progress: readingProgress,
      buttonLabel: 'Continue',
      icon: BookOpen,
    },
    {
      id: 'listening',
      title: 'Listening',
      description: '35 questions across 6 parts. Audio plays with interactive map & notes.',
      progress: listeningProgress,
      buttonLabel: 'Continue',
      icon: Headphones,
    },
    {
      id: 'speaking',
      title: 'Speaking',
      description: '3 parts. Record your answers in the browser.',
      progress: 40,
      buttonLabel: 'Start',
      icon: Mic,
    },
    {
      id: 'writing',
      title: 'Writing',
      description: 'Tasks 1.1, 1.2 & 2 with instant band scores and marked errors.',
      progress: 50,
      buttonLabel: 'Start',
      icon: PenLine,
    },
  ];

  const overallProgress = Math.round(
    sections.reduce((acc, s) => acc + s.progress, 0) / sections.length
  );

  const welcomeName = user?.displayName || 'Student';

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-9 space-y-6">
      {/* Greeting Header + Progress Bar + Google Sign-In / Sign Up / Date Badge */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-2.5 flex-1 max-w-xl">
          <h1 className="text-3xl sm:text-[34px] font-extrabold text-slate-900 tracking-tight">
            Welcome back, {welcomeName}
          </h1>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <p className="text-[15px] text-slate-600">
                Your learning progress:{' '}
                <strong className="font-bold text-slate-900">
                  {overallProgress}%
                </strong>
              </p>
              <button
                type="button"
                onClick={() => onSelectSection('account')}
                className="text-xs font-bold text-[#185ADB] hover:underline cursor-pointer"
              >
                View my progress →
              </button>
            </div>
            <div className="w-full max-w-md h-2.5 bg-blue-100/90 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#185ADB] rounded-full transition-all duration-500"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start">
          {!user ? (
            <>
              <button
                type="button"
                onClick={onOpenAuthModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-blue-50 text-[#185ADB] border border-[#185ADB]/40 shadow-2xs text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Sign up</span>
              </button>
              <button
                type="button"
                onClick={onSignInWithGoogle}
                disabled={isSigningIn}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#185ADB] hover:bg-blue-700 text-white shadow-xs text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{isSigningIn ? 'Signing in...' : 'Sign in with Google'}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onSelectSection('account')}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold hover:bg-emerald-100/70 transition-colors cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{user.displayName}</span>
            </button>
          )}

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/90 shadow-xs text-xs font-semibold text-slate-700">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>{todayDisplay}</span>
          </div>
        </div>
      </div>

      {/* Royal Blue Full Mock Test Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#185ADB] via-[#1D63E8] to-[#2572FF] text-white rounded-2xl px-6 sm:px-7 py-5 shadow-md shadow-blue-600/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Subtle decorative diagonal sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-12 w-72 h-48 bg-white/10 rotate-12 rounded-3xl"
        />
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center shrink-0 border border-white/20">
            <ClipboardCheck className="w-6 h-6 text-white" />
          </div>
          <div className="space-y-0.5">
            <h2 className="text-xl font-bold text-white">Full mock test</h2>
            <p className="text-sm text-blue-100">
              Take a full Multilevel practice test with real exam format (Mock 1, Mock 2, Mock 4 & Mock 5).
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            onStartFullTest(
              fullMockExams.find((m) => m.id === 'full-reading-mock-5') ??
                fullMockExams[fullMockExams.length - 1]
            )
          }
          className="relative z-10 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#185ADB] font-bold text-sm hover:bg-blue-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center shadow-xs"
        >
          <span>Start mock test</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 4 Section Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <div
              key={sec.id}
              onClick={() => onSelectSection(sec.id)}
              className="group bg-white border border-slate-200/80 hover:border-blue-300 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-5 cursor-pointer"
            >
              <div className="space-y-3.5">
                {/* Top Icon Circle + Chevron */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-full bg-[#EBF2FF] text-[#185ADB] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#185ADB] group-hover:translate-x-0.5 transition-all" />
                </div>

                {/* Title + Green Progress Pill */}
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-slate-900">
                    {sec.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold">
                    {sec.progress}%
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed min-h-[38px]">
                  {sec.description}
                </p>

                {/* Progress Bar */}
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#185ADB] rounded-full transition-all duration-500"
                    style={{ width: `${sec.progress}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectSection(sec.id);
                }}
                className="w-full py-2.5 px-4 rounded-xl border border-[#185ADB]/80 text-[#185ADB] font-bold text-xs sm:text-sm hover:bg-[#EBF2FF]/70 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-[#185ADB]" />
                <span>{sec.buttonLabel}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Featured Reading Passages Row (Part 3 Science Under Scrutiny & Part 4 The Invention of the Doorbell) */}
      {(sciencePart3Test || doorbellPart4Test) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sciencePart3Test && (
            <div className="bg-white border border-slate-200/80 rounded-2xl px-5 py-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-[15px] font-bold text-slate-900">
                    {sciencePart3Test.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Reading Part 3 · {sciencePart3Test.questionRangeLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 self-start sm:self-center shrink-0">
                <span className="px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                  Part 3
                </span>
                <button
                  type="button"
                  onClick={() => onStartSpecificPartTest(sciencePart3Test)}
                  className="px-4 py-2 rounded-xl border border-[#185ADB] text-[#185ADB] font-bold text-xs hover:bg-[#EBF2FF]/60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Start Part 3
                </button>
              </div>
            </div>
          )}

          {doorbellPart4Test && (
            <div className="bg-white border border-slate-200/80 rounded-2xl px-5 py-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-[15px] font-bold text-slate-900">
                    {doorbellPart4Test.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Reading Part 4 · {doorbellPart4Test.questionRangeLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 self-start sm:self-center shrink-0">
                <span className="px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                  Part 4
                </span>
                <button
                  type="button"
                  onClick={() => onStartSpecificPartTest(doorbellPart4Test)}
                  className="px-4 py-2 rounded-xl border border-[#185ADB] text-[#185ADB] font-bold text-xs hover:bg-[#EBF2FF]/60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Start Part 4
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Latest Personal Result Strip -> Navigates to User's Account Progress */}
      <div className="bg-white border border-slate-200/80 rounded-2xl px-6 py-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6 text-amber-500" />
          </div>
          <div className="space-y-0.5">
            <h3 className="text-base font-bold text-slate-900">
              Latest result
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              {latestAttempt
                ? `${latestAttempt.title} · ${formattedLatestDate}`
                : 'Mock test · 28 November 2024'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 self-start sm:self-center">
          <span className="px-3.5 py-1.5 rounded-full bg-[#EBF2FF] text-[#185ADB] text-sm font-extrabold">
            {latestAttempt ? latestAttempt.cefrLevel : 'B2'}
          </span>
          <div className="text-slate-900 font-extrabold text-xl tracking-tight">
            {latestAttempt ? latestAttempt.scaledScore : 62}{' '}
            <span className="text-sm font-semibold text-slate-400">/ 75</span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (latestAttempt) {
                onReviewAttempt(latestAttempt);
              } else {
                onSelectSection('account');
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F8FF] hover:bg-[#EBF2FF] text-slate-800 hover:text-[#185ADB] font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>View my progress</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
