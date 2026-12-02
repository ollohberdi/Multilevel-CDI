import React from 'react';
import {
  ExamSectionId,
  ReadingPartTest,
  TestEvaluationSummary,
} from '../types/exam';
import { FullReadingMockExam } from '../data/readingTests';

interface HomeDashboardProps {
  attempts: TestEvaluationSummary[];
  fullMockExams: FullReadingMockExam[];
  allReadingTests: ReadingPartTest[];
  onSelectSection: (section: ExamSectionId | 'history') => void;
  onStartFullTest: (exam?: FullReadingMockExam) => void;
  onStartSpecificPartTest: (test: ReadingPartTest) => void;
  onReviewAttempt: (attempt: TestEvaluationSummary) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  attempts,
  fullMockExams,
  allReadingTests,
  onSelectSection,
  onStartFullTest,
  onStartSpecificPartTest,
  onReviewAttempt,
}) => {
  const latestAttempt = attempts[0] ?? null;
  const sciencePart3Test = allReadingTests.find(
    (t) => t.id === 'p3-set3-science-under-scrutiny'
  );
  const doorbellPart4Test = allReadingTests.find(
    (t) => t.id === 'p4-set4-invention-of-the-doorbell'
  );

  const formattedLatestDate = latestAttempt
    ? new Date(latestAttempt.completedAt).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
      })
    : '12 November';

  const sections: {
    id: ExamSectionId;
    badge: string;
    title: string;
    description: string;
  }[] = [
    {
      id: 'reading',
      badge: 'Reading',
      title: 'Reading',
      description:
        '35 questions. Passage on the left, questions on the right.',
    },
    {
      id: 'listening',
      badge: 'Listening',
      title: 'Listening',
      description:
        '35 questions. Audio plays once, like the real test.',
    },
    {
      id: 'speaking',
      badge: 'Speaking',
      title: 'Speaking',
      description: '3 parts. Record your answers in the browser.',
    },
    {
      id: 'writing',
      badge: 'Writing',
      title: 'Writing',
      description: '2 tasks, with sample answers to study.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-6">
      {/* Greeting Header */}
      <div className="space-y-1.5">
        <h1 className="text-3xl sm:text-[34px] font-bold text-slate-900 tracking-tight">
          Welcome back, Aziza
        </h1>
        <p className="text-[15px] text-slate-500">
          Practice one section, or take a full mock test.
        </p>
      </div>

      {/* Blue Full Mock Test Banner */}
      <div className="bg-[#185ADB] text-white rounded-2xl px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-white">Full mock test</h2>
          <p className="text-sm sm:text-[15px] text-blue-100">
            All four sections in one sitting, with the same screens as the real exam.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onStartFullTest(
              fullMockExams.find((m) => m.id === 'full-reading-mock-4') ??
                fullMockExams[fullMockExams.length - 1]
            )
          }
          className="px-5 py-3 rounded-xl bg-white text-[#185ADB] font-bold text-sm hover:bg-blue-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
        >
          Start mock test
        </button>
      </div>

      {/* 4 Section Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {sections.map((sec) => (
          <div
            key={sec.id}
            className="bg-white border border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                {sec.badge}
              </span>
              <h3 className="text-xl font-bold text-slate-900">{sec.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {sec.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectSection(sec.id)}
              className="w-full py-2.5 px-4 rounded-xl border border-[#185ADB] text-[#185ADB] font-bold text-sm hover:bg-[#EBF2FF]/60 transition-colors cursor-pointer"
            >
              Start
            </button>
          </div>
        ))}
      </div>

      {/* Newly Added Full Mock 4 & Reading Passages */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {fullMockExams
          .filter((m) => m.id === 'full-reading-mock-4')
          .map((mock4) => (
            <div
              key={mock4.id}
              className="bg-white border border-slate-200/90 rounded-2xl px-6 py-4 flex flex-col justify-between gap-4"
            >
              <div className="space-y-0.5">
                <h3 className="text-base font-bold text-slate-900">
                  {mock4.title}
                </h3>
                <p className="text-xs text-slate-500">
                  Parts 1–5 · 35 questions · 60 mins
                </p>
              </div>

              <div className="flex items-center justify-between gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                  Full Mock 4
                </span>
                <button
                  type="button"
                  onClick={() => onStartFullTest(mock4)}
                  className="px-4 py-2 rounded-xl border border-[#185ADB] text-[#185ADB] font-bold text-xs hover:bg-[#EBF2FF]/60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Start Mock 4
                </button>
              </div>
            </div>
          ))}

        {[sciencePart3Test, doorbellPart4Test].map((item) => {
          if (!item) return null;
          return (
            <div
              key={item.id}
              className="bg-white border border-slate-200/90 rounded-2xl px-6 py-4 flex flex-col justify-between gap-4"
            >
              <div className="space-y-0.5">
                <h3 className="text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500">
                  Reading Part {item.partNumber} · {item.questionRangeLabel}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                  Part {item.partNumber}
                </span>
                <button
                  type="button"
                  onClick={() => onStartSpecificPartTest(item)}
                  className="px-4 py-2 rounded-xl border border-[#185ADB] text-[#185ADB] font-bold text-xs hover:bg-[#EBF2FF]/60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Start Part {item.partNumber}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Latest Result Strip */}
      <div className="bg-white border border-slate-200/90 rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <h3 className="text-base font-bold text-slate-900">Latest result</h3>
          <p className="text-sm text-slate-500">
            {latestAttempt
              ? `${latestAttempt.title}, ${formattedLatestDate}`
              : 'Mock test, 12 November'}
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-center">
          <span className="px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
            {latestAttempt ? latestAttempt.cefrLevel : 'B2'}
          </span>
          <button
            type="button"
            onClick={() => {
              if (latestAttempt) {
                onReviewAttempt(latestAttempt);
              } else {
                onSelectSection('history');
              }
            }}
            className="px-5 py-2.5 rounded-xl border border-[#185ADB] text-[#185ADB] font-bold text-sm hover:bg-[#EBF2FF]/60 transition-colors cursor-pointer whitespace-nowrap"
          >
            View results
          </button>
        </div>
      </div>
    </div>
  );
};
