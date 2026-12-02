import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDocFromServer,
  collection,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { TestEvaluationSummary } from '../types/exam';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

testConnection();

export async function signInWithGooglePopup() {
  return signInWithPopup(auth, googleProvider);
}

export async function signUpOrSignInWithEmail(
  fullName: string,
  email: string,
  password: string
) {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (cred.user && fullName.trim()) {
      await updateProfile(cred.user, { displayName: fullName.trim() });
    }
    return cred.user;
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code || '';
    if (code === 'auth/email-already-in-use') {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      if (cred.user && fullName.trim() && !cred.user.displayName) {
        await updateProfile(cred.user, { displayName: fullName.trim() });
      }
      return cred.user;
    }
    throw err;
  }
}

export async function signOutCurrentUser() {
  return signOut(auth);
}

export function sanitizeDocId(rawId: string): string {
  const cleaned = rawId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  return cleaned || `att-${Date.now()}`;
}

export async function saveUserAttemptToFirestore(
  userId: string,
  summary: TestEvaluationSummary
): Promise<void> {
  if (!auth.currentUser || auth.currentUser.uid !== userId) return;
  const attemptId = sanitizeDocId(summary.id);
  const path = `users/${userId}/attempts/${attemptId}`;

  const safeTitle = (summary.title || 'Practice Test').slice(0, 200);
  const safeMode =
    summary.mode === 'full_test' ? 'full_test' : 'part_random';
  const safeCorrect = Math.max(0, Math.min(35, Math.round(summary.correctCount)));
  const safeTotal = Math.max(1, Math.min(35, Math.round(summary.totalQuestions)));
  const safePct = Math.max(0, Math.min(100, Math.round(summary.percentage)));
  const safeScaled = Math.max(0, Math.min(75, Math.round(summary.scaledScore)));
  const safeCefr =
    summary.cefrLevel === 'C1' ||
    summary.cefrLevel === 'B2' ||
    summary.cefrLevel === 'B1' ||
    summary.cefrLevel === 'Below B1'
      ? summary.cefrLevel
      : 'Below B1';
  const safeElapsed = Math.max(
    0,
    Math.min(86400, Math.round(summary.elapsedSeconds))
  );
  const safeIso = (summary.completedAt || new Date().toISOString()).slice(
    0,
    40
  );

  try {
    await setDoc(doc(db, 'users', userId, 'attempts', attemptId), {
      userId,
      title: safeTitle,
      mode: safeMode,
      correctCount: safeCorrect,
      totalQuestions: safeTotal,
      percentage: safePct,
      scaledScore: safeScaled,
      cefrLevel: safeCefr,
      elapsedSeconds: safeElapsed,
      completedAtIso: safeIso,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteUserAttemptFromFirestore(
  userId: string,
  attemptIdRaw: string
): Promise<void> {
  if (!auth.currentUser || auth.currentUser.uid !== userId) return;
  const attemptId = sanitizeDocId(attemptIdRaw);
  const path = `users/${userId}/attempts/${attemptId}`;
  try {
    await deleteDoc(doc(db, 'users', userId, 'attempts', attemptId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function getUserAttemptsCollectionRef(userId: string) {
  return collection(db, 'users', userId, 'attempts');
}
