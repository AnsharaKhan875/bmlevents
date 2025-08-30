// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  "projectId": "bml-events",
  "appId": "1:272069758696:web:9204e11d554a9ade03435d",
  "storageBucket": "bml-events.firebasestorage.app",
  "apiKey": "AIzaSyAW3kd6USucdBbrQi0fYfOx9YSIDxWRMxM",
  "authDomain": "bml-events.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "272069758696"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };
