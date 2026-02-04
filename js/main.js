// Main Entry Point - Dinu Dashes: Mumbai Run

import { Game } from './game.js';
import { initAuth, signInWithGoogle, signOut, onAuthStateChanged, getCurrentUser } from './auth.js';
import { getTopScores, getUserBestScore, formatScore, getRankEmoji } from './leaderboard.js';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');

    if (!canvas) {
        console.error('Canvas element not found!');
        return;
    }

    // Initialize authentication
    initAuth();

    // Create and run the game
    const game = new Game(canvas);
    game.run();

    // Setup UI elements
    setupAuthUI(game);
    setupLeaderboardUI();

    // Log game info
    console.log('🦖💛 Dinu Dashes - Mumbai Run');
    console.log('A special game for Nandini');
    console.log('Press SPACE or tap to jump!');
});

// Setup authentication UI
function setupAuthUI(game) {
    const loginSection = document.getElementById('loginSection');
    const loggedInSection = document.getElementById('loggedInSection');
    const userProfile = document.getElementById('userProfile');
    const googleSignInBtn = document.getElementById('googleSignInButton');
    const guestPlayBtn = document.getElementById('guestPlayButton');
    const startBtn = document.getElementById('startButton');
    const logoutBtn = document.getElementById('logoutButton');
    const welcomeMessage = document.getElementById('welcomeMessage');
    const personalBest = document.getElementById('personalBest');
    const userAvatar = document.getElementById('userAvatar');
    const userName = document.getElementById('userName');

    // Listen for auth state changes
    onAuthStateChanged(async (user) => {
        if (user) {
            // User is logged in
            loginSection?.classList.add('hidden');
            loggedInSection?.classList.remove('hidden');
            userProfile?.classList.remove('hidden');

            // Update welcome message
            const displayName = user.displayName || 'Player';
            if (welcomeMessage) {
                welcomeMessage.textContent = `Welcome, ${displayName}!`;
            }

            // Update profile display
            if (userAvatar && user.photoURL) {
                userAvatar.src = user.photoURL;
            }
            if (userName) {
                userName.textContent = displayName;
            }

            // Fetch and display personal best
            const bestResult = await getUserBestScore(user.uid);
            if (bestResult.success && bestResult.bestScore) {
                if (personalBest) {
                    personalBest.textContent = `Personal Best: ${formatScore(bestResult.bestScore.score)}m (${bestResult.bestScore.locationReached})`;
                    personalBest.classList.remove('hidden');
                }
            } else {
                if (personalBest) {
                    personalBest.textContent = 'No scores yet - start running!';
                    personalBest.classList.remove('hidden');
                }
            }

            // Pass user info to game
            game.setUser(user);
        } else {
            // User is logged out
            loginSection?.classList.remove('hidden');
            loggedInSection?.classList.add('hidden');
            userProfile?.classList.add('hidden');

            // Clear user from game
            game.setUser(null);
        }
    });

    // Google Sign-In button
    googleSignInBtn?.addEventListener('click', async () => {
        const result = await signInWithGoogle();
        if (!result.success) {
            console.error('Sign in failed:', result.error);
            alert('Sign in failed. Please try again.');
        }
    });

    // Guest play button
    guestPlayBtn?.addEventListener('click', () => {
        game.setUser(null);
        game.start();
    });

    // Start button (for logged in users)
    startBtn?.addEventListener('click', () => {
        game.start();
    });

    // Logout button
    logoutBtn?.addEventListener('click', async () => {
        await signOut();
    });
}

// Setup leaderboard UI
function setupLeaderboardUI() {
    const leaderboardBtn = document.getElementById('leaderboardButton');
    const closeLeaderboardBtn = document.getElementById('closeLeaderboardButton');
    const leaderboardPanel = document.getElementById('leaderboardPanel');
    const leaderboardList = document.getElementById('leaderboardList');
    const startScreen = document.getElementById('startScreen');

    // Open leaderboard
    leaderboardBtn?.addEventListener('click', async () => {
        startScreen?.classList.add('hidden');
        leaderboardPanel?.classList.remove('hidden');

        // Show loading
        if (leaderboardList) {
            leaderboardList.innerHTML = '<div class="loading">Loading...</div>';
        }

        // Fetch leaderboard
        const result = await getTopScores(10);

        if (result.success && result.scores.length > 0) {
            renderLeaderboard(result.scores, leaderboardList);
        } else if (result.scores.length === 0) {
            if (leaderboardList) {
                leaderboardList.innerHTML = '<div class="no-scores">No scores yet. Be the first!</div>';
            }
        } else {
            if (leaderboardList) {
                leaderboardList.innerHTML = '<div class="error">Failed to load leaderboard</div>';
            }
        }
    });

    // Close leaderboard
    closeLeaderboardBtn?.addEventListener('click', () => {
        leaderboardPanel?.classList.add('hidden');
        startScreen?.classList.remove('hidden');
    });
}

// Render leaderboard entries
function renderLeaderboard(scores, container) {
    if (!container) return;

    let html = '';
    scores.forEach((entry, index) => {
        const rank = index + 1;
        const rankDisplay = getRankEmoji(rank);
        const photoURL = entry.photoURL || '';
        const displayName = entry.displayName || 'Anonymous';
        const score = formatScore(entry.score);
        const location = entry.locationReached || 'Unknown';

        html += `
            <div class="leaderboard-entry ${rank <= 3 ? 'top-three' : ''}">
                <span class="rank">${rankDisplay}</span>
                ${photoURL ? `<img class="avatar" src="${photoURL}" alt="">` : '<div class="avatar-placeholder"></div>'}
                <span class="name">${displayName}</span>
                <span class="score">${score}m</span>
                <span class="location">${location}</span>
            </div>
        `;
    });

    container.innerHTML = html;
}
