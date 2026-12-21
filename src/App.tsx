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
import { FULL_LISTENING_MOCK_EXAMS } from './data/listeningTests';
import {
  LISTENING_PART_1_EXERCISES,
  Part1DraftMap,
  countExerciseDraftAnswers,
  loadPart1Drafts,
  savePart1Drafts,
} from './data/listeningPart1Exercises';
import {
  ListeningMockExam,
  ListeningPartNumber,
  StandaloneListeningPart1Exercise,
} from './types/listening';
import { SPEAKING_MOCK_TESTS } from './data/speakingTests';
import { pickRandomPartTest } from './utils/scoring';
import { syncBrowserUrl } from './utils/shareLink';
import {
  ThemeMode,
  applyThemeToDocument,
  getStoredTheme,
  getSystemPrefersDark,
  resolveInitialTheme,
  saveThemePreference,
  toggleTheme,
} from './utils/theme';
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
import { ListeningPracticeHub } from './components/ListeningPracticeHub';
import { ListeningPart1Browser } from './components/ListeningPart1Browser';
import { ListeningPart1Player } from './components/ListeningPart1Player';
import { ListeningTestEnvironment } from './components/ListeningTestEnvironment';
import { SpeakingPracticeHub } from './components/SpeakingPracticeHub';
import { StudentResultsHub } from './components/StudentResultsHub';
import { UserProgressHub, AuthUserProfile } from './components/UserProgressHub';
import { AuthModal } from './components/AuthModal';
import { SectionPreviewPanel } from './components/SectionPreviewPanel';
import { CDITestEnvironment } from './components/CDITestEnvironment';
import { EvaluationModal } from './components/EvaluationModal';

const STORAGE_KEY = 'multilevel_cdi_attempts_v1';
const USER_PROFILE_STORAGE_KEY = 'multilevel_cdi_user_profile_v1';

interface ActiveReadingSession {
  mode: 'part_random' | 'full_test';
  parts: ReadingPartTest[];
  sessionTitle?: string;
  mockExamId?: string;
}

interface ActiveListeningSession {
  exam: ListeningMockExam;
  focusPartNumber?: ListeningPartNumber;
}

function parseRouteFromLocation(): {
  tab: NavTabId;
  session: ActiveReadingSession | null;
  listeningSession: ActiveListeningSession | null;
  listeningPart1Open: boolean;
  listeningPart1ExerciseId: string | null;
  speakingMockId: string | null;
} {
  const params = new URLSearchParams(window.location.search);
  const testId = params.get('test');
  const mockId = params.get('mock');
  const listeningId = params.get('listening');
  const speakingId = params.get('speaking');
  const tabParam = params.get('tab');
  const partParam = params.get('part');
  const exerciseParam = params.get('exercise');

  if (testId) {
    const matchedTest = READING_PART_TESTS.find((t) => t.id === testId);
    if (matchedTest) {
      return {
        tab: 'reading',
        session: {
          mode: 'part_random',
          parts: [matchedTest],
        },
        listeningSession: null,
        listeningPart1Open: false,
        listeningPart1ExerciseId: null,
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
        listeningSession: null,
        listeningPart1Open: false,
        listeningPart1ExerciseId: null,
        speakingMockId: null,
      };
    }
  }

  if (listeningId) {
    const matchedListening =
      FULL_LISTENING_MOCK_EXAMS.find((l) => l.id === listeningId) ??
      FULL_LISTENING_MOCK_EXAMS[0];
    if (matchedListening) {
      return {
        tab: 'listening',
        session: null,
        listeningSession: {
          exam: matchedListening,
        },
        listeningPart1Open: false,
        listeningPart1ExerciseId: null,
        speakingMockId: null,
      };
    }
  }

  if (exerciseParam) {
    const matchedExercise = LISTENING_PART_1_EXERCISES.find(
      (ex) => ex.id === exerciseParam
    );
    if (matchedExercise) {
      return {
        tab: 'listening',
        session: null,
        listeningSession: null,
        listeningPart1Open: true,
        listeningPart1ExerciseId: matchedExercise.id,
        speakingMockId: null,
      };
    }
  }

  if (tabParam === 'listening' && partParam === '1') {
    return {
      tab: 'listening',
      session: null,
      listeningSession: null,
      listeningPart1Open: true,
      listeningPart1ExerciseId: null,
      speakingMockId: null,
    };
  }

  if (speakingId) {
    const matchedSpeaking = SPEAKING_MOCK_TESTS.find(
      (s) => s.id === speakingId
    );
    if (matchedSpeaking) {
      return {
        tab: 'speaking',
        session: null,
        listeningSession: null,
        listeningPart1Open: false,
        listeningPart1ExerciseId: null,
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
      listeningSession: null,
      listeningPart1Open: false,
      listeningPart1ExerciseId: null,
      speakingMockId: null,
    };
  }

  if (tabParam === 'results' || tabParam === 'history') {
    return {
      tab: 'history',
      session: null,
      listeningSession: null,
      listeningPart1Open: false,
      listeningPart1ExerciseId: null,
      speakingMockId: null,
    };
  }

  if (tabParam === 'account' || tabParam === 'progress') {
    return {
      tab: 'account',
      session: null,
      listeningSession: null,
      listeningPart1Open: false,
      listeningPart1ExerciseId: null,
      speakingMockId: null,
    };
  }

  return {
    tab: 'home',
    session: null,
    listeningSession: null,
    listeningPart1Open: false,
    listeningPart1ExerciseId: null,
    speakingMockId: null,
  };
}

export default function App() {
  const initialRoute = parseRouteFromLocation();

  const [activeTab, setActiveTab] = useState<NavTabId>(initialRoute.tab);
  const [activeSession, setActiveSession] =
    useState<ActiveReadingSession | null>(initialRoute.session);
  const [activeListeningSession, setActiveListeningSession] =
    useState<ActiveListeningSession | null>(initialRoute.listeningSession);
  const [isListeningPart1Open, setIsListeningPart1Open] = useState<boolean>(
    initialRoute.listeningPart1Open
  );
  const [activeListeningPart1ExerciseId, setActiveListeningPart1ExerciseId] =
    useState<string | null>(initialRoute.listeningPart1ExerciseId);
  const [part1Drafts, setPart1Drafts] = useState<Part1DraftMap>(() =>
    loadPart1Drafts()
  );
  const [activeSpeakingMockId, setActiveSpeakingMockId] = useState<
    string | null
  >(initialRoute.speakingMockId);

  useEffect(() => {
    savePart1Drafts(part1Drafts);
  }, [part1Drafts]);

  // Global high-contrast dark mode state (synced with pre-paint script & localStorage)
  const [theme, setTheme] = useState<ThemeMode>(() =>
    resolveInitialTheme({
      storedTheme: getStoredTheme(),
      prefersDark: getSystemPrefersDark(),
    })
  );

  useEffect(() => {
    applyThemeToDocument(theme, false);
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = toggleTheme(prev);
      saveThemePreference(next);
      applyThemeToDocument(next, true);
      return next;
    });
  }, []);

  // User profile state (persisted in localStorage + synced with Firebase Auth)
  const [currentUser, setCurrentUser] = useState<AuthUserProfile | null>(() => {
    try {
      const savedUser = localStorage.getItem(USER_PROFILE_STORAGE_KEY);
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalNotice, setAuthModalNotice] = useState<string | null>(null);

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

  const persistUserProfile = useCallback((profile: AuthUserProfile | null) => {
    setCurrentUser(profile);
    try {
      if (profile) {
        localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(profile));
      } else {
        localStorage.removeItem(USER_PROFILE_STORAGE_KEY);
      }
    } catch {
      // Ignore localStorage restrictions
    }
  }, []);

  // Listen to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        persistUserProfile({
          uid: fbUser.uid,
          displayName:
            fbUser.displayName ||
            (fbUser.email ? fbUser.email.split('@')[0] : 'Student'),
          email: fbUser.email || '',
          photoURL: fbUser.photoURL,
        });
      }
    });
    return () => unsubscribe();
  }, [persistUserProfile]);

  // Sync user's personal practice test attempts from Firestore when signed in with verified Firebase account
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
      setActiveListeningSession(parsed.listeningSession);
      setIsListeningPart1Open(parsed.listeningPart1Open);
      setActiveListeningPart1ExerciseId(parsed.listeningPart1ExerciseId);
      setActiveSpeakingMockId(parsed.speakingMockId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectTab = useCallback((nextTab: NavTabId) => {
    setActiveTab(nextTab);
    setActiveSession(null);
    setActiveListeningSession(null);
    setIsListeningPart1Open(false);
    setActiveListeningPart1ExerciseId(null);
    setActiveSpeakingMockId(null);
    syncBrowserUrl({
      tab: nextTab === 'history' ? 'results' : nextTab,
    });
  }, []);

  const handleOpenAuthModal = useCallback(() => {
    setAuthModalNotice(null);
    setIsAuthModalOpen(true);
  }, []);

  const handleSignInWithGoogle = async () => {
    if (isSigningIn) return;
    setIsSigningIn(true);
    try {
      const result = await signInWithGooglePopup();
      if (result.user) {
        persistUserProfile({
          uid: result.user.uid,
          displayName:
            result.user.displayName ||
            (result.user.email ? result.user.email.split('@')[0] : 'Student'),
          email: result.user.email || '',
          photoURL: result.user.photoURL,
        });
      }
      setIsAuthModalOpen(false);
      setAuthModalNotice(null);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/unauthorized-domain') {
        setAuthModalNotice(
          `Google popup requires "${window.location.hostname}" to be added in Firebase Console → Authentication → Settings → Authorized domains. You can sign up below with your name and email right away!`
        );
      } else if (code === 'auth/popup-blocked') {
        setAuthModalNotice(
          'Your browser blocked the Google sign-in popup. You can sign in below with your name and email right away!'
        );
      } else {
        setAuthModalNotice(
          'Enter your name and email below to sign in or create your account directly on the website.'
        );
      }
      setIsAuthModalOpen(true);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleDirectWebsiteSignUp = async (fullName: string, email: string) => {
    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const localUid = `web-${cleanEmail.replace(/[^a-z0-9]/g, '-')}`;

    persistUserProfile({
      uid: localUid,
      displayName: cleanName,
      email: cleanEmail,
      photoURL: null,
    });
  };

  const handleSignOut = async () => {
    persistUserProfile(null);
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

  const handleStartListeningExam = (
    exam: ListeningMockExam,
    focusPartNumber?: ListeningPartNumber
  ) => {
    setActiveListeningSession({ exam, focusPartNumber });
    if (!focusPartNumber) {
      syncBrowserUrl({ listening: exam.id });
    }
  };

  const handleExitListeningSession = () => {
    setActiveListeningSession(null);
    syncBrowserUrl({ tab: 'listening' });
  };

  const handleOpenListeningPart1List = () => {
    setIsListeningPart1Open(true);
    setActiveListeningPart1ExerciseId(null);
    syncBrowserUrl({ tab: 'listening', listeningPart: 1 });
  };

  const handleCloseListeningPart1List = () => {
    setIsListeningPart1Open(false);
    setActiveListeningPart1ExerciseId(null);
    syncBrowserUrl({ tab: 'listening' });
  };

  const handleOpenListeningPart1Exercise = (
    exercise: StandaloneListeningPart1Exercise
  ) => {
    setIsListeningPart1Open(true);
    setActiveListeningPart1ExerciseId(exercise.id);
    syncBrowserUrl({
      tab: 'listening',
      listeningPart: 1,
      listeningExercise: exercise.id,
    });
  };

  const handleBackToListeningPart1List = () => {
    setIsListeningPart1Open(true);
    setActiveListeningPart1ExerciseId(null);
    syncBrowserUrl({ tab: 'listening', listeningPart: 1 });
  };

  const handleSelectPart1Answer = (
    exerciseId: string,
    questionId: number,
    choice: 'A' | 'B' | 'C'
  ) => {
    setPart1Drafts((prev) => ({
      ...prev,
      [exerciseId]: {
        ...(prev[exerciseId] ?? {}),
        [questionId]: choice,
      },
    }));
  };

  const handleClearPart1Answers = (exerciseId: string) => {
    setPart1Drafts((prev) => {
      if (!(exerciseId in prev)) return prev;
      const next = { ...prev };
      delete next[exerciseId];
      return next;
    });
  };

  const activeListeningPart1Exercise = activeListeningPart1ExerciseId
    ? LISTENING_PART_1_EXERCISES.find(
        (ex) => ex.id === activeListeningPart1ExerciseId
      ) ?? null
    : null;

  const handleNavigatePart1Exercise = (direction: 'prev' | 'next') => {
    if (!activeListeningPart1Exercise) return;
    const currentIndex = LISTENING_PART_1_EXERCISES.findIndex(
      (ex) => ex.id === activeListeningPart1Exercise.id
    );
    const targetIndex =
      direction === 'prev' ? currentIndex - 1 : currentIndex + 1;
    const targetExercise = LISTENING_PART_1_EXERCISES[targetIndex];
    if (targetExercise) {
      handleOpenListeningPart1Exercise(targetExercise);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const part1StartedCount = LISTENING_PART_1_EXERCISES.filter(
    (ex) => countExerciseDraftAnswers(part1Drafts, ex.id) > 0
  ).length;

  // If a CDI Reading test session is active, render the full-viewport CDI Exam Environment
  if (activeSession) {
    return (
      <CDITestEnvironment
        mode={activeSession.mode}
        parts={activeSession.parts}
        sessionTitle={activeSession.sessionTitle}
        mockExamId={activeSession.mockExamId}
        appTheme={theme}
        onToggleAppTheme={handleToggleTheme}
        onExit={handleExitReadingSession}
        onCompleteEvaluation={handleCompleteEvaluation}
      />
    );
  }

  // If a standalone Listening Part 1 exercise is active, render the dedicated Exercise Player
  if (activeListeningPart1Exercise) {
    return (
      <ListeningPart1Player
        exercise={activeListeningPart1Exercise}
        totalExercises={LISTENING_PART_1_EXERCISES.length}
        selectedAnswers={part1Drafts[activeListeningPart1Exercise.id] ?? {}}
        appTheme={theme}
        onToggleAppTheme={handleToggleTheme}
        onSelectAnswer={(questionId, choice) =>
          handleSelectPart1Answer(
            activeListeningPart1Exercise.id,
            questionId,
            choice
          )
        }
        onClearAnswers={() =>
          handleClearPart1Answers(activeListeningPart1Exercise.id)
        }
        onNavigateExercise={handleNavigatePart1Exercise}
        onBackToList={handleBackToListeningPart1List}
      />
    );
  }

  // If a Listening test session is active, render the interactive Listening Exam Environment
  if (activeListeningSession) {
    return (
      <ListeningTestEnvironment
        exam={activeListeningSession.exam}
        focusPartNumber={activeListeningSession.focusPartNumber}
        appTheme={theme}
        onToggleAppTheme={handleToggleTheme}
        onExit={handleExitListeningSession}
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
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onSelectTab={handleSelectTab}
        onSignInWithGoogle={handleOpenAuthModal}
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
              onOpenAuthModal={handleOpenAuthModal}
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
              appTheme={theme}
              onToggleAppTheme={handleToggleTheme}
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
              onOpenAuthModal={handleOpenAuthModal}
              onSignOut={handleSignOut}
              onStartPartByNumber={handleStartPartByNumber}
              onStartFullTest={handleStartFullTest}
              onReviewAttempt={(att) => setReviewingAttempt(att)}
              onClearHistory={handleClearHistory}
            />
          )}

          {activeTab === 'listening' &&
            (isListeningPart1Open ? (
              <ListeningPart1Browser
                exercises={LISTENING_PART_1_EXERCISES}
                drafts={part1Drafts}
                onSelectExercise={handleOpenListeningPart1Exercise}
                onBack={handleCloseListeningPart1List}
              />
            ) : (
              <ListeningPracticeHub
                exams={FULL_LISTENING_MOCK_EXAMS}
                attempts={attempts}
                part1ExerciseCount={LISTENING_PART_1_EXERCISES.length}
                part1StartedCount={part1StartedCount}
                onOpenPart1List={handleOpenListeningPart1List}
                onStartListeningExam={handleStartListeningExam}
                onReviewAttempt={(att) => setReviewingAttempt(att)}
              />
            ))}

          {activeTab === 'writing' && (
            <SectionPreviewPanel
              section={activeTab}
              onReturnToReading={() => handleSelectTab('reading')}
            />
          )}
        </main>
      </div>

      <AuthModal
        isOpen={isAuthModalOpen}
        isSigningIn={isSigningIn}
        authNotice={authModalNotice}
        onClose={() => setIsAuthModalOpen(false)}
        onGoogleSignIn={handleSignInWithGoogle}
        onDirectSignUp={handleDirectWebsiteSignUp}
      />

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
