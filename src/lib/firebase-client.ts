// src/lib/firebase-client.ts
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
// IMPORTANT: Replace with your own Firebase project's configuration.
const firebaseConfig = {
  projectId: "studio-2693852039-79f93",
  appId: "1:365925704877:web:e0b4fe08e8c5492bc51224",
  storageBucket: "studio-2693852039-79f93.firebasestorage.app",
  apiKey: "AIzaSyAKlffVzZKSpMC8VmZ6YqzVdpthQjib1tQ",
  authDomain: "studio-2693852039-79f93.firebaseapp.com",
  messagingSenderId: "365925704877",
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const db = getFirestore(app);


export { auth, googleProvider, db };
