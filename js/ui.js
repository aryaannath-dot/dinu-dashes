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

// Background renderer - Cozy indie game aesthetic
export class Background {
    constructor(canvasWidth, canvasHeight, groundY) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.groundY = groundY;

        // Multiple parallax layers
        this.farBuildings = [];
        this.nearBuildings = [];
        this.initBuildings();

        this.currentSkyColor = '#F4A574';
        this.currentGroundColor = '#2D2A4A';
        this.targetSkyColor = '#F4A574';
        this.targetGroundColor = '#2D2A4A';

        // Color transition
        this.colorLerpSpeed = 0.02;
    }

    initBuildings() {
        // Far layer - distant city silhouettes (slower, hazier)
        this.farBuildings = [];
        for (let i = 0; i < 15; i++) {
            this.farBuildings.push({
                x: i * 100 - 50,
                width: 40 + Math.random() * 60,
                height: 80 + Math.random() * 120,
                hasSpire: Math.random() > 0.7,
                hasDome: Math.random() > 0.8
            });
        }

        // Near layer - closer buildings (faster, more detail)
        this.nearBuildings = [];
        for (let i = 0; i < 10; i++) {
            this.nearBuildings.push({
                x: i * 140,
                width: 50 + Math.random() * 80,
                height: 60 + Math.random() * 100,
                windows: Math.floor(Math.random() * 3) + 2,
                hasAC: Math.random() > 0.5
            });
        }
    }

    setColors(skyColor, groundColor) {
        this.targetSkyColor = skyColor;
        this.targetGroundColor = groundColor;
    }

    
    update(speed) {
        // Move far buildings (slower parallax)
        this.farBuildings.forEach(b => {
            b.x -= speed * 0.2;
            if (b.x + b.width < -50) {
                b.x = this.canvasWidth + 50 + Math.random() * 100;
                b.width = 40 + Math.random() * 60;
                b.height = 80 + Math.random() * 120;
                b.hasSpire = Math.random() > 0.7;
                b.hasDome = Math.random() > 0.8;
            }
        });

        // Move near buildings (medium parallax)
        this.nearBuildings.forEach(b => {
            b.x -= speed * 0.4;
            if (b.x + b.width < -50) {
                b.x = this.canvasWidth + 50 + Math.random() * 50;
                b.width = 50 + Math.random() * 80;
                b.height = 60 + Math.random() * 100;
                b.windows = Math.floor(Math.random() * 3) + 2;
            }
        });

        // Smooth color transition
        this.currentSkyColor = this.targetSkyColor;
        this.currentGroundColor = this.targetGroundColor;
    }

    draw(ctx, seasonTint) {
        // Beautiful sky gradient (warm sunset tones)
        const skyGradient = ctx.createLinearGradient(0, 0, 0, this.groundY + 50);
        skyGradient.addColorStop(0, this.darkenColor(this.currentSkyColor, 15));
        skyGradient.addColorStop(0.4, this.currentSkyColor);
        skyGradient.addColorStop(0.7, this.lightenColor(this.currentSkyColor, 20));
        skyGradient.addColorStop(1, this.lightenColor(this.currentSkyColor, 35));
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, this.canvasWidth, this.groundY + 50);

        // Soft clouds/haze layer
        this.drawClouds(ctx);

        // Season tint overlay (very subtle)
        if (seasonTint) {
            ctx.fillStyle = seasonTint;
            ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);
        }

        // Far buildings (distant, hazy silhouettes)
        this.drawFarBuildings(ctx);

        // Near buildings (closer, more visible)
        this.drawNearBuildings(ctx);

        // Horizon haze (soft gradient overlay)
        const hazeGradient = ctx.createLinearGradient(0, this.groundY - 80, 0, this.groundY + 30);
        hazeGradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
        hazeGradient.addColorStop(1, 'rgba(255, 240, 230, 0.3)');
        ctx.fillStyle = hazeGradient;
        ctx.fillRect(0, this.groundY - 80, this.canvasWidth, 110);

        // Sidewalk (where Dinu runs)
        this.drawSidewalk(ctx);

        // Road
        this.drawRoad(ctx);
    }

    drawClouds(ctx) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        // Soft distant clouds
        ctx.beginPath();
        ctx.ellipse(150, 80, 80, 25, 0, 0, Math.PI * 2);
        ctx.ellipse(400, 60, 100, 30, 0.1, 0, Math.PI * 2);
        ctx.ellipse(700, 90, 70, 20, -0.1, 0, Math.PI * 2);
        ctx.fill();
    }

    drawFarBuildings(ctx) {
        // Soft, hazy distant city
        ctx.fillStyle = 'rgba(80, 60, 80, 0.25)';

        this.farBuildings.forEach(b => {
            const baseY = this.groundY + 10;

            // Main building shape with rounded top
            ctx.beginPath();
            ctx.moveTo(b.x, baseY);
            ctx.lineTo(b.x, baseY - b.height + 10);
            ctx.quadraticCurveTo(b.x + b.width / 2, baseY - b.height - 5, b.x + b.width, baseY - b.height + 10);
            ctx.lineTo(b.x + b.width, baseY);
            ctx.closePath();
            ctx.fill();

            // Optional dome (Mumbai style)
            if (b.hasDome) {
                ctx.beginPath();
                ctx.arc(b.x + b.width / 2, baseY - b.height + 5, b.width / 3, Math.PI, 0);
                ctx.fill();
            }

            // Optional spire
            if (b.hasSpire) {
                ctx.beginPath();
                ctx.moveTo(b.x + b.width / 2, baseY - b.height - 20);
                ctx.lineTo(b.x + b.width / 2 - 5, baseY - b.height + 5);
                ctx.lineTo(b.x + b.width / 2 + 5, baseY - b.height + 5);
                ctx.closePath();
                ctx.fill();
            }
        });
    }

    drawNearBuildings(ctx) {
        this.nearBuildings.forEach(b => {
            const baseY = this.groundY + 20;

            // Building shadow
            ctx.fillStyle = 'rgba(60, 50, 70, 0.35)';
            ctx.beginPath();
            ctx.roundRect(b.x, baseY - b.height, b.width, b.height, [8, 8, 0, 0]);
            ctx.fill();

            // Soft window glow
            ctx.fillStyle = 'rgba(255, 230, 180, 0.4)';
            const windowSize = 6;
            const windowGap = 14;
            const windowRows = Math.min(b.windows + 2, Math.floor((b.height - 20) / 20));

            for (let row = 0; row < windowRows; row++) {
                for (let col = 0; col < 3; col++) {
                    const wx = b.x + 12 + col * windowGap;
                    const wy = baseY - b.height + 15 + row * 18;
                    if (wy < baseY - 10 && wx + windowSize < b.x + b.width - 8) {
                        ctx.beginPath();
                        ctx.roundRect(wx, wy, windowSize, windowSize + 3, 2);
                        ctx.fill();
                    }
                }
            }
        });
    }

    drawSidewalk(ctx) {
        const sidewalkY = this.groundY + 22;

        // Sidewalk base (warm beige/tan)
        ctx.fillStyle = '#D4C4A8';
        ctx.fillRect(0, sidewalkY, this.canvasWidth, 18);

        // Sidewalk edge highlight
        ctx.fillStyle = '#E8DCC8';
        ctx.fillRect(0, sidewalkY, this.canvasWidth, 3);

        // Subtle sidewalk texture lines
        ctx.strokeStyle = 'rgba(180, 160, 130, 0.3)';
        ctx.lineWidth = 1;
        for (let x = 0; x < this.canvasWidth; x += 60) {
            ctx.beginPath();
            ctx.moveTo(x, sidewalkY);
            ctx.lineTo(x, sidewalkY + 18);
            ctx.stroke();
        }

        // Curb
        ctx.fillStyle = '#B8A888';
        ctx.fillRect(0, sidewalkY + 16, this.canvasWidth, 4);
    }

    drawRoad(ctx) {
        const roadY = this.groundY + 40;

        // Road base (soft dark gray with warm undertone)
        ctx.fillStyle = '#5A5A68';
        ctx.fillRect(0, roadY, this.canvasWidth, 65);

        // Subtle road texture gradient
        const roadGradient = ctx.createLinearGradient(0, roadY, 0, roadY + 65);
        roadGradient.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
        roadGradient.addColorStop(0.5, 'rgba(0, 0, 0, 0)');
        roadGradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
        ctx.fillStyle = roadGradient;
        ctx.fillRect(0, roadY, this.canvasWidth, 65);

        // Soft lane marking (dashed, cream colored)
        ctx.strokeStyle = 'rgba(255, 250, 240, 0.6)';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.setLineDash([35, 30]);
        ctx.beginPath();
        ctx.moveTo(0, roadY + 32);
        ctx.lineTo(this.canvasWidth, roadY + 32);
        ctx.stroke();
        ctx.setLineDash([]);

        // Road edge lines (subtle)
        ctx.strokeStyle = 'rgba(255, 250, 240, 0.3)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, roadY + 2);
        ctx.lineTo(this.canvasWidth, roadY + 2);
        ctx.moveTo(0, roadY + 63);
        ctx.lineTo(this.canvasWidth, roadY + 63);
        ctx.stroke();
    }

    lightenColor(color, percent) {
        // Parse hex color and lighten
        const num = parseInt(color.replace('#', ''), 16);
        const r = Math.min(255, (num >> 16) + percent);
        const g = Math.min(255, ((num >> 8) & 0x00FF) + percent);
        const b = Math.min(255, (num & 0x0000FF) + percent);
        return `rgb(${r}, ${g}, ${b})`;
    }

    darkenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const r = Math.max(0, (num >> 16) - percent);
        const g = Math.max(0, ((num >> 8) & 0x00FF) - percent);
        const b = Math.max(0, (num & 0x0000FF) - percent);
        return `rgb(${r}, ${g}, ${b})`;
    }

    drawLandmark(ctx, landmark) {
        const x = this.canvasWidth - 180;
        const y = this.groundY + 10;

        // Soft silhouette style for landmarks
        ctx.fillStyle = 'rgba(80, 60, 80, 0.2)';

        switch (landmark) {
            case 'mosque':
                // Haji Ali - soft dome shape
                ctx.beginPath();
                ctx.arc(x + 50, y - 50, 40, Math.PI, 0);
                ctx.fillRect(x + 10, y - 50, 80, 50);
                ctx.fill();
                // Minaret with rounded top
                ctx.beginPath();
                ctx.roundRect(x + 95, y - 90, 12, 90, [6, 6, 0, 0]);
                ctx.fill();
                break;

            case 'sealink':
                // Worli Sea Link - elegant cables
                ctx.strokeStyle = 'rgba(80, 60, 80, 0.2)';
                ctx.lineWidth = 4;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(x - 20, y);
                ctx.quadraticCurveTo(x + 60, y - 100, x + 140, y);
                ctx.stroke();
                // Tower
                ctx.fillStyle = 'rgba(80, 60, 80, 0.25)';
                ctx.beginPath();
                ctx.roundRect(x + 55, y - 85, 10, 85, [4, 4, 0, 0]);
                ctx.fill();
                break;

            case 'gateway':
                // Gateway of India - iconic arch
                ctx.beginPath();
                ctx.roundRect(x + 20, y - 90, 70, 90, [8, 8, 0, 0]);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(x + 55, y - 90, 35, Math.PI, 0);
                ctx.fill();
                // Main arch opening
                ctx.fillStyle = this.currentSkyColor;
                ctx.globalAlpha = 0.5;
                ctx.beginPath();
                ctx.arc(x + 55, y - 25, 18, Math.PI, 0);
                ctx.fill();
                ctx.globalAlpha = 1;
                break;

            case 'queens-necklace':
                // Marine Drive - string of lights
                ctx.strokeStyle = 'rgba(255, 220, 150, 0.4)';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(x + 150, y + 80, 150, Math.PI * 1.25, Math.PI * 1.55);
                ctx.stroke();
                // Light dots
                ctx.fillStyle = 'rgba(255, 230, 180, 0.5)';
                for (let i = 0; i < 8; i++) {
                    const angle = Math.PI * 1.25 + (i * 0.04);
                    const lx = x + 150 + Math.cos(angle) * 150;
                    const ly = y + 80 + Math.sin(angle) * 150;
                    ctx.beginPath();
                    ctx.arc(lx, ly, 3, 0, Math.PI * 2);
                    ctx.fill();
                }
                break;

            case 'station':
                // Train station silhouette
                ctx.beginPath();
                ctx.roundRect(x + 10, y - 70, 100, 70, [6, 6, 0, 0]);
                ctx.fill();
                // Clock tower
                ctx.beginPath();
                ctx.roundRect(x + 45, y - 95, 30, 25, [4, 4, 0, 0]);
                ctx.fill();
                break;

            case 'temple':
                // Temple spire
                ctx.beginPath();
                ctx.moveTo(x + 55, y - 100);
                ctx.quadraticCurveTo(x + 30, y - 50, x + 25, y);
                ctx.lineTo(x + 85, y);
                ctx.quadraticCurveTo(x + 80, y - 50, x + 55, y - 100);
                ctx.fill();
                break;

            case 'buildings':
            case 'skyline':
                // Generic skyline
                ctx.fillRect(x, y - 60, 30, 60);
                ctx.fillRect(x + 35, y - 80, 25, 80);
                ctx.fillRect(x + 65, y - 50, 35, 50);
                ctx.fillRect(x + 105, y - 70, 28, 70);
                break;

            case 'junction':
            case 'flyover':
                // Flyover/overpass shape
                ctx.beginPath();
                ctx.moveTo(x - 30, y);
                ctx.quadraticCurveTo(x + 50, y - 40, x + 130, y);
                ctx.lineTo(x + 130, y + 10);
                ctx.quadraticCurveTo(x + 50, y - 25, x - 30, y + 10);
                ctx.closePath();
                ctx.fill();
                // Support pillars
                ctx.fillRect(x + 20, y - 20, 8, 30);
                ctx.fillRect(x + 80, y - 20, 8, 30);
                break;

            case 'coast':
            case 'trees':
                // Trees/greenery silhouette
                for (let i = 0; i < 4; i++) {
                    ctx.beginPath();
                    ctx.arc(x + 20 + i * 35, y - 30, 25, 0, Math.PI * 2);
                    ctx.fill();
                }
                // Tree trunks
                ctx.fillStyle = 'rgba(60, 40, 50, 0.2)';
                for (let i = 0; i < 4; i++) {
                    ctx.fillRect(x + 17 + i * 35, y - 10, 6, 15);
                }
                break;
        }
    }

    reset() {
        this.initBuildings();
    }
}
