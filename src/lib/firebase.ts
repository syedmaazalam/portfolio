import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyC9-MM_Y6GOARXNrM6mLRIoxaVuM_M9bfI',
  authDomain: 'smartcricket-c79b5.firebaseapp.com',
  projectId: 'smartcricket-c79b5',
  storageBucket: 'smartcricket-c79b5.firebasestorage.app',
  messagingSenderId: '44577848123',
  appId: '1:44577848123:web:6e9cba4afa547467fe551e',
  measurementId: 'G-RD9P93REJX',
};

export const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
export const db = getFirestore(app);
export const auth = getAuth(app);
