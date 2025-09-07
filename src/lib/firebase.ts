// src/lib/firebase.ts
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: "guidify-hq0q1",
  appId: "1:430691610398:web:aa1b4415e707c7dcdba30f",
  storageBucket: "guidify-hq0q1.firebasestorage.app",
  apiKey: "AIzaSyCi0e0p-YKYNQ76s1sS-AQIVyOiK7aSU_c",
  authDomain: "guidify-hq0q1.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "430691610398",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
