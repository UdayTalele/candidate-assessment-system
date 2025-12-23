import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBpkOawE0dRBHPBq7RJA1ytND1KZiGSMhg",
  authDomain: "candidate-assessment-systemdb.firebaseapp.com",
  projectId: "candidate-assessment-systemdb",
  storageBucket: "candidate-assessment-systemdb.firebasestorage.app",
  messagingSenderId: "654973392400",
  appId: "1:654973392400:web:3450165e20b9c2065a5c95"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);