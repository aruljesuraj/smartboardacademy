import { initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth } from 'firebase/auth';
import { connectFirestoreEmulator, initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore';

// Values come from .env.local (local) or GitHub repository variables (deploy).
// See README.md, section "Firebase setup".
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const useEmulators = import.meta.env.VITE_USE_EMULATORS === '1';
export const firebaseConfigured = useEmulators || Boolean(config.apiKey && config.projectId && config.appId);

export const app = initializeApp(
  useEmulators ? { apiKey: 'demo-key', projectId: 'demo-sba', authDomain: 'localhost', appId: 'demo' }
  : firebaseConfigured ? config : { apiKey: 'missing', projectId: 'missing', appId: 'missing' },
);
export const auth = getAuth(app);
auth.languageCode = 'en';
// Offline cache keeps the site usable on flaky mobile data and syncs when back online.
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
});

// Local testing: `npm run emulators` then `VITE_USE_EMULATORS=1 npm run dev`.
if (useEmulators) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}
