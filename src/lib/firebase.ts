import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "studio-6041544708-3fde2",
  "appId": "1:181789988197:web:3082ee7ccf4168fca37d8c",
  "storageBucket": "studio-6041544708-3fde2.firebasestorage.app",
  "apiKey": "AIzaSyD5nvIRybk25C2p6ZqJ5Ru0PgyHq_GGXbE",
  "authDomain": "studio-6041544708-3fde2.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "181789988197"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
