// Obstacles Module - Mumbai-inspired obstacles with cozy aesthetic

import { randomChoice, randomRange } from './utils.js';

const OBSTACLE_TYPES = ['cone', 'puddle', 'coffee', 'stressBlob'];

// Cute stress blob color variants
const BLOB_COLORS = [
    { main: '#E8A0B8', dark: '#D4849E', light: '#F5C4D4', name: 'pink' },    // Soft pink
    { main: '#A0C4E8', dark: '#84A8D4', light: '#C4D8F5', name: 'blue' },    // Soft blue
    { main: '#C4A0E8', dark: '#A884D4', light: '#D8C4F5', name: 'lavender' } // Soft lavender
];

export class Obstacle {
    constructor(x, groundY, type = null) {
        this.x = x;
        this.groundY = groundY;
        this.type = type || randomChoice(OBSTACLE_TYPES);
        this.width = 40;
        this.height = 40;
        this.y = groundY - this.getHeight();

        // Assign random blob color for stress blobs
        this.blobColor = randomChoice(BLOB_COLORS);
        this.animOffset = Math.random() * Math.PI * 2;
    }

    getHeight() {
        switch (this.type) {
            case 'cone': return 48;
            case 'puddle': return 12;
            case 'coffee': return 42;
            case 'stressBlob': return 52;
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
            case 'stressBlob':
                this.drawStressBlob(ctx);
                break;
        }
    }

    drawCone(ctx) {
        const x = this.x;
        const y = this.groundY;

        // Soft shadow instead of glow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 4;

        // Cone body - Soft warm orange
        ctx.fillStyle = '#F4A574';
        ctx.beginPath();
        ctx.moveTo(x, y - 48);
        ctx.quadraticCurveTo(x - 5, y - 25, x - 20, y);
        ctx.lineTo(x + 20, y);
        ctx.quadraticCurveTo(x + 5, y - 25, x, y - 48);
        ctx.closePath();
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        // White stripes - soft cream
        ctx.fillStyle = '#FFF8F0';
        ctx.fillRect(x - 13, y - 36, 26, 7);
        ctx.fillRect(x - 10, y - 22, 20, 6);

        // Rounded base
        ctx.fillStyle = '#E08850';
        ctx.beginPath();
        ctx.ellipse(x, y - 2, 24, 6, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    drawPuddle(ctx) {
        const x = this.x;
        const y = this.groundY;

        // Soft shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
        ctx.shadowBlur = 6;
        ctx.shadowOffsetY = 2;

        // Main puddle - Soft sky blue
        ctx.fillStyle = '#A8D4E8';
        ctx.beginPath();
        ctx.ellipse(x, y - 3, 38, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        // Inner lighter area
        ctx.fillStyle = '#C4E4F4';
        ctx.beginPath();
        ctx.ellipse(x - 5, y - 4, 22, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        // Soft ripples
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(x - 10, y - 5, 10, 4, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Shine highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.beginPath();
        ctx.ellipse(x + 10, y - 6, 8, 3, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    drawCoffee(ctx) {
        const x = this.x;
        const y = this.groundY;

        // Soft shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 4;

        // Spill - Soft caramel
        ctx.fillStyle = '#D4A574';
        ctx.beginPath();
        ctx.ellipse(x + 16, y - 3, 22, 8, 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Cup - Soft cream with rounded shape
        ctx.fillStyle = '#FFF8F0';
        ctx.beginPath();
        ctx.moveTo(x - 12, y - 38);
        ctx.quadraticCurveTo(x - 14, y - 20, x - 10, y - 5);
        ctx.lineTo(x + 10, y - 5);
        ctx.quadraticCurveTo(x + 14, y - 20, x + 12, y - 38);
        ctx.closePath();
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        // Cup sleeve - Soft sage green
        ctx.fillStyle = '#A8C4A8';
        ctx.beginPath();
        ctx.moveTo(x - 11, y - 28);
        ctx.quadraticCurveTo(x - 12, y - 20, x - 10, y - 14);
        ctx.lineTo(x + 10, y - 14);
        ctx.quadraticCurveTo(x + 12, y - 20, x + 11, y - 28);
        ctx.closePath();
        ctx.fill();

        // Coffee inside
        ctx.fillStyle = '#8B6B4A';
        ctx.beginPath();
        ctx.ellipse(x, y - 35, 10, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Soft rounded lid
        ctx.fillStyle = '#E8E0D8';
        ctx.beginPath();
        ctx.ellipse(x, y - 40, 13, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(x - 13, y - 42, 26, 4);
    }

    drawStressBlob(ctx) {
        const x = this.x;
        const y = this.groundY;
        const time = Date.now() * 0.002 + this.animOffset;

        // Gentle breathing animation
        const breathe = Math.sin(time) * 2;
        const squish = 1 + Math.sin(time * 2) * 0.03;

        // Soft shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 5;

        // Main body - Soft rounded blob shape
        ctx.fillStyle = this.blobColor.main;
        ctx.beginPath();
        ctx.ellipse(x, y - 24 + breathe, 30 * squish, 26 / squish, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        // Body highlight (top)
        ctx.fillStyle = this.blobColor.light;
        ctx.beginPath();
        ctx.ellipse(x - 5, y - 35 + breathe, 18, 10, -0.3, 0, Math.PI * 2);
        ctx.fill();

        // Subtle darker area
        ctx.fillStyle = this.blobColor.dark;
        ctx.beginPath();
        ctx.ellipse(x + 8, y - 12 + breathe, 12, 8, 0.2, 0, Math.PI * 2);
        ctx.fill();

        // Cute sleepy eyes - half closed
        const eyeY = y - 28 + breathe;

        // Eye whites (smaller, rounder)
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(x - 10, eyeY, 9, 7, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 10, eyeY, 9, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        // Sleepy eyelids (droopy top)
        ctx.fillStyle = this.blobColor.main;
        ctx.beginPath();
        ctx.ellipse(x - 10, eyeY - 4, 10, 6, 0, Math.PI * 0.8, Math.PI * 0.2, true);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(x + 10, eyeY - 4, 10, 6, 0, Math.PI * 0.8, Math.PI * 0.2, true);
        ctx.fill();

        // Pupils (small, looking slightly down - sleepy)
        ctx.fillStyle = '#4A4A5A';
        ctx.beginPath();
        ctx.arc(x - 10, eyeY + 1, 4, 0, Math.PI * 2);
        ctx.arc(x + 10, eyeY + 1, 4, 0, Math.PI * 2);
        ctx.fill();

        // Tiny eye shine
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x - 8, eyeY - 1, 1.5, 0, Math.PI * 2);
        ctx.arc(x + 12, eyeY - 1, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Sleepy/content mouth - small gentle curve
        ctx.strokeStyle = '#6A5A6A';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(x, y - 14 + breathe, 5, 0.2, Math.PI - 0.2);
        ctx.stroke();

        // Rosy cheeks
        ctx.fillStyle = 'rgba(255, 150, 150, 0.4)';
        ctx.beginPath();
        ctx.ellipse(x - 18, y - 20 + breathe, 6, 4, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 18, y - 20 + breathe, 6, 4, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    getBounds() {
        let hitboxReduction = 10; // Generous hitbox for cozy gameplay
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
