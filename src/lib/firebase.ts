import { Capacitor } from '@capacitor/core';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  getAuth,
  indexedDBLocalPersistence,
  initializeAuth,
  GoogleAuthProvider,
  setPersistence,
} from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentSingleTabManager,
  type Firestore,
} from 'firebase/firestore';

function normalizeAuthDomain(rawAuthDomain: string, projectId: string): string {
  const stripped = rawAuthDomain.replace(/^https?:\/\//i, '').replace(/\/+$/, '').trim();
  if (!stripped || stripped === 'firebaseapp.com' || stripped === 'web.app') {
    return `${projectId}.firebaseapp.com`;
  }
  return stripped;
}

const RAW_PROJECT_ID = 'study-all-in-one';

export const firebaseConfig = {
  apiKey: 'AIzaSyCivxtmrVBNGP9PBaJGlcsOwGxk0peLWaY',
  authDomain: normalizeAuthDomain('https://firebaseapp.com', RAW_PROJECT_ID),
  projectId: RAW_PROJECT_ID,
  storageBucket: 'study-all-in-one.firebasestorage.app',
  messagingSenderId: '575752678296',
  appId: '1:575752678296:web:b64eea030c185daa1d99ed',
  measurementId: 'G-9KJ3QWJZGX',
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
// Inside the Android app, getAuth() can leave sign-in hanging, so set persistence up directly
export const auth = Capacitor.isNativePlatform()
  ? initializeAuth(app, { persistence: indexedDBLocalPersistence })
  : getAuth(app);

if (typeof window !== 'undefined' && !Capacitor.isNativePlatform()) {
  void setPersistence(auth, browserLocalPersistence).catch(() => {
    // Fallback gracefully if IndexedDB persistence is restricted
  });
}

function createFirestoreInstance(): Firestore {
  try {
    return initializeFirestore(app, {
      localCache: persistentLocalCache({
        tabManager: persistentSingleTabManager(undefined),
      }),
    });
  } catch {
    return getFirestore(app);
  }
}

export const db = createFirestoreInstance();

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
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionCheckStarted = false;

export async function validateFirestoreConnection(): Promise<void> {
  if (connectionCheckStarted || typeof window === 'undefined') return;
  connectionCheckStarted = true;
  if (typeof navigator !== 'undefined' && !navigator.onLine) return;

  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
