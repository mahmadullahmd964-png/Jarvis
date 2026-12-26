import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase web config for project jarvis-14d23 (public client configuration).
// Never put service-account keys here.
const firebaseConfig = {
  apiKey: "AIzaSyC4NWwhEj-zbfcxvnGo1ODCH2G0aCEUa-g",
  authDomain: "jarvis-14d23.firebaseapp.com",
  projectId: "jarvis-14d23",
  storageBucket: "jarvis-14d23.firebasestorage.app",
  messagingSenderId: "1086266307003",
  appId: "1:1086266307003:web:e8bca4e7b02acf0880549e",
  measurementId: "G-GBW3F3C53Z"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
