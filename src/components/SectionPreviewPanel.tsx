import React from 'react';
import { BookOpen, Headphones, PenTool, Mic, ArrowRight, Lock } from 'lucide-react';
import { ExamSectionId } from '../types/exam';

interface SectionPreviewPanelProps {
  section: Exclude<ExamSectionId, 'reading'>;
  onReturnToReading: () => void;
}

const SECTION_DETAILS: Record<
  Exclude<ExamSectionId, 'reading'>,
  {
    title: string;
    duration: string;
    totalItems: string;
    maxScore: string;
    summary: string;
    parts: { label: string; focus: string; details: string }[];
  }
> = {
  listening: {
    title: 'Listening Section (Multilevel CDI)',
    duration: '35 – 40 Minutes',
    totalItems: '35 Questions (Parts 1–6)',
    maxScore: '75 Scaled Points (B1 / B2 / C1)',
    summary:
      'The Uzbekistan Multilevel Listening paper evaluates comprehension of short dialogues, monologues, radio interviews, and academic lectures delivered once or twice via headset.',
    parts: [
      {
        label: 'Part 1 (Questions 1–8)',
        focus: 'Short 3-option multiple choice dialogues',
        details: 'Identify key everyday facts, intentions, and agreements in brief exchanges.',
      },
      {
        label: 'Part 2 (Questions 9–14)',
        focus: 'Note & table completion (A2–B1)',
        details: 'Fill in missing words, dates, prices, and names from an informational announcement.',
      },
      {
        label: 'Part 3 (Questions 15–18)',
        focus: 'Speaker matching (B1–B2)',
        details: 'Match four speakers talking about a shared theme to statements A–F.',
      },
      {
        label: 'Part 4 (Questions 19–23)',
        focus: 'Map / diagram labelling',
        details: 'Follow spatial directions to label rooms, buildings, or park facilities on a plan.',
      },
      {
        label: 'Part 5 & Part 6 (Questions 24–35)',
        focus: 'Extended interview & C1 academic lecture completion',
        details: 'Answer complex multiple-choice questions and complete lecture notes with one word.',
      },
    ],
  },
  writing: {
    title: 'Writing Section (Multilevel CDI)',
    duration: '60 Minutes',
    totalItems: '2 Compulsory Tasks',
    maxScore: '75 Scaled Points (B1 / B2 / C1)',
    summary:
      'The Writing paper tests functional correspondence and structured argumentative essay composition with live word-count tracking.',
    parts: [
      {
        label: 'Task 1 · Informal & Formal Correspondence (20 mins)',
        focus: 'Minimum 150 words · B1–B2 level',
        details:
          'Respond to a situation prompt (e.g., complaining about a service, requesting course changes, or advising a friend) addressing three bulleted prompts.',
      },
      {
        label: 'Task 2 · Opinion / Problem-Solution Essay (40 mins)',
        focus: 'Minimum 250 words · B2–C1 level',
        details:
          'Write a well-structured academic essay evaluating both sides of a social, educational, or technological debate with clear paragraphing and cohesive devices.',
      },
    ],
  },
  speaking: {
    title: 'Speaking Section (Multilevel Oral Assessment)',
    duration: '12 – 15 Minutes',
    totalItems: '3 Parts (Recorded Response)',
    maxScore: '75 Scaled Points (B1 / B2 / C1)',
    summary:
      'The Speaking assessment measures fluency, lexical resource, grammatical range, and pronunciation across personal, monologic, and abstract topics.',
    parts: [
      {
        label: 'Part 1 · Personal Interview (3–4 mins)',
        focus: 'Everyday familiar topics (A2–B1)',
        details: 'Short spoken responses about hometown, studies, daily routines, and leisure interests.',
      },
      {
        label: 'Part 2 · Individual Long Turn / Cue Card (3–4 mins)',
        focus: '1 minute preparation · 2 minutes speaking (B1–B2)',
        details: 'Deliver a structured monologue on a prompt card covering all three guiding points.',
      },
      {
        label: 'Part 3 · Two-Way Abstract Discussion (4–5 mins)',
        focus: 'Analytical & societal questions (B2–C1)',
        details: 'Defend opinions, speculate on future trends, and evaluate policy questions linked to Part 2.',
      },
    ],
  },
};

export const SectionPreviewPanel: React.FC<SectionPreviewPanelProps> = ({
  section,
  onReturnToReading,
}) => {
  const info = SECTION_DETAILS[section];

  const renderIcon = () => {
    switch (section) {
      case 'listening':
        return <Headphones className="w-6 h-6 text-slate-700" />;
      case 'writing':
        return <PenTool className="w-6 h-6 text-slate-700" />;
      case 'speaking':
        return <Mic className="w-6 h-6 text-slate-700" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="bg-white border border-slate-200 rounded-xl p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-amber-700">
              <Lock className="w-3.5 h-3.5" />
              <span>Practice Module Scheduled for Upcoming Release</span>
              <span aria-hidden="true">·</span>
              <span>Reading Section Currently Active</span>
            </div>
            <div className="flex items-center gap-3">
              {renderIcon()}
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                {info.title}
              </h1>
            </div>
            <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
              {info.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={onReturnToReading}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Open Active Reading Practice</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Section specs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-b border-slate-200 font-mono-tabular">
          <div>
            <span className="text-xs text-slate-500 block">Official Duration</span>
            <span className="text-base font-bold text-slate-900 mt-1 block">
              {info.duration}
            </span>
          </div>
          <div>
            <span className="text-xs text-slate-500 block">Structure</span>
            <span className="text-base font-bold text-slate-900 mt-1 block">
              {info.totalItems}
            </span>
          </div>
          <div>
            <span className="text-xs text-slate-500 block">Scoring Scale</span>
            <span className="text-base font-bold text-slate-900 mt-1 block">
              {info.maxScore}
            </span>
          </div>
        </div>

        {/* Official Exam Blueprint */}
        <div className="pt-6">
          <h2 className="text-base font-bold text-slate-900 mb-4">
            Official Uzbekistan Multilevel Format Breakdown
          </h2>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
            {info.parts.map((part, idx) => (
              <div
                key={idx}
                className="p-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <div className="space-y-1">
                  <div className="text-sm font-bold text-slate-900">
                    {part.label}
                  </div>
                  <p className="text-sm text-slate-600">{part.details}</p>
                </div>
                <div className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 font-mono-tabular">
                  {part.focus}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
