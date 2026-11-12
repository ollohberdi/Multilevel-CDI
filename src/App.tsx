/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ExamSectionId,
  ReadingPartNumber,
  ReadingPartTest,
  TestEvaluationSummary,
} from './types/exam';
import {
  FULL_READING_MOCK_EXAMS,
  FullReadingMockExam,
  READING_PART_TESTS,
} from './data/readingTests';
import { pickRandomPartTest } from './utils/scoring';
import { TopNav } from './components/TopNav';
import { ReadingPracticeHub } from './components/ReadingPracticeHub';
import { SpeakingPracticeHub } from './components/SpeakingPracticeHub';
import { SectionPreviewPanel } from './components/SectionPreviewPanel';
import { CDITestEnvironment } from './components/CDITestEnvironment';
import { EvaluationModal } from './components/EvaluationModal';

const STORAGE_KEY = 'multilevel_cdi_attempts_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<ExamSectionId | 'history'>('reading');

  // Active CDI test session (null when on dashboard/hub)
  const [activeSession, setActiveSession] = useState<{
    mode: 'part_random' | 'full_test';
    parts: ReadingPartTest[];
    sessionTitle?: string;
  } | null>(null);

  // Track last opened test ID per part so consecutive sessions don't repeat the same passage
  const [lastPartTestIds, setLastPartTestIds] = useState<
    Partial<Record<ReadingPartNumber, string>>
  >({});

  // Completed attempts persisted in localStorage
  const [attempts, setAttempts] = useState<TestEvaluationSummary[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal for reviewing a historical attempt from the Hub
  const [reviewingAttempt, setReviewingAttempt] =
    useState<TestEvaluationSummary | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
    } catch {
      // Ignore storage quota errors
    }
  }, [attempts]);

  const handleStartPartByNumber = (partNumber: ReadingPartNumber) => {
    const chosenTest = pickRandomPartTest(
      READING_PART_TESTS,
      partNumber,
      lastPartTestIds[partNumber]
    );
    setLastPartTestIds((prev) => ({
      ...prev,
      [partNumber]: chosenTest.id,
    }));
    setActiveSession({
      mode: 'part_random',
      parts: [chosenTest],
    });
  };

  const handleStartSpecificPartTest = (test: ReadingPartTest) => {
    setLastPartTestIds((prev) => ({
      ...prev,
      [test.partNumber]: test.id,
    }));
    setActiveSession({
      mode: 'part_random',
      parts: [test],
    });
  };

  const handleStartFullTest = (exam?: FullReadingMockExam) => {
    const targetExam = exam ?? FULL_READING_MOCK_EXAMS[0];
    setActiveSession({
      mode: 'full_test',
      parts: targetExam.parts,
      sessionTitle: `${targetExam.title} (Parts 1–5)`,
    });
  };

  const handleCompleteEvaluation = (summary: TestEvaluationSummary) => {
    setAttempts((prev) => [summary, ...prev]);
  };

  const handleClearHistory = () => {
    setAttempts([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  // If a CDI test session is active, render the full-viewport CDI Exam Environment
  if (activeSession) {
    return (
      <CDITestEnvironment
        mode={activeSession.mode}
        parts={activeSession.parts}
        sessionTitle={activeSession.sessionTitle}
        onExit={() => setActiveSession(null)}
        onCompleteEvaluation={handleCompleteEvaluation}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onStartFullTest={() => handleStartFullTest(FULL_READING_MOCK_EXAMS[0])}
      />

      <main className="flex-1">
        {activeTab === 'reading' && (
          <ReadingPracticeHub
            allTests={READING_PART_TESTS}
            fullMockExams={FULL_READING_MOCK_EXAMS}
            attempts={attempts}
            onSelectSection={(sec) => setActiveTab(sec)}
            onStartPartByNumber={handleStartPartByNumber}
            onStartSpecificPartTest={handleStartSpecificPartTest}
            onStartFullTest={handleStartFullTest}
            onReviewAttempt={(att) => setReviewingAttempt(att)}
            onClearHistory={handleClearHistory}
          />
        )}

        {activeTab === 'speaking' && <SpeakingPracticeHub />}

        {activeTab === 'history' && (
          <ReadingPracticeHub
            allTests={READING_PART_TESTS}
            fullMockExams={FULL_READING_MOCK_EXAMS}
            attempts={attempts}
            onSelectSection={(sec) => setActiveTab(sec)}
            onStartPartByNumber={handleStartPartByNumber}
            onStartSpecificPartTest={handleStartSpecificPartTest}
            onStartFullTest={handleStartFullTest}
            onReviewAttempt={(att) => setReviewingAttempt(att)}
            onClearHistory={handleClearHistory}
            showHistoryOnly
          />
        )}

        {(activeTab === 'listening' || activeTab === 'writing') && (
          <SectionPreviewPanel
            section={activeTab}
            onReturnToReading={() => setActiveTab('reading')}
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-5 px-6 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div>
          MultilevelCDI · Uzbekistan National CEFR Language Exam Preparation Platform
        </div>
        <div>
          Reading Parts 1–5 (35 Qs) & Speaking Parts 1.1, 1.2, 2 & 3 (Combined Audio)
        </div>
      </footer>

      {reviewingAttempt && (
        <EvaluationModal
          evaluation={reviewingAttempt}
          onClose={() => setReviewingAttempt(null)}
          onBackToHub={() => setReviewingAttempt(null)}
        />
      )}
    </div>
  );
}
