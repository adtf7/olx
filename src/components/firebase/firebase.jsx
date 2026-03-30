import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDA473y7clBX142pFtKYiMpq3XMGNfrkqI",
  authDomain: "olx-clone-7130e.firebaseapp.com",
  projectId: "olx-clone-7130e",
  storageBucket: "olx-clone-7130e.firebasestorage.app",
  messagingSenderId: "885359946893",
  appId: "1:885359946893:web:a7e74b8920a9c053a186c4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);
