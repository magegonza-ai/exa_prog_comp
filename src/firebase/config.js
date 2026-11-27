import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBKT8g9auLTFf1X8PvIJIFuKRHRg05eiZM",
  authDomain: "colegio-mfc-recursos.firebaseapp.com",
  projectId: "colegio-mfc-recursos",
  storageBucket: "colegio-mfc-recursos.firebasestorage.app",
  messagingSenderId: "27551326198",
  appId: "1:27551326198:web:dbdcae21787de9143171d7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);