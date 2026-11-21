/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  ReadingPartNumber,
  ReadingPartTest,
  TestEvaluationSummary,
} from './types/exam';
import {
  FULL_READING_MOCK_EXAMS,
  FullReadingMockExam,
  READING_PART_TESTS,
} from './data/readingTests';
import { SPEAKING_MOCK_TESTS } from './data/speakingTests';
import { pickRandomPartTest } from './utils/scoring';
import { syncBrowserUrl } from './utils/shareLink';
import { SidebarNav, NavTabId } from './components/SidebarNav';
import { HomeDashboard } from './components/HomeDashboard';
import { ReadingPracticeHub } from './components/ReadingPracticeHub';
import { SpeakingPracticeHub } from './components/SpeakingPracticeHub';
import { StudentResultsHub } from './components/StudentResultsHub';
import { SectionPreviewPanel } from './components/SectionPreviewPanel';
import { CDITestEnvironment } from './components/CDITestEnvironment';
import { EvaluationModal } from './components/EvaluationModal';

const STORAGE_KEY = 'multilevel_cdi_attempts_v1';

interface ActiveReadingSession {
  mode: 'part_random' | 'full_test';
  parts: ReadingPartTest[];
  sessionTitle?: string;
  mockExamId?: string;
}

function parseRouteFromLocation(): {
  tab: NavTabId;
  session: ActiveReadingSession | null;
  speakingMockId: string | null;
} {
  const params = new URLSearchParams(window.location.search);
  const testId = params.get('test');
  const mockId = params.get('mock');
  const speakingId = params.get('speaking');
  const tabParam = params.get('tab');

  if (testId) {
    const matchedTest = READING_PART_TESTS.find((t) => t.id === testId);
    if (matchedTest) {
      return {
        tab: 'reading',
        session: {
          mode: 'part_random',
          parts: [matchedTest],
        },
        speakingMockId: null,
      };
    }
  }

  if (mockId) {
    const matchedMock =
      FULL_READING_MOCK_EXAMS.find((m) => m.id === mockId) ??
      FULL_READING_MOCK_EXAMS[0];
    if (matchedMock) {
      return {
        tab: 'reading',
        session: {
          mode: 'full_test',
          parts: matchedMock.parts,
          sessionTitle: `${matchedMock.title} (Parts 1–5)`,
          mockExamId: matchedMock.id,
        },
        speakingMockId: null,
      };
    }
  }

  if (speakingId) {
    const matchedSpeaking = SPEAKING_MOCK_TESTS.find(
      (s) => s.id === speakingId
    );
    if (matchedSpeaking) {
      return {
        tab: 'speaking',
        session: null,
        speakingMockId: matchedSpeaking.id,
      };
    }
  }

  if (
    tabParam === 'reading' ||
    tabParam === 'speaking' ||
    tabParam === 'listening' ||
    tabParam === 'writing'
  ) {
    return {
      tab: tabParam,
      session: null,
      speakingMockId: null,
    };
  }

  if (tabParam === 'results' || tabParam === 'history') {
    return {
      tab: 'history',
      session: null,
      speakingMockId: null,
    };
  }

  return {
    tab: 'home',
    session: null,
    speakingMockId: null,
  };
}

export default function App() {
  const initialRoute = parseRouteFromLocation();

  const [activeTab, setActiveTab] = useState<NavTabId>(initialRoute.tab);
  const [activeSession, setActiveSession] =
    useState<ActiveReadingSession | null>(initialRoute.session);
  const [activeSpeakingMockId, setActiveSpeakingMockId] = useState<
    string | null
  >(initialRoute.speakingMockId);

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

  // Listen for browser Back / Forward navigation (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseRouteFromLocation();
      setActiveTab(parsed.tab);
      setActiveSession(parsed.session);
      setActiveSpeakingMockId(parsed.speakingMockId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectTab = useCallback((nextTab: NavTabId) => {
    setActiveTab(nextTab);
    setActiveSession(null);
    setActiveSpeakingMockId(null);
    syncBrowserUrl({
      tab: nextTab === 'history' ? 'results' : nextTab,
    });
  }, []);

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
    syncBrowserUrl({ test: chosenTest.id });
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
    syncBrowserUrl({ test: test.id });
  };

  const handleStartFullTest = (exam?: FullReadingMockExam) => {
    const targetExam = exam ?? FULL_READING_MOCK_EXAMS[0];
    setActiveSession({
      mode: 'full_test',
      parts: targetExam.parts,
      sessionTitle: `${targetExam.title} (Parts 1–5)`,
      mockExamId: targetExam.id,
    });
    syncBrowserUrl({ mock: targetExam.id });
  };

  const handleExitReadingSession = () => {
    setActiveSession(null);
    syncBrowserUrl({
      tab: activeTab === 'history' ? 'results' : activeTab,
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
        mockExamId={activeSession.mockExamId}
        onExit={handleExitReadingSession}
        onCompleteEvaluation={handleCompleteEvaluation}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F7F9FC] text-slate-900">
      <SidebarNav activeTab={activeTab} onSelectTab={handleSelectTab} />

      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1">
          {activeTab === 'home' && (
            <HomeDashboard
              attempts={attempts}
              fullMockExams={FULL_READING_MOCK_EXAMS}
              allReadingTests={READING_PART_TESTS}
              onSelectSection={handleSelectTab}
              onStartFullTest={handleStartFullTest}
              onStartSpecificPartTest={handleStartSpecificPartTest}
              onReviewAttempt={(att) => setReviewingAttempt(att)}
            />
          )}

          {activeTab === 'reading' && (
            <ReadingPracticeHub
              allTests={READING_PART_TESTS}
              fullMockExams={FULL_READING_MOCK_EXAMS}
              attempts={attempts}
              onSelectSection={handleSelectTab}
              onStartPartByNumber={handleStartPartByNumber}
              onStartSpecificPartTest={handleStartSpecificPartTest}
              onStartFullTest={handleStartFullTest}
              onReviewAttempt={(att) => setReviewingAttempt(att)}
              onClearHistory={handleClearHistory}
            />
          )}

          {activeTab === 'speaking' && (
            <SpeakingPracticeHub
              initialMockId={activeSpeakingMockId}
              onChangeActiveMockId={setActiveSpeakingMockId}
            />
          )}

          {activeTab === 'history' && (
            <StudentResultsHub
              attempts={attempts}
              fullMockExams={FULL_READING_MOCK_EXAMS}
              onStartPartByNumber={handleStartPartByNumber}
              onStartFullTest={handleStartFullTest}
              onReviewAttempt={(att) => setReviewingAttempt(att)}
              onClearHistory={handleClearHistory}
            />
          )}

          {(activeTab === 'listening' || activeTab === 'writing') && (
            <SectionPreviewPanel
              section={activeTab}
              onReturnToReading={() => handleSelectTab('reading')}
            />
          )}
        </main>
      </div>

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
