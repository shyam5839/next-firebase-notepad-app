import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
  console.warn('Missing NEXT_PUBLIC_FIREBASE_API_KEY - Firebase Auth may fail to initialize');
}

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Initialize auth only in the browser to avoid server-side errors
export const auth = typeof window !== 'undefined' ? getAuth(app) : null;

export function getAuthClient() {
  if (typeof window === 'undefined') {
    throw new Error('Firebase Auth is only available in the browser.');
  }
  if (!auth) {
    throw new Error('Firebase Auth was not initialized. Check your Firebase config env vars.');
  }
  return auth;
}

export function checkFirebaseConfig() {
  return {
    apiKey: !!firebaseConfig.apiKey,
    authDomain: !!firebaseConfig.authDomain,
    projectId: !!firebaseConfig.projectId,
    storageBucket: !!firebaseConfig.storageBucket,
    messagingSenderId: !!firebaseConfig.messagingSenderId,
    appId: !!firebaseConfig.appId,
    measurementId: !!firebaseConfig.measurementId,
  };
}
