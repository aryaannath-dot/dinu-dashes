// Particles Module - Weather and visual effects

import { randomRange } from './utils.js';

class Particle {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.life = 1;

        switch (type) {
            case 'rain':
                this.speed = randomRange(8, 15);
                this.length = randomRange(10, 20);
                this.width = 2;
                break;
            case 'petals':
                this.speed = randomRange(1, 3);
                this.size = randomRange(4, 8);
                this.rotation = Math.random() * Math.PI * 2;
                this.rotationSpeed = randomRange(-0.05, 0.05);
                this.swayOffset = Math.random() * Math.PI * 2;
                this.swaySpeed = randomRange(0.02, 0.05);
                break;
            case 'fog':
                this.speed = randomRange(0.5, 1.5);
                this.size = randomRange(50, 100);
                this.opacity = randomRange(0.02, 0.08);
                break;
        }
    }

    update(gameSpeed) {
        switch (this.type) {
            case 'rain':
                this.y += this.speed;
                this.x -= gameSpeed * 0.5 + 2;
                break;
            case 'petals':
                this.y += this.speed;
                this.x += Math.sin(this.y * this.swaySpeed + this.swayOffset) * 2 - gameSpeed * 0.3;
                this.rotation += this.rotationSpeed;
                break;
            case 'fog':
                this.x -= this.speed + gameSpeed * 0.2;
                break;
        }
    }

    draw(ctx) {
        switch (this.type) {
            case 'rain':
                ctx.strokeStyle = 'rgba(174, 214, 241, 0.6)';
                ctx.lineWidth = this.width;
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(this.x - 3, this.y + this.length);
                ctx.stroke();
                break;

            case 'petals':
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);
                ctx.fillStyle = 'rgba(255, 182, 193, 0.8)';
                ctx.beginPath();
                ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
                break;

            case 'fog':
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                break;
        }
    }

    isOffScreen(canvasWidth, canvasHeight) {
        switch (this.type) {
            case 'rain':
                return this.y > canvasHeight || this.x < -20;
            case 'petals':
                return this.y > canvasHeight || this.x < -20;
            case 'fog':
                return this.x + this.size < 0;
            default:
                return false;
        }
    }
}

export class ParticleSystem {
    constructor(canvasWidth, canvasHeight) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.particles = [];
        this.currentType = 'none';
        this.maxParticles = 150;
    }

    setType(type) {
        if (type !== this.currentType) {
            this.currentType = type;
            // Gradually clear old particles
        }
    }

    update(gameSpeed) {
        // Spawn new particles based on type
        if (this.currentType !== 'none' && this.particles.length < this.maxParticles) {
            const spawnRate = this.getSpawnRate();
            if (Math.random() < spawnRate) {
                this.spawn();
            }
        }

        // Update existing particles
        this.particles.forEach(p => p.update(gameSpeed));

        // Remove off-screen particles
        this.particles = this.particles.filter(p => !p.isOffScreen(this.canvasWidth, this.canvasHeight));
    }

    getSpawnRate() {
        switch (this.currentType) {
            case 'rain': return 0.5;
            case 'petals': return 0.15;
            case 'fog': return 0.05;
            default: return 0;
        }
    }

    spawn() {
        let x, y;

        switch (this.currentType) {
            case 'rain':
                x = randomRange(0, this.canvasWidth + 100);
                y = -20;
                break;
            case 'petals':
                x = randomRange(this.canvasWidth * 0.3, this.canvasWidth + 50);
                y = randomRange(-20, -50);
                break;
            case 'fog':
                x = this.canvasWidth + 50;
                y = randomRange(this.canvasHeight * 0.3, this.canvasHeight * 0.7);
                break;
            default:
                return;
        }

        this.particles.push(new Particle(x, y, this.currentType));
    }

    draw(ctx) {
        this.particles.forEach(p => p.draw(ctx));
    }

    reset() {
        this.particles = [];
    }
}

// Emote/Text popup system - BIG BOLD GAME STYLE
export class EmoteSystem {
    constructor() {
        this.emotes = [];
    }

    add(text, x, y) {
        this.emotes.push({
            text: text,
            x: x,
            y: y,
            opacity: 1,
            scale: 1.5,
            velocityY: -2,
            rotation: (Math.random() - 0.5) * 0.2,
            color: this.getRandomColor()
        });
    }

    getRandomColor() {
        const colors = ['#FFD700', '#FF6B9D', '#00FF88', '#00D9FF', '#FF4757', '#FFFA65'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.emotes.forEach(e => {
            e.y += e.velocityY;
            e.opacity -= 0.012;
            e.scale = Math.max(1, e.scale - 0.015);
            e.rotation *= 0.95;
        });

        this.emotes = this.emotes.filter(e => e.opacity > 0);
    }

    draw(ctx) {
        ctx.save();
        ctx.textAlign = 'center';

        this.emotes.forEach(e => {
            ctx.save();
            ctx.globalAlpha = e.opacity;
            ctx.translate(e.x, e.y);
            ctx.rotate(e.rotation);
            ctx.scale(e.scale, e.scale);

            // Big bold font
            ctx.font = 'bold 32px "Impact", "Arial Black", sans-serif';
            ctx.textBaseline = 'middle';

            // Outer glow
            ctx.shadowColor = e.color;
            ctx.shadowBlur = 20;

            // Black outline
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 6;
            ctx.strokeText(e.text, 0, 0);

            // White inner stroke
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 3;
            ctx.strokeText(e.text, 0, 0);

            // Colored fill
            ctx.fillStyle = e.color;
            ctx.fillText(e.text, 0, 0);

            ctx.restore();
        });

        ctx.restore();
    }

    reset() {
        this.emotes = [];
    }
}
