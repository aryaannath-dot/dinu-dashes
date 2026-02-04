// UI Module - HUD, screens, and DOM interactions

export class UI {
    constructor() {
        this.elements = {
            distanceDisplay: document.getElementById('distanceDisplay'),
            heartsDisplay: document.getElementById('heartsDisplay'),
            progressFill: document.getElementById('progressFill'),
            currentLocation: document.getElementById('currentLocation'),
            emotePopup: document.getElementById('emotePopup'),
            startScreen: document.getElementById('startScreen'),
            gameOverScreen: document.getElementById('gameOverScreen'),
            finalDistance: document.getElementById('finalDistance'),
            finalLocation: document.getElementById('finalLocation'),
            muteButton: document.getElementById('muteButton'),
            scoreRank: document.getElementById('scoreRank'),
            newHighScore: document.getElementById('newHighScore')
        };

        this.locationPopupTimeout = null;
        this.emotePopupTimeout = null;
    }

    updateDistance(distance) {
        if (this.elements.distanceDisplay) {
            this.elements.distanceDisplay.textContent = `${Math.floor(distance)} m`;
        }
    }

    updateHearts(hearts) {
        if (this.elements.heartsDisplay) {
            this.elements.heartsDisplay.textContent = hearts;
        }
    }

    updateProgress(percentage) {
        if (this.elements.progressFill) {
            this.elements.progressFill.style.width = `${percentage}%`;
        }
    }

    showLocationPopup(locationName) {
        if (!this.elements.currentLocation) return;

        clearTimeout(this.locationPopupTimeout);

        this.elements.currentLocation.textContent = `Welcome to ${locationName}!`;
        this.elements.currentLocation.classList.add('visible');

        this.locationPopupTimeout = setTimeout(() => {
            this.elements.currentLocation.classList.remove('visible');
        }, 2500);
    }

    showEmotePopup(text) {
        if (!this.elements.emotePopup) return;

        clearTimeout(this.emotePopupTimeout);

        this.elements.emotePopup.textContent = text;
        this.elements.emotePopup.classList.add('visible');

        this.emotePopupTimeout = setTimeout(() => {
            this.elements.emotePopup.classList.remove('visible');
        }, 2000);
    }

    showStartScreen() {
        if (this.elements.startScreen) {
            this.elements.startScreen.classList.remove('hidden');
        }
        if (this.elements.gameOverScreen) {
            this.elements.gameOverScreen.classList.add('hidden');
        }
    }

    hideStartScreen() {
        if (this.elements.startScreen) {
            this.elements.startScreen.classList.add('hidden');
        }
    }

    showGameOverScreen(distance, locationName) {
        if (this.elements.gameOverScreen) {
            this.elements.gameOverScreen.classList.remove('hidden');
        }
        if (this.elements.finalDistance) {
            this.elements.finalDistance.textContent = `${Math.floor(distance)} m`;
        }
        if (this.elements.finalLocation) {
            this.elements.finalLocation.textContent = `You reached: ${locationName}`;
        }
        // Hide rank and high score initially
        if (this.elements.scoreRank) {
            this.elements.scoreRank.classList.add('hidden');
        }
        if (this.elements.newHighScore) {
            this.elements.newHighScore.classList.add('hidden');
        }
    }

    showScoreRank(rank) {
        if (this.elements.scoreRank) {
            let rankText;
            if (rank === 1) {
                rankText = '🥇 #1 - You\'re the best!';
            } else if (rank === 2) {
                rankText = '🥈 #2 - Amazing run!';
            } else if (rank === 3) {
                rankText = '🥉 #3 - Great job!';
            } else if (rank <= 10) {
                rankText = `🏆 Top 10 - Rank #${rank}`;
            } else {
                rankText = `Your rank: #${rank}`;
            }
            this.elements.scoreRank.textContent = rankText;
            this.elements.scoreRank.classList.remove('hidden');
        }
    }

    showNewHighScore() {
        if (this.elements.newHighScore) {
            this.elements.newHighScore.classList.remove('hidden');
        }
    }

    hideGameOverScreen() {
        if (this.elements.gameOverScreen) {
            this.elements.gameOverScreen.classList.add('hidden');
        }
    }

    updateMuteButton(isMuted) {
        if (this.elements.muteButton) {
            this.elements.muteButton.textContent = isMuted ? '🔇' : '🔊';
        }
    }

    reset() {
        this.updateDistance(0);
        this.updateHearts(0);
        this.updateProgress(0);
        this.hideStartScreen();
        this.hideGameOverScreen();

        if (this.elements.currentLocation) {
            this.elements.currentLocation.classList.remove('visible');
        }
        if (this.elements.emotePopup) {
            this.elements.emotePopup.classList.remove('visible');
        }
    }
}

// Background renderer
export class Background {
    constructor(canvasWidth, canvasHeight, groundY) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.groundY = groundY;

        this.buildings = [];
        this.initBuildings();

        this.currentSkyColor = '#2c3e50';
        this.currentGroundColor = '#1a252f';
        this.targetSkyColor = '#2c3e50';
        this.targetGroundColor = '#1a252f';
    }

    initBuildings() {
        for (let i = 0; i < 12; i++) {
            this.buildings.push({
                x: i * 120,
                width: 50 + Math.random() * 70,
                height: 60 + Math.random() * 140,
                windows: Math.floor(Math.random() * 3) + 2
            });
        }
    }

    setColors(skyColor, groundColor) {
        this.targetSkyColor = skyColor;
        this.targetGroundColor = groundColor;
    }

    update(speed) {
        // Move buildings
        this.buildings.forEach(b => {
            b.x -= speed * 0.4;
            if (b.x + b.width < 0) {
                b.x = this.canvasWidth + 50;
                b.width = 50 + Math.random() * 70;
                b.height = 60 + Math.random() * 140;
            }
        });

        // Lerp colors (smooth transition)
        this.currentSkyColor = this.targetSkyColor;
        this.currentGroundColor = this.targetGroundColor;
    }

    draw(ctx, seasonTint) {
        // Sky gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, this.groundY);
        gradient.addColorStop(0, this.currentSkyColor);
        gradient.addColorStop(1, this.lightenColor(this.currentSkyColor, 20));
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, this.canvasWidth, this.groundY + 30);

        // Season tint overlay
        if (seasonTint) {
            ctx.fillStyle = seasonTint;
            ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);
        }

        // Buildings silhouette
        ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
        this.buildings.forEach(b => {
            ctx.fillRect(b.x, this.groundY - b.height + 30, b.width, b.height);

            // Windows
            ctx.fillStyle = 'rgba(255, 255, 200, 0.3)';
            const windowSize = 8;
            const windowGap = 15;
            for (let row = 0; row < b.windows; row++) {
                for (let col = 0; col < 3; col++) {
                    const wx = b.x + 10 + col * windowGap;
                    const wy = this.groundY - b.height + 40 + row * 25;
                    if (wy < this.groundY) {
                        ctx.fillRect(wx, wy, windowSize, windowSize + 4);
                    }
                }
            }
            ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
        });

        // Ground
        ctx.fillStyle = this.currentGroundColor;
        ctx.fillRect(0, this.groundY + 25, this.canvasWidth, this.canvasHeight - this.groundY);

        // Road
        ctx.fillStyle = '#4a4a4a';
        ctx.fillRect(0, this.groundY + 25, this.canvasWidth, 80);

        // Road marking
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.setLineDash([40, 25]);
        ctx.beginPath();
        ctx.moveTo(0, this.groundY + 65);
        ctx.lineTo(this.canvasWidth, this.groundY + 65);
        ctx.stroke();
        ctx.setLineDash([]);

        // Road edge
        ctx.fillStyle = '#ffcc00';
        ctx.fillRect(0, this.groundY + 23, this.canvasWidth, 4);
    }

    lightenColor(color, percent) {
        // Simple color lightening
        return color;
    }

    drawLandmark(ctx, landmark) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
        const x = this.canvasWidth - 200;
        const y = this.groundY;

        switch (landmark) {
            case 'mosque':
                // Haji Ali
                ctx.beginPath();
                ctx.arc(x + 50, y - 60, 45, Math.PI, 0);
                ctx.fillRect(x + 5, y - 60, 90, 60);
                ctx.fill();
                // Minaret
                ctx.fillRect(x + 100, y - 100, 15, 100);
                break;

            case 'sealink':
                // Worli Sea Link cables
                ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.quadraticCurveTo(x + 75, y - 120, x + 150, y);
                ctx.stroke();
                // Tower
                ctx.fillRect(x + 70, y - 100, 10, 100);
                break;

            case 'gateway':
                // Gateway of India
                ctx.fillRect(x + 20, y - 100, 80, 100);
                ctx.beginPath();
                ctx.arc(x + 60, y - 100, 40, Math.PI, 0);
                ctx.fill();
                // Arch
                ctx.fillStyle = this.currentSkyColor;
                ctx.beginPath();
                ctx.arc(x + 60, y - 30, 20, Math.PI, 0);
                ctx.fill();
                break;

            case 'queens-necklace':
                // Marine Drive curve with lights
                ctx.strokeStyle = 'rgba(255, 200, 100, 0.3)';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.arc(x + 200, y + 100, 180, Math.PI * 1.2, Math.PI * 1.6);
                ctx.stroke();
                break;
        }
    }

    reset() {
        this.initBuildings();
    }
}
