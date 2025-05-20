// src/firebase/firebase.config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyB9FGF6dePWGOay7v1l_K9xKeSqJVseSQQ",
    authDomain: "hobbyhub-64a40.firebaseapp.com",
    projectId: "hobbyhub-64a40",
    storageBucket: "hobbyhub-64a40.firebasestorage.app",
    messagingSenderId: "90950615284",
    appId: "1:90950615284:web:27e0ebf422e1f241d55ea1"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;
///