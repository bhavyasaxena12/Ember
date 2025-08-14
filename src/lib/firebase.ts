// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  "projectId": "vibecheck-zhum0",
  "appId": "1:89100241901:web:1299ffeeee0e9cbc9f75e4",
  "storageBucket": "vibecheck-zhum0.firebasestorage.app",
  "apiKey": "AIzaSyCLZvlqS8hagVUuBnDyriXz68CMIdxgbPI",
  "authDomain": "vibecheck-zhum0.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "89100241901"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
