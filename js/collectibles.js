// Collectibles Module - Hearts and Stars

import { randomChoice, randomRange, drawStar, drawHeart } from './utils.js';

const COLLECTIBLE_TYPES = ['heart', 'star'];

export class Collectible {
    constructor(x, y, type = null) {
        this.x = x;
        this.y = y;
        this.type = type || randomChoice(COLLECTIBLE_TYPES);
        this.width = 30;
        this.height = 30;
        this.collected = false;
        this.bobOffset = Math.random() * Math.PI * 2;
        this.sparkles = [];
    }

    update(speed) {
        this.x -= speed;

        // Update sparkles
        this.sparkles = this.sparkles.filter(s => {
            s.life -= 0.05;
            s.x += s.vx;
            s.y += s.vy;
            s.vy += 0.1;
            return s.life > 0;
        });
    }

    draw(ctx) {
        if (this.collected) {
            this.drawSparkles(ctx);
            return;
        }

        const bob = Math.sin(Date.now() * 0.005 + this.bobOffset) * 6;
        const y = this.y + bob;

        // Glow effect
        ctx.save();
        ctx.shadowColor = this.type === 'heart' ? '#ff6b9d' : '#f1c40f';
        ctx.shadowBlur = 15;

        if (this.type === 'heart') {
            ctx.fillStyle = '#e74c3c';
            drawHeart(ctx, this.x, y - 5, 12);

            // Shine
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.beginPath();
            ctx.arc(this.x - 4, y - 2, 3, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = '#f1c40f';
            drawStar(ctx, this.x, y, 5, 15, 7);

            // Shine
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.beginPath();
            ctx.arc(this.x - 3, y - 5, 3, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    drawSparkles(ctx) {
        this.sparkles.forEach(s => {
            ctx.globalAlpha = s.life;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
    }

    collect() {
        if (this.collected) return false;

        this.collected = true;

        // Create sparkles
        const color = this.type === 'heart' ? '#ff6b9d' : '#f1c40f';
        for (let i = 0; i < 12; i++) {
            const angle = (Math.PI * 2 / 12) * i;
            this.sparkles.push({
                x: this.x,
                y: this.y,
                vx: Math.cos(angle) * (2 + Math.random() * 2),
                vy: Math.sin(angle) * (2 + Math.random() * 2) - 2,
                size: 4 + Math.random() * 4,
                life: 1,
                color: color
            });
        }

        return true;
    }

    getBounds() {
        return {
            x: this.x - 15,
            y: this.y - 15,
            width: this.width,
            height: this.height
        };
    }

    isOffScreen() {
        return this.x < -50 && this.sparkles.length === 0;
    }

    isDone() {
        return this.collected && this.sparkles.length === 0;
    }
}

export class CollectibleManager {
    constructor(canvasWidth, groundY) {
        this.canvasWidth = canvasWidth;
        this.groundY = groundY;
        this.collectibles = [];
        this.lastSpawnTime = 0;
        this.spawnInterval = 3500;
    }

    update(speed, currentTime) {
        // Spawn new collectible
        if (currentTime - this.lastSpawnTime > this.spawnInterval + randomRange(0, 2000)) {
            this.spawn();
            this.lastSpawnTime = currentTime;
        }

        // Update existing collectibles
        this.collectibles.forEach(col => col.update(speed));

        // Remove off-screen or done collectibles
        this.collectibles = this.collectibles.filter(col => !col.isOffScreen() && !col.isDone());
    }

    spawn() {
        const y = this.groundY - 60 - randomRange(0, 80);
        const type = Math.random() > 0.4 ? 'heart' : 'star';
        const collectible = new Collectible(this.canvasWidth + 50, y, type);
        this.collectibles.push(collectible);
    }

    draw(ctx) {
        this.collectibles.forEach(col => col.draw(ctx));
    }

    checkCollection(playerBounds) {
        const collected = [];

        for (const col of this.collectibles) {
            if (col.collected) continue;

            const colBounds = col.getBounds();
            if (this.boundsOverlap(playerBounds, colBounds)) {
                if (col.collect()) {
                    collected.push(col.type);
                }
            }
        }

        return collected;
    }

    boundsOverlap(a, b) {
        return a.x < b.x + b.width &&
               a.x + a.width > b.x &&
               a.y < b.y + b.height &&
               a.y + a.height > b.y;
    }

    reset() {
        this.collectibles = [];
        this.lastSpawnTime = 0;
    }
}
