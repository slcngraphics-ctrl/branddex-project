import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCqmyxwG1DdwYcFM5e3OpyMlmgNzOVei6o",
  authDomain: "branddex-2e280.firebaseapp.com",
  projectId: "branddex-2e280",
  storageBucket: "branddex-2e280.firebasestorage.app",
  messagingSenderId: "600716998084",
  appId: "1:600716998084:web:d0e4edfb46271154072091"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);