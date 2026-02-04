// Game Module - Main game logic and loop

import { Player } from './player.js';
import { ObstacleManager } from './obstacles.js';
import { CollectibleManager } from './collectibles.js';
import { ParticleSystem, EmoteSystem } from './particles.js';
import { AudioManager } from './audio.js';
import { UI, Background } from './ui.js';
import {
    LOCATIONS,
    TOTAL_DISTANCE,
    SEASONS,
    LOCATION_MESSAGES,
    RANDOM_ENCOURAGEMENTS,
    getLocationByDistance,
    getProgressPercentage
} from './locations.js';
import { randomChoice } from './utils.js';
import { submitScore, getUserRank, formatScore } from './leaderboard.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');

        this.width = canvas.width;
        this.height = canvas.height;
        this.groundY = 400;

        // Game state
        this.state = 'start'; // 'start', 'playing', 'gameover'
        this.distance = 0;
        this.hearts = 0;
        this.speed = 6;
        this.baseSpeed = 6;
        // NO MAX SPEED - infinite scaling!

        // Location tracking
        this.currentLocationIndex = 0;
        this.currentLocation = LOCATIONS[0];

        // Season tracking
        this.currentSeasonIndex = 0;
        this.seasonTimer = 0;
        this.seasonDuration = 2500; // frames

        // Timing
        this.lastTime = 0;
        this.lastEmoteTime = 0;
        this.emoteInterval = 8000;

        // User (for leaderboard)
        this.currentUser = null;

        // Initialize systems
        this.player = new Player(this.groundY);
        this.obstacles = new ObstacleManager(this.width, this.groundY);
        this.collectibles = new CollectibleManager(this.width, this.groundY);
        this.particles = new ParticleSystem(this.width, this.height);
        this.emotes = new EmoteSystem();
        this.audio = new AudioManager();
        this.ui = new UI();
        this.background = new Background(this.width, this.height, this.groundY);

        // Bind methods
        this.gameLoop = this.gameLoop.bind(this);
        this.handleInput = this.handleInput.bind(this);

        // Setup input handlers
        this.setupInputHandlers();
    }

    setupInputHandlers() {
        // Keyboard
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.handleInput();
            }
        });

        // Mouse/Touch on canvas
        this.canvas.addEventListener('click', this.handleInput);
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.handleInput();
        });

        // Start button
        const startBtn = document.getElementById('startButton');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.handleInput());
        }

        // Restart button
        const restartBtn = document.getElementById('restartButton');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.start());
        }

        // Mute button
        const muteBtn = document.getElementById('muteButton');
        if (muteBtn) {
            muteBtn.addEventListener('click', () => {
                const isMuted = this.audio.toggleMute();
                this.ui.updateMuteButton(isMuted);
            });
        }
    }

    setUser(user) {
        this.currentUser = user;
    }

    handleInput() {
        if (this.state === 'start') {
            this.start();
        } else if (this.state === 'playing') {
            this.jump();
        } else if (this.state === 'gameover') {
            this.start();
        }
    }

    start() {
        this.state = 'playing';
        this.distance = 0;
        this.hearts = 0;
        this.speed = this.baseSpeed;
        this.currentLocationIndex = 0;
        this.currentLocation = LOCATIONS[0];
        this.currentSeasonIndex = 0;
        this.seasonTimer = 0;

        // Reset all systems
        this.player.reset();
        this.player.setRunning();
        this.obstacles.reset();
        this.collectibles.reset();
        this.particles.reset();
        this.emotes.reset();
        this.background.reset();

        // Update UI
        this.ui.reset();
        this.background.setColors(this.currentLocation.skyColor, this.currentLocation.groundColor);
        this.particles.setType(SEASONS[this.currentSeasonIndex].particles);

        // Initialize audio
        this.audio.init();
        this.audio.resume();
        this.audio.startMusic();

        // Show starting message
        this.emotes.add("Let's go Dinu!", this.player.x + 80, this.player.y - 80);

        this.lastTime = performance.now();
        this.lastEmoteTime = this.lastTime;
    }

    jump() {
        if (this.player.jump()) {
            this.audio.playJump();
        }
    }

    update(currentTime) {
        if (this.state !== 'playing') return;

        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;

        // Update player
        this.player.update();

        // Update distance and speed
        this.distance += this.speed * 0.15;

        // INFINITE Progressive speed increase - never caps out!
        // Speed increases logarithmically so it's always getting harder
        // Formula: baseSpeed + log(distance) * multiplier
        const speedIncrease = Math.log10(this.distance + 100) * 2.5;
        this.speed = this.baseSpeed + speedIncrease;

        // Check location progression
        const { location, index } = getLocationByDistance(this.distance);
        if (index > this.currentLocationIndex) {
            this.currentLocationIndex = index;
            this.currentLocation = location;
            this.onLocationChange(location);
        }

        // Update season
        this.seasonTimer++;
        if (this.seasonTimer >= this.seasonDuration) {
            this.seasonTimer = 0;
            this.currentSeasonIndex = (this.currentSeasonIndex + 1) % SEASONS.length;
            this.particles.setType(SEASONS[this.currentSeasonIndex].particles);
        }

        // Update obstacles
        this.obstacles.update(this.speed, this.distance, currentTime);

        // Update collectibles
        this.collectibles.update(this.speed, currentTime);

        // Update background
        this.background.update(this.speed);

        // Update particles
        this.particles.update(this.speed);

        // Update emotes
        this.emotes.update();

        // Check collisions with obstacles
        const playerBounds = this.player.getBounds();
        if (this.obstacles.checkCollision(playerBounds)) {
            this.gameOver();
            return;
        }

        // Check collectible collection
        const collected = this.collectibles.checkCollection(playerBounds);
        collected.forEach(type => {
            if (type === 'heart') {
                this.hearts++;
                this.audio.playCollect();
                this.emotes.add('+1', this.player.x + 50, this.player.y - 60);
            } else if (type === 'star') {
                this.audio.playCollect();
                this.emotes.add('', this.player.x + 50, this.player.y - 60);
            }
        });

        // Random encouragement
        if (currentTime - this.lastEmoteTime > this.emoteInterval + Math.random() * 5000) {
            const msg = randomChoice(RANDOM_ENCOURAGEMENTS);
            this.emotes.add(msg, this.player.x + 100 + Math.random() * 50, this.player.y - 50);
            this.lastEmoteTime = currentTime;
        }

        // Update UI
        this.ui.updateDistance(this.distance);
        this.ui.updateHearts(this.hearts);
        this.ui.updateProgress(getProgressPercentage(this.distance));
    }

    onLocationChange(location) {
        // Update background colors
        this.background.setColors(location.skyColor, location.groundColor);

        // Show location popup
        this.ui.showLocationPopup(location.name);

        // Play location sound
        this.audio.playLocationReached();

        // Show location message
        const messages = LOCATION_MESSAGES[location.name];
        if (messages) {
            const msg = randomChoice(messages);
            setTimeout(() => {
                this.emotes.add(msg, this.width / 2, this.height / 2 - 50);
            }, 500);
        }
    }

    async gameOver() {
        this.state = 'gameover';
        this.player.setTired();

        this.audio.stopMusic();
        this.audio.playGameOver();

        this.ui.showGameOverScreen(this.distance, this.currentLocation.name);

        // Submit score to leaderboard if logged in
        if (this.currentUser) {
            const result = await submitScore(
                this.currentUser.uid,
                this.currentUser.displayName,
                this.currentUser.photoURL,
                this.distance,
                this.currentLocation.name
            );

            if (result.success) {
                // Get user's rank
                const rankResult = await getUserRank(this.currentUser.uid, Math.floor(this.distance));
                if (rankResult.success && rankResult.rank) {
                    this.ui.showScoreRank(rankResult.rank);
                }
            }
        }
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Draw background
        const seasonTint = SEASONS[this.currentSeasonIndex].tint;
        this.background.draw(this.ctx, seasonTint);

        // Draw landmark
        if (this.currentLocation.landmark) {
            this.background.drawLandmark(this.ctx, this.currentLocation.landmark);
        }

        // Draw particles (behind entities)
        this.particles.draw(this.ctx);

        // Draw collectibles
        this.collectibles.draw(this.ctx);

        // Draw obstacles
        this.obstacles.draw(this.ctx);

        // Draw player
        this.player.draw(this.ctx);

        // Draw emotes (on top)
        this.emotes.draw(this.ctx);
    }

    gameLoop(currentTime) {
        this.update(currentTime);
        this.draw();
        requestAnimationFrame(this.gameLoop);
    }

    run() {
        this.ui.showStartScreen();
        requestAnimationFrame(this.gameLoop);
    }
}
