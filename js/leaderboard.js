// Leaderboard Module - Firebase Firestore

import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import {
    getFirestore,
    collection,
    addDoc,
    query,
    orderBy,
    limit,
    getDocs,
    where,
    serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

// Get or initialize Firebase app
let app;
if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
} else {
    app = getApps()[0];
}

const db = getFirestore(app);
const LEADERBOARD_COLLECTION = 'leaderboard';

// Submit a new score
export async function submitScore(userId, displayName, photoURL, score, locationReached) {
    try {
        const docRef = await addDoc(collection(db, LEADERBOARD_COLLECTION), {
            userId: userId,
            displayName: displayName || 'Anonymous',
            photoURL: photoURL || null,
            score: Math.floor(score),
            locationReached: locationReached,
            timestamp: serverTimestamp()
        });
        console.log('Score submitted with ID:', docRef.id);
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error('Error submitting score:', error);
        return { success: false, error: error.message };
    }
}

// Get top scores (leaderboard)
export async function getTopScores(limitCount = 10) {
    try {
        const q = query(
            collection(db, LEADERBOARD_COLLECTION),
            orderBy('score', 'desc'),
            limit(limitCount)
        );

        const querySnapshot = await getDocs(q);
        const scores = [];

        querySnapshot.forEach((doc) => {
            scores.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return { success: true, scores };
    } catch (error) {
        console.error('Error getting leaderboard:', error);
        return { success: false, error: error.message, scores: [] };
    }
}

// Get user's best score
export async function getUserBestScore(userId) {
    try {
        const q = query(
            collection(db, LEADERBOARD_COLLECTION),
            where('userId', '==', userId),
            orderBy('score', 'desc'),
            limit(1)
        );

        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return { success: true, bestScore: null };
        }

        const bestScore = querySnapshot.docs[0].data();
        return {
            success: true,
            bestScore: {
                score: bestScore.score,
                locationReached: bestScore.locationReached,
                timestamp: bestScore.timestamp
            }
        };
    } catch (error) {
        console.error('Error getting user best score:', error);
        return { success: false, error: error.message, bestScore: null };
    }
}

// Get user's rank
export async function getUserRank(userId, userScore) {
    try {
        // Count how many scores are higher
        const q = query(
            collection(db, LEADERBOARD_COLLECTION),
            where('score', '>', userScore)
        );

        const querySnapshot = await getDocs(q);
        const rank = querySnapshot.size + 1;

        return { success: true, rank };
    } catch (error) {
        console.error('Error getting rank:', error);
        return { success: false, rank: null };
    }
}

// Format score for display
export function formatScore(score) {
    return Math.floor(score).toLocaleString();
}

// Get rank emoji
export function getRankEmoji(rank) {
    switch (rank) {
        case 1: return '🥇';
        case 2: return '🥈';
        case 3: return '🥉';
        default: return `${rank}.`;
    }
}
