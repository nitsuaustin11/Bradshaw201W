import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAYthdQ2Bvai67aEv_pq9Du0BQ-ajO3y_w",
  authDomain: "bradshaw201w.firebaseapp.com",
  projectId: "bradshaw201w",
  storageBucket: "bradshaw201w.firebasestorage.app",
  messagingSenderId: "274051796777",
  appId: "1:274051796777:web:84bbaa5b13d6d5d3c83138",
  measurementId: "G-7ZBTYF2KPH"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
