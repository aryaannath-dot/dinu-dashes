// Authentication Module - Google Sign-In with Firebase

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import {
    getAuth,
    signInWithPopup,
    GoogleAuthProvider,
    signOut as firebaseSignOut,
    onAuthStateChanged as firebaseOnAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { firebaseConfig } from './firebase-config.js';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Current user state
let currentUser = null;
let authStateListeners = [];

// Initialize auth and set up listener
export function initAuth() {
    firebaseOnAuthStateChanged(auth, (user) => {
        currentUser = user;
        // Notify all listeners
        authStateListeners.forEach(callback => callback(user));
    });
}

// Sign in with Google
export async function signInWithGoogle() {
    try {
        const result = await signInWithPopup(auth, provider);
        currentUser = result.user;
        return {
            success: true,
            user: {
                uid: result.user.uid,
                displayName: result.user.displayName,
                email: result.user.email,
                photoURL: result.user.photoURL
            }
        };
    } catch (error) {
        console.error('Sign in error:', error);
        return {
            success: false,
            error: error.message
        };
    }
}

// Sign out
export async function signOut() {
    try {
        await firebaseSignOut(auth);
        currentUser = null;
        return { success: true };
    } catch (error) {
        console.error('Sign out error:', error);
        return { success: false, error: error.message };
    }
}

// Get current user
export function getCurrentUser() {
    return currentUser ? {
        uid: currentUser.uid,
        displayName: currentUser.displayName,
        email: currentUser.email,
        photoURL: currentUser.photoURL
    } : null;
}

// Check if user is logged in
export function isLoggedIn() {
    return currentUser !== null;
}

// Add auth state change listener
export function onAuthStateChanged(callback) {
    authStateListeners.push(callback);
    // If we already have a user state, call immediately
    if (currentUser !== undefined) {
        callback(currentUser);
    }
}

// Remove auth state change listener
export function removeAuthStateListener(callback) {
    authStateListeners = authStateListeners.filter(cb => cb !== callback);
}

// Export auth instance for advanced usage
export { auth };
