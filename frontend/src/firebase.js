// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCXpPVSamuQaKZowygHpWXVb_tFwpR-raU",
  authDomain: "login-d3c0e.firebaseapp.com",
  projectId: "login-d3c0e",
  storageBucket: "login-d3c0e.firebasestorage.app",
  messagingSenderId: "64297136464",
  appId: "1:64297136464:web:85d0fafe6ebb1b09527c55"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();