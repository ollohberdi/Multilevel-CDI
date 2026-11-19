import React from 'react';
import { ExamSectionId } from '../types/exam';

interface SectionPreviewPanelProps {
  section: Exclude<ExamSectionId, 'reading'>;
  onReturnToReading: () => void;
}

const SECTION_DETAILS: Record<
  Exclude<ExamSectionId, 'reading'>,
  {
    title: string;
    subtitle: string;
    bannerTitle: string;
    bannerDesc: string;
    parts: {
      badge: string;
      title: string;
      details: string;
    }[];
  }
> = {
  listening: {
    title: 'Listening',
    subtitle: '35 questions across 6 parts. Audio plays once, like the real test.',
    bannerTitle: 'Listening format & study guide',
    bannerDesc:
      '35–40 minutes · 35 questions · Graded on the 0–75 Multilevel Rasch scale (CEFR B1 / B2 / C1).',
    parts: [
      {
        badge: 'Part 1 · Q1–8',
        title: 'Short Dialogues',
        details:
          'Eight short, independent 3-option multiple-choice conversations on everyday topics.',
      },
      {
        badge: 'Part 2 · Q9–14',
        title: 'Note Completion',
        details:
          'Fill in missing 1-word facts, dates, prices, or names from an informational monologue.',
      },
      {
        badge: 'Part 3 · Q15–18',
        title: 'Speaker Matching',
        details:
          'Match 4 speakers talking about a shared theme to statements A–F (with 2 extra options).',
      },
      {
        badge: 'Part 4 · Q19–23',
        title: 'Map Labelling',
        details:
          'Follow spatial directions to label rooms, buildings, or park facilities on a map.',
      },
      {
        badge: 'Part 5 · Q24–29',
        title: 'Extended Interview',
        details:
          'Answer 6 multiple-choice questions on an in-depth radio interview with an expert.',
      },
      {
        badge: 'Part 6 · Q30–35',
        title: 'Academic Lecture',
        details:
          'Complete university-style lecture notes using one exact word from the recording.',
      },
    ],
  },
  writing: {
    title: 'Writing',
    subtitle: '2 tasks (60 minutes total), with sample structures and C1 phrases to study.',
    bannerTitle: 'Writing format & C1 task structures',
    bannerDesc:
      'Task 1 (150+ words, 20 mins) & Task 2 (250+ words, 40 mins) · Graded on the 0–75 Multilevel scale.',
    parts: [
      {
        badge: 'Task 1 · 150+ words',
        title: 'Formal & Informal Letter / Email',
        details:
          'Respond to a situation prompt addressing all three bulleted points in clear, well-organized paragraphs.',
      },
      {
        badge: 'Task 2 · 250+ words',
        title: 'Opinion & Problem-Solution Essay',
        details:
          'Write a 4-paragraph academic essay evaluating both sides of a debate with clear examples and cohesive linkers.',
      },
      {
        badge: 'C1 Criterion 1',
        title: 'Task Achievement & Coherence',
        details:
          'Cover every prompt requirement and organize ideas logically using contrast linkers ("Notwithstanding", "Whereas").',
      },
      {
        badge: 'C1 Criterion 2',
        title: 'Lexical & Grammatical Range',
        details:
          'Combine academic collocations with complex clause structures (conditionals, passive voice, relative clauses).',
      },
    ],
  },
  speaking: {
    title: 'Speaking',
    subtitle: '3 parts. Record your answers in the browser.',
    bannerTitle: 'Speaking format',
    bannerDesc: '12–15 minutes · Recorded responses in the browser.',
    parts: [],
  },
};

export const SectionPreviewPanel: React.FC<SectionPreviewPanelProps> = ({
  section,
  onReturnToReading,
}) => {
  const info = SECTION_DETAILS[section];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-6">
      {/* Header */}
      <div className="space-y-1.5">
        <h1 className="text-3xl sm:text-[34px] font-bold text-slate-900 tracking-tight">
          {info.title}
        </h1>
        <p className="text-[15px] text-slate-500">{info.subtitle}</p>
      </div>

      {/* Blue Banner */}
      <div className="bg-[#185ADB] text-white rounded-2xl px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-white">{info.bannerTitle}</h2>
          <p className="text-sm sm:text-[15px] text-blue-100">
            {info.bannerDesc}
          </p>
        </div>

        <button
          type="button"
          onClick={onReturnToReading}
          className="px-5 py-3 rounded-xl bg-white text-[#185ADB] font-bold text-sm hover:bg-blue-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
        >
          Practice Reading test
        </button>
      </div>

      {/* Part Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {info.parts.map((part, idx) => (
          <div
            key={idx}
            className="bg-white border border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                {part.badge}
              </span>
              <h3 className="text-lg font-bold text-slate-900">{part.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {part.details}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
