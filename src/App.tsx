/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { onSnapshot, query, where } from 'firebase/firestore';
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
import {
  auth,
  OperationType,
  handleFirestoreError,
  getUserAttemptsCollectionRef,
  saveUserAttemptToFirestore,
  deleteUserAttemptFromFirestore,
  signInWithGooglePopup,
  signOutCurrentUser,
} from './utils/firebase';
import { SidebarNav, NavTabId } from './components/SidebarNav';
import { HomeDashboard } from './components/HomeDashboard';
import { ReadingPracticeHub } from './components/ReadingPracticeHub';
import { SpeakingPracticeHub } from './components/SpeakingPracticeHub';
import { StudentResultsHub } from './components/StudentResultsHub';
import { UserProgressHub, AuthUserProfile } from './components/UserProgressHub';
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

  if (tabParam === 'account' || tabParam === 'progress') {
    return {
      tab: 'account',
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

  // Firebase Auth user state
  const [currentUser, setCurrentUser] = useState<AuthUserProfile | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Track last opened test ID per part so consecutive sessions don't repeat the same passage
  const [lastPartTestIds, setLastPartTestIds] = useState<
    Partial<Record<ReadingPartNumber, string>>
  >({});

  // Completed attempts persisted in localStorage (and synced with Firestore when signed in)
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

  // Listen to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        setCurrentUser({
          uid: fbUser.uid,
          displayName:
            fbUser.displayName ||
            (fbUser.email ? fbUser.email.split('@')[0] : 'Student'),
          email: fbUser.email || '',
          photoURL: fbUser.photoURL,
        });
      } else {
        setCurrentUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync user's personal practice test attempts from Firestore when signed in
  useEffect(() => {
    if (!currentUser || !auth.currentUser?.emailVerified) {
      return;
    }

    const attemptsCol = getUserAttemptsCollectionRef(currentUser.uid);
    const q = query(attemptsCol, where('userId', '==', currentUser.uid));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const remoteAttempts: TestEvaluationSummary[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          remoteAttempts.push({
            id: docSnap.id,
            mode: data.mode === 'full_test' ? 'full_test' : 'part_random',
            title: data.title || 'Practice Test',
            completedAt: data.completedAtIso || new Date().toISOString(),
            elapsedSeconds: Number(data.elapsedSeconds) || 0,
            correctCount: Number(data.correctCount) || 0,
            totalQuestions: Number(data.totalQuestions) || 35,
            percentage: Number(data.percentage) || 0,
            scaledScore: Number(data.scaledScore) || 0,
            cefrLevel: data.cefrLevel || 'Below B1',
            ieltsEquivalent: '',
            partBreakdowns: [],
            questionResults: [],
          });
        });

        if (remoteAttempts.length > 0) {
          setAttempts((prev) => {
            const byId = new Map<string, TestEvaluationSummary>();
            for (const item of prev) {
              byId.set(item.id, item);
            }
            for (const remote of remoteAttempts) {
              const existingLocal = byId.get(remote.id);
              // Keep rich local breakdown if available, otherwise use remote summary
              if (!existingLocal) {
                byId.set(remote.id, remote);
              }
            }
            return Array.from(byId.values()).sort(
              (a, b) =>
                new Date(b.completedAt).getTime() -
                new Date(a.completedAt).getTime()
            );
          });
        }
      },
      (error) => {
        try {
          handleFirestoreError(
            error,
            OperationType.LIST,
            `users/${currentUser.uid}/attempts`
          );
        } catch {
          // Error already logged with structured context
        }
      }
    );

    return () => unsubscribe();
  }, [currentUser]);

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

  const handleSignInWithGoogle = async () => {
    if (isSigningIn) return;
    setIsSigningIn(true);
    try {
      await signInWithGooglePopup();
    } catch {
      // Ignore user popup closure in preview iframe
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutCurrentUser();
    } catch {
      // Ignore sign-out errors
    }
  };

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
    if (currentUser && auth.currentUser?.emailVerified) {
      saveUserAttemptToFirestore(currentUser.uid, summary).catch(() => {
        // Error logged by handleFirestoreError
      });
    }
  };

  const handleClearHistory = () => {
    const previousAttempts = attempts;
    setAttempts([]);
    localStorage.removeItem(STORAGE_KEY);
    if (currentUser && auth.currentUser?.emailVerified) {
      for (const att of previousAttempts) {
        deleteUserAttemptFromFirestore(currentUser.uid, att.id).catch(() => {
          // Error logged by handleFirestoreError
        });
      }
    }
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
      <SidebarNav
        activeTab={activeTab}
        user={currentUser}
        isSigningIn={isSigningIn}
        onSelectTab={handleSelectTab}
        onSignInWithGoogle={handleSignInWithGoogle}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1">
          {activeTab === 'home' && (
            <HomeDashboard
              user={currentUser}
              isSigningIn={isSigningIn}
              attempts={attempts}
              fullMockExams={FULL_READING_MOCK_EXAMS}
              allReadingTests={READING_PART_TESTS}
              onSelectSection={handleSelectTab}
              onStartFullTest={handleStartFullTest}
              onStartSpecificPartTest={handleStartSpecificPartTest}
              onReviewAttempt={(att) => setReviewingAttempt(att)}
              onSignInWithGoogle={handleSignInWithGoogle}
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

          {/* Results Tab -> Exclusively Students' Results (25 Verified Certificates) */}
          {activeTab === 'history' && <StudentResultsHub />}

          {/* Account Tab -> Exclusively User's Personal Progress & My Practice Test History */}
          {activeTab === 'account' && (
            <UserProgressHub
              user={currentUser}
              isSigningIn={isSigningIn}
              attempts={attempts}
              fullMockExams={FULL_READING_MOCK_EXAMS}
              onSignInWithGoogle={handleSignInWithGoogle}
              onSignOut={handleSignOut}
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
