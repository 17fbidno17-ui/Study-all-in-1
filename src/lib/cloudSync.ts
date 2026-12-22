import { Capacitor } from '@capacitor/core';
import {
  FirebaseAuthentication,
  type SignInWithGoogleOptions,
} from '@capacitor-firebase/authentication';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithCredential,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getDocFromServer,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { ALL_QUIZ_MODULES } from '../data/quizzes';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  validateFirestoreConnection,
} from './firebase';

const APP_ID = 'com.studyportal.english2ndpaper';
const NATIVE_GOOGLE_SERVER_CLIENT_ID =
  '575752678296-lud1sq3jjgp5t843o8lbf98af10c6omn.apps.googleusercontent.com';
const CLOUD_META_STORAGE_KEY = 'shaonzx_cloud_sync_meta_v1';
const MODEL_TEST_STORAGE_KEY = 'shaonzx_model_tests_v1';
const P2A_KEYS = [
  'study_all_in_1_p2a_hard',
  'study_all_in_1_p2a_done',
];

const SYNC_DEBOUNCE_MS = 1200;

export interface CloudSyncState {
  authReady: boolean;
  user: User | null;
  busy: boolean;
  syncing: boolean;
  lastSyncedAt: number | null;
  lastRestoredAt: number | null;
  restoredKeyCount: number;
  error: string | null;
}

interface CloudProgressDocument {
  data?: Record<string, string>;
  clientUpdatedAt?: number;
  appId?: string;
  email?: string | null;
  keyCount?: number;
}

interface CloudMetaLocal {
  uid: string;
  lastSyncedAt: number;
  lastHash: string;
}

const syncState: CloudSyncState = {
  authReady: false,
  user: null,
  busy: false,
  syncing: false,
  lastSyncedAt: null,
  lastRestoredAt: null,
  restoredKeyCount: 0,
  error: null,
};

const stateListeners = new Set<(state: CloudSyncState) => void>();
const restoreListeners = new Set<() => void>();

let initialized = false;
let isRestoringFromCloud = false;
let explicitSignInInProgress = false;
let debounceTimer: number | null = null;
let lastSyncedHash = '';
let inFlightSync: Promise<boolean> | null = null;

function emitState() {
  const snapshot: CloudSyncState = { ...syncState };
  stateListeners.forEach((listener) => {
    try {
      listener(snapshot);
    } catch {
      // ignore listener errors
    }
  });
}

function emitRestored() {
  restoreListeners.forEach((listener) => {
    try {
      listener();
    } catch {
      // ignore listener errors
    }
  });
}

function isExcludedStorageKey(key: string): boolean {
  return (
    !key ||
    key.startsWith('firebase:') ||
    key === CLOUD_META_STORAGE_KEY
  );
}

export function collectLocalProgressSnapshot(): {
  data: Record<string, string>;
  hash: string;
} {
  if (typeof window === 'undefined') {
    return { data: {}, hash: '{}' };
  }
  const entries: [string, string][] = [];
  try {
    const ls = window.localStorage;
    for (let i = 0; i < ls.length; i += 1) {
      const key = ls.key(i);
      if (!key || isExcludedStorageKey(key)) continue;
      const val = ls.getItem(key);
      if (val !== null) {
        entries.push([key, val]);
      }
    }
  } catch {
    // ignore storage read errors
  }

  entries.sort((a, b) => a[0].localeCompare(b[0]));
  const data: Record<string, string> = {};
  for (const [k, v] of entries) {
    data[k] = v;
  }
  return {
    data,
    hash: JSON.stringify(entries),
  };
}

function hasSubstantiveStudyProgress(data: Record<string, string>): boolean {
  for (const mod of ALL_QUIZ_MODULES) {
    const raw = data[mod.storageKey];
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw) as {
        ans?: Record<string, unknown>;
        hard?: Record<string, unknown>;
        bookmarks?: unknown[];
      };
      if (parsed.ans && Object.keys(parsed.ans).length > 0) return true;
      if (parsed.hard && Object.keys(parsed.hard).length > 0) return true;
      if (Array.isArray(parsed.bookmarks) && parsed.bookmarks.length > 0) return true;
    } catch {
      // ignore malformed
    }
  }

  const modelRaw = data[MODEL_TEST_STORAGE_KEY];
  if (modelRaw) {
    try {
      const parsed = JSON.parse(modelRaw) as {
        tests?: Record<string, { answers?: Record<string, unknown>; submitted?: boolean }>;
      };
      if (parsed.tests) {
        for (const t of Object.values(parsed.tests)) {
          if (t?.submitted || (t?.answers && Object.keys(t.answers).length > 0)) {
            return true;
          }
        }
      }
    } catch {
      // ignore
    }
  }

  for (const key of P2A_KEYS) {
    const raw = data[key];
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      if (parsed && Object.keys(parsed).length > 0) return true;
    } catch {
      // ignore
    }
  }

  return false;
}

function readCloudMeta(): CloudMetaLocal | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CLOUD_META_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CloudMetaLocal;
  } catch {
    return null;
  }
}

function writeCloudMeta(meta: CloudMetaLocal) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CLOUD_META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // ignore
  }
}

function applySnapshotToLocalStorage(
  cloudData: Record<string, string>,
  replaceExistingKeys: boolean
): number {
  if (typeof window === 'undefined') return 0;
  let restoredCount = 0;
  isRestoringFromCloud = true;
  try {
    const ls = window.localStorage;
    if (replaceExistingKeys) {
      const keysToClear: string[] = [];
      for (let i = 0; i < ls.length; i += 1) {
        const k = ls.key(i);
        if (k && !isExcludedStorageKey(k)) {
          keysToClear.push(k);
        }
      }
      for (const k of keysToClear) {
        ls.removeItem(k);
      }
    }

    for (const [k, v] of Object.entries(cloudData)) {
      if (isExcludedStorageKey(k) || typeof v !== 'string') continue;
      ls.setItem(k, v);
      restoredCount += 1;
    }
  } finally {
    isRestoringFromCloud = false;
  }
  return restoredCount;
}

function progressDocRef(uid: string) {
  return doc(db, 'users', uid, 'progress', 'data');
}

function progressDocPath(uid: string): string {
  return `users/${uid}/progress/data`;
}

function isNetworkOrOfflineError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  return (
    msg.includes('offline') ||
    msg.includes('network') ||
    msg.includes('unavailable') ||
    msg.includes('failed to get document') ||
    msg.includes('timeout')
  );
}

function isPermissionDeniedError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  return msg.includes('permission') || msg.includes('insufficient');
}

function formatExactErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    const code =
      'code' in error && (error as { code?: unknown }).code
        ? String((error as { code?: unknown }).code).trim()
        : '';
    const msg = error.message?.trim() || String(error);
    if (code && !msg.includes(code)) {
      return `[${code}] ${msg}`;
    }
    return msg;
  }
  if (typeof error === 'object' && error !== null) {
    const obj = error as { code?: unknown; message?: unknown; errorMessage?: unknown };
    const code = obj.code ? `[${String(obj.code)}] ` : '';
    const msg =
      (typeof obj.message === 'string' && obj.message.trim()) ||
      (typeof obj.errorMessage === 'string' && obj.errorMessage.trim()) ||
      JSON.stringify(error);
    return `${code}${msg}`.trim();
  }
  return String(error || 'Sign-in failed. Please try again.');
}

export async function syncLocalProgressToCloud(force = false): Promise<boolean> {
  const user = auth.currentUser;
  if (!user || isRestoringFromCloud) return false;

  if (inFlightSync) {
    return inFlightSync;
  }

  const { data, hash } = collectLocalProgressSnapshot();
  if (!force && hash === lastSyncedHash) {
    return true;
  }

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return false;
  }

  const runSync = async (): Promise<boolean> => {
    syncState.syncing = true;
    emitState();

    const docPath = progressDocPath(user.uid);
    const now = Date.now();
    try {
      await setDoc(progressDocRef(user.uid), {
        data,
        updatedAt: serverTimestamp(),
        clientUpdatedAt: now,
        appId: APP_ID,
        email: user.email ?? null,
        keyCount: Object.keys(data).length,
      });

      lastSyncedHash = hash;
      syncState.lastSyncedAt = now;
      syncState.error = null;
      writeCloudMeta({
        uid: user.uid,
        lastSyncedAt: now,
        lastHash: hash,
      });
      emitState();
      return true;
    } catch (error) {
      if (isPermissionDeniedError(error)) {
        syncState.error =
          'Cloud sync permission denied. Please verify Firestore rules for users/{uid}/progress/data.';
        emitState();
        try {
          handleFirestoreError(error, OperationType.WRITE, docPath);
        } catch {
          return false;
        }
      }
      if (!isNetworkOrOfflineError(error)) {
        syncState.error =
          error instanceof Error ? error.message : 'Unable to sync progress right now.';
        emitState();
      }
      return false;
    } finally {
      syncState.syncing = false;
      emitState();
      inFlightSync = null;
    }
  };

  inFlightSync = runSync();
  return inFlightSync;
}

export function scheduleCloudSync(delayMs = SYNC_DEBOUNCE_MS): void {
  if (typeof window === 'undefined' || isRestoringFromCloud) return;
  if (!auth.currentUser) return;

  const { hash } = collectLocalProgressSnapshot();
  if (hash === lastSyncedHash) return;

  if (debounceTimer !== null) {
    window.clearTimeout(debounceTimer);
  }
  debounceTimer = window.setTimeout(() => {
    debounceTimer = null;
    void syncLocalProgressToCloud(false);
  }, delayMs);
}

export async function restoreProgressFromCloud(
  user: User,
  options: { isExplicitSignIn?: boolean } = {}
): Promise<boolean> {
  const docPath = progressDocPath(user.uid);
  syncState.syncing = true;
  emitState();

  try {
    let snap;
    try {
      snap = await getDocFromServer(progressDocRef(user.uid));
    } catch (serverErr) {
      if (isPermissionDeniedError(serverErr)) {
        throw serverErr;
      }
      snap = await getDoc(progressDocRef(user.uid));
    }

    if (!snap.exists()) {
      // No cloud backup yet for this user — upload current local progress if any
      lastSyncedHash = '';
      syncState.syncing = false;
      emitState();
      await syncLocalProgressToCloud(true);
      return false;
    }

    const payload = snap.data() as CloudProgressDocument | undefined;
    const cloudData = payload?.data;
    if (!cloudData || typeof cloudData !== 'object' || Object.keys(cloudData).length === 0) {
      syncState.syncing = false;
      emitState();
      return false;
    }

    const localSnapshot = collectLocalProgressSnapshot();
    const localHasProgress = hasSubstantiveStudyProgress(localSnapshot.data);
    const localMeta = readCloudMeta();
    const sameSignedInUser = localMeta?.uid === user.uid;

    // On a fresh reinstall / new device (no substantive local study data) OR when explicitly signing back in
    // on a device that doesn't already have local-only progress for a different session, restore cloud data.
    const shouldRestore =
      !localHasProgress ||
      options.isExplicitSignIn ||
      !sameSignedInUser ||
      (typeof payload.clientUpdatedAt === 'number' &&
        (!localMeta || payload.clientUpdatedAt > localMeta.lastSyncedAt));

    if (!shouldRestore) {
      // Local session is newer; keep local and sync up if different
      syncState.syncing = false;
      emitState();
      await syncLocalProgressToCloud(false);
      return false;
    }

    const restoredCount = applySnapshotToLocalStorage(
      cloudData,
      !localHasProgress
    );
    const updatedSnapshot = collectLocalProgressSnapshot();
    const now = Date.now();
    lastSyncedHash = updatedSnapshot.hash;
    syncState.lastRestoredAt = now;
    syncState.lastSyncedAt = payload.clientUpdatedAt ?? now;
    syncState.restoredKeyCount = restoredCount;
    syncState.error = null;
    writeCloudMeta({
      uid: user.uid,
      lastSyncedAt: syncState.lastSyncedAt,
      lastHash: updatedSnapshot.hash,
    });

    emitRestored();
    emitState();
    return restoredCount > 0;
  } catch (error) {
    if (isPermissionDeniedError(error)) {
      syncState.error =
        'Unable to read cloud backup due to Firestore permissions.';
      emitState();
      try {
        handleFirestoreError(error, OperationType.GET, docPath);
      } catch {
        return false;
      }
    }
    if (!isNetworkOrOfflineError(error)) {
      syncState.error =
        error instanceof Error ? error.message : 'Unable to restore cloud backup.';
      emitState();
    }
    return false;
  } finally {
    syncState.syncing = false;
    emitState();
  }
}

const SIGN_IN_TIMEOUT_MS = 15_000;

export async function signInWithGoogleDeveloperOnly(): Promise<void> {
  if (explicitSignInInProgress) return;
  explicitSignInInProgress = true;
  syncState.busy = true;
  syncState.error = null;
  emitState();

  let timeoutId: number | null = null;

  try {
    const runSignInFlow = async (): Promise<void> => {
      let signedInUser: User | null = null;

      if (Capacitor.isNativePlatform()) {
        const nativeOptions: SignInWithGoogleOptions & { serverClientId?: string } = {
          useCredentialManager: false,
          serverClientId: NATIVE_GOOGLE_SERVER_CLIENT_ID,
        };
        const result = await FirebaseAuthentication.signInWithGoogle(nativeOptions);
        const idToken = result.credential?.idToken;
        if (!idToken) {
          throw new Error(
            'Native Google Sign-In completed without an idToken (result.credential?.idToken missing).'
          );
        }
        const credential = GoogleAuthProvider.credential(idToken);
        const userCred = await signInWithCredential(auth, credential);
        signedInUser = userCred.user;
      } else {
        const userCred = await signInWithPopup(auth, googleProvider);
        signedInUser = userCred.user;
      }

      if (signedInUser) {
        syncState.user = signedInUser;
        emitState();
        await restoreProgressFromCloud(signedInUser, { isExplicitSignIn: true });
      }
    };

    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = window.setTimeout(() => {
        reject(new Error('Google Sign-In timed out after 15 seconds. Please try again.'));
      }, SIGN_IN_TIMEOUT_MS);
    });

    await Promise.race([runSignInFlow(), timeoutPromise]);
  } catch (error) {
    syncState.error = formatExactErrorMessage(error);
    emitState();
  } finally {
    if (timeoutId !== null && typeof window !== 'undefined') {
      window.clearTimeout(timeoutId);
      timeoutId = null;
    }
    explicitSignInInProgress = false;
    syncState.busy = false;
    emitState();
  }
}

export async function signOutDeveloperOnly(): Promise<void> {
  syncState.busy = true;
  syncState.error = null;
  emitState();

  try {
    if (debounceTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    if (auth.currentUser) {
      await syncLocalProgressToCloud(false);
    }
    if (Capacitor.isNativePlatform()) {
      await FirebaseAuthentication.signOut().catch(() => undefined);
    }
    await signOut(auth);
    lastSyncedHash = '';
    syncState.user = null;
    syncState.lastRestoredAt = null;
    syncState.restoredKeyCount = 0;
  } catch (error) {
    syncState.error = formatExactErrorMessage(error);
  } finally {
    syncState.busy = false;
    emitState();
  }
}

function installStorageMutationHook() {
  if (typeof window === 'undefined') return;
  const proto = window.Storage?.prototype as
    | (Storage & { __shaonzxHooked?: boolean })
    | undefined;
  if (!proto || proto.__shaonzxHooked) return;

  const originalSetItem = proto.setItem;
  const originalRemoveItem = proto.removeItem;
  const originalClear = proto.clear;

  proto.setItem = function patchedSetItem(key: string, value: string) {
    originalSetItem.call(this, key, value);
    if (
      this === window.localStorage &&
      !isRestoringFromCloud &&
      !isExcludedStorageKey(key)
    ) {
      scheduleCloudSync();
    }
  };

  proto.removeItem = function patchedRemoveItem(key: string) {
    originalRemoveItem.call(this, key);
    if (
      this === window.localStorage &&
      !isRestoringFromCloud &&
      !isExcludedStorageKey(key)
    ) {
      scheduleCloudSync();
    }
  };

  proto.clear = function patchedClear() {
    originalClear.call(this);
    if (this === window.localStorage && !isRestoringFromCloud) {
      scheduleCloudSync();
    }
  };

  proto.__shaonzxHooked = true;
}

export function initCloudSync(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  installStorageMutationHook();
  void validateFirestoreConnection();

  const existingMeta = readCloudMeta();
  if (existingMeta) {
    lastSyncedHash = existingMeta.lastHash;
    syncState.lastSyncedAt = existingMeta.lastSyncedAt;
  }

  onAuthStateChanged(auth, (user) => {
    const prevUid = syncState.user?.uid ?? null;
    syncState.authReady = true;
    syncState.user = user;
    emitState();

    if (user && !explicitSignInInProgress) {
      const localSnapshot = collectLocalProgressSnapshot();
      const localHasProgress = hasSubstantiveStudyProgress(localSnapshot.data);
      const isNewSessionOrEmptyLocal =
        !localHasProgress || (prevUid !== null && prevUid !== user.uid);

      if (isNewSessionOrEmptyLocal) {
        void restoreProgressFromCloud(user, { isExplicitSignIn: false });
      } else {
        // Ensure any progress made while offline syncs silently when back online
        void syncLocalProgressToCloud(false);
      }
    }
  });

  window.addEventListener('online', () => {
    if (auth.currentUser) {
      void syncLocalProgressToCloud(false);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && auth.currentUser) {
      void syncLocalProgressToCloud(false);
    }
  });

  window.addEventListener('pagehide', () => {
    if (auth.currentUser) {
      void syncLocalProgressToCloud(false);
    }
  });
}

export function getCloudSyncState(): CloudSyncState {
  return { ...syncState };
}

export function subscribeCloudSyncState(
  listener: (state: CloudSyncState) => void
): () => void {
  stateListeners.add(listener);
  listener({ ...syncState });
  return () => {
    stateListeners.delete(listener);
  };
}

export function subscribeCloudRestore(listener: () => void): () => void {
  restoreListeners.add(listener);
  return () => {
    restoreListeners.delete(listener);
  };
}
