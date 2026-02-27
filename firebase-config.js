/**
 * Firebase Configuration & Database Setup
 * To deploy: 
 * 1. Create a Firebase project at console.firebase.google.com
 * 2. Enable Web App and copy your config below
 * 3. Enable Firestore Database
 * 4. Enable Authentication (Email/Password)
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
    getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc,
    query, where, onSnapshot, increment, getDoc, setDoc
}
    from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut }
    from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// TODO: Replace with your actual Firebase project config
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Export for global use
window.firebaseAPI = {
    db,
    auth,
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    deleteDoc,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut,
    query,
    where,
    onSnapshot,
    increment,
    getDoc,
    setDoc
};

// Dummy logic to handle Vercel deployment missing-credentials alert on frontend
if (firebaseConfig.apiKey === "YOUR_API_KEY") {
    console.warn("Firebase is not connected. Admin and dynamic functions will use local dummy data until you add your Firebase credentials.");
}
