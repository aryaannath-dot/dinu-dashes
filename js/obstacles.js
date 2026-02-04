// Obstacles Module - Mumbai-inspired obstacles

import { randomChoice, randomRange } from './utils.js';

const OBSTACLE_TYPES = ['cone', 'puddle', 'coffee', 'stress'];

export class Obstacle {
    constructor(x, groundY, type = null) {
        this.x = x;
        this.groundY = groundY;
        this.type = type || randomChoice(OBSTACLE_TYPES);
        this.width = 40;
        this.height = 40;
        this.y = groundY - this.getHeight();
    }

    getHeight() {
        switch (this.type) {
            case 'cone': return 45;
            case 'puddle': return 15;
            case 'coffee': return 35;
            case 'stress': return 50;
            default: return 40;
        }
    }

    update(speed) {
        this.x -= speed;
    }

    draw(ctx) {
        switch (this.type) {
            case 'cone':
                this.drawCone(ctx);
                break;
            case 'puddle':
                this.drawPuddle(ctx);
                break;
            case 'coffee':
                this.drawCoffee(ctx);
                break;
            case 'stress':
                this.drawStressMonster(ctx);
                break;
        }
    }

    drawCone(ctx) {
        const x = this.x;
        const y = this.groundY;

        // Glow effect
        ctx.shadowColor = '#FF4500';
        ctx.shadowBlur = 15;

        // Cone body - BRIGHT ORANGE
        ctx.fillStyle = '#FF6B00';
        ctx.beginPath();
        ctx.moveTo(x, y - 50);
        ctx.lineTo(x - 22, y);
        ctx.lineTo(x + 22, y);
        ctx.closePath();
        ctx.fill();

        // White stripes - more visible
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - 15, y - 38, 30, 8);
        ctx.fillRect(x - 12, y - 22, 24, 7);

        // Base
        ctx.fillStyle = '#FF3300';
        ctx.fillRect(x - 26, y - 5, 52, 10);

        ctx.shadowBlur = 0;
    }

    drawPuddle(ctx) {
        const x = this.x;
        const y = this.groundY;

        // Glow effect
        ctx.shadowColor = '#00BFFF';
        ctx.shadowBlur = 20;

        // Main puddle - BRIGHT CYAN
        ctx.fillStyle = '#00D4FF';
        ctx.beginPath();
        ctx.ellipse(x, y - 3, 40, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        // Inner darker area
        ctx.fillStyle = '#0099CC';
        ctx.beginPath();
        ctx.ellipse(x, y - 2, 28, 9, 0, 0, Math.PI * 2);
        ctx.fill();

        // Ripples - white
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(x - 12, y - 5, 12, 5, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Reflection shine
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.beginPath();
        ctx.ellipse(x + 12, y - 6, 10, 4, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    drawCoffee(ctx) {
        const x = this.x;
        const y = this.groundY;

        // Glow effect
        ctx.shadowColor = '#8B4513';
        ctx.shadowBlur = 15;

        // Spill - DARKER BROWN with glow
        ctx.fillStyle = '#CD853F';
        ctx.beginPath();
        ctx.ellipse(x + 18, y - 3, 25, 10, 0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        // Cup - WHITE with outline
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x - 14, y - 40);
        ctx.lineTo(x - 10, y - 5);
        ctx.lineTo(x + 10, y - 5);
        ctx.lineTo(x + 14, y - 40);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Cup band - GREEN (Starbucks style)
        ctx.fillStyle = '#00704A';
        ctx.fillRect(x - 12, y - 28, 24, 14);

        // Coffee inside
        ctx.fillStyle = '#3D2314';
        ctx.beginPath();
        ctx.ellipse(x, y - 36, 12, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Lid - BLACK
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(x - 15, y - 44, 30, 7);
        ctx.beginPath();
        ctx.arc(x, y - 44, 15, Math.PI, 0);
        ctx.fill();
    }

    drawStressMonster(ctx) {
        const x = this.x;
        const y = this.groundY;
        const wobble = Math.sin(Date.now() * 0.01) * 3;

        // Glow effect - ANGRY RED
        ctx.shadowColor = '#FF0066';
        ctx.shadowBlur = 25;

        // Body - BRIGHT MAGENTA/PINK
        ctx.fillStyle = '#FF1493';
        ctx.beginPath();
        ctx.arc(x, y - 28 + wobble, 32, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        // Dark spots
        ctx.fillStyle = '#C71585';
        ctx.beginPath();
        ctx.arc(x - 14, y - 20, 10, 0, Math.PI * 2);
        ctx.arc(x + 12, y - 35, 8, 0, Math.PI * 2);
        ctx.fill();

        // Eyes - BIG WHITE
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(x - 12, y - 32 + wobble, 12, 14, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 12, y - 32 + wobble, 12, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pupils (looking at player)
        ctx.fillStyle = '#2c2c2c';
        ctx.beginPath();
        ctx.arc(x - 12, y - 28 + wobble, 5, 0, Math.PI * 2);
        ctx.arc(x + 8, y - 28 + wobble, 5, 0, Math.PI * 2);
        ctx.fill();

        // Angry eyebrows
        ctx.strokeStyle = '#2c2c2c';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 20, y - 38 + wobble);
        ctx.lineTo(x - 5, y - 42 + wobble);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + 20, y - 38 + wobble);
        ctx.lineTo(x + 5, y - 42 + wobble);
        ctx.stroke();

        // Grumpy mouth
        ctx.beginPath();
        ctx.arc(x, y - 12 + wobble, 8, Math.PI + 0.5, -0.5);
        ctx.stroke();
    }

    getBounds() {
        let hitboxReduction = 8; // Make hitbox slightly smaller than visual
        return {
            x: this.x - this.width / 2 + hitboxReduction,
            y: this.y + hitboxReduction,
            width: this.width - hitboxReduction * 2,
            height: this.getHeight() - hitboxReduction
        };
    }

    isOffScreen() {
        return this.x < -50;
    }
}

export class ObstacleManager {
    constructor(canvasWidth, groundY) {
        this.canvasWidth = canvasWidth;
        this.groundY = groundY;
        this.obstacles = [];
        this.lastSpawnTime = 0;
        this.baseSpawnInterval = 1800;
        this.minSpawnInterval = 700;
    }

    update(speed, distance, currentTime) {
        // Calculate spawn interval based on distance (gets shorter over time)
        const difficultyMultiplier = Math.min(1, distance / 10000);
        const spawnInterval = this.baseSpawnInterval - (this.baseSpawnInterval - this.minSpawnInterval) * difficultyMultiplier;

        // Spawn new obstacle
        if (currentTime - this.lastSpawnTime > spawnInterval) {
            // Add some randomness to prevent predictable patterns
            if (Math.random() > 0.15) { // 85% chance to spawn
                this.spawn();
            }
            this.lastSpawnTime = currentTime;
        }

        // Update existing obstacles
        this.obstacles.forEach(obs => obs.update(speed));

        // Remove off-screen obstacles
        this.obstacles = this.obstacles.filter(obs => !obs.isOffScreen());
    }

    spawn() {
        const obstacle = new Obstacle(this.canvasWidth + 50, this.groundY);
        this.obstacles.push(obstacle);
    }

    draw(ctx) {
        this.obstacles.forEach(obs => obs.draw(ctx));
    }

    checkCollision(playerBounds) {
        for (const obs of this.obstacles) {
            const obsBounds = obs.getBounds();
            if (this.boundsOverlap(playerBounds, obsBounds)) {
                return true;
            }
        }
        return false;
    }

    boundsOverlap(a, b) {
        return a.x < b.x + b.width &&
               a.x + a.width > b.x &&
               a.y < b.y + b.height &&
               a.y + a.height > b.y;
    }

    reset() {
        this.obstacles = [];
        this.lastSpawnTime = 0;
    }
}
