// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD2v2YovlKMJ4nHuTjIziNcmQkC4jyQjq0",
  authDomain: "vite-contact-a7f21.firebaseapp.com",
  projectId: "vite-contact-a7f21",
  storageBucket: "vite-contact-a7f21.firebasestorage.app",
  messagingSenderId: "224609305814",
  appId: "1:224609305814:web:b35a222bdbc7d60aa97577"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)