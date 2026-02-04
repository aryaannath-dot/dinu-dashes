// Dinu Character - Teen Schoolgirl Design

export class Player {
    constructor(groundY) {
        this.x = 120;
        this.groundY = groundY;
        this.y = groundY;
        this.width = 50;
        this.height = 90;

        this.velocityY = 0;
        this.gravity = 0.85;
        this.jumpForce = -17;
        this.isJumping = false;
        this.isGrounded = true;

        this.animFrame = 0;
        this.animTimer = 0;
        this.blinkTimer = 0;
        this.isBlinking = false;

        this.state = 'idle'; // idle, running, jumping, tired
    }

    jump() {
        if (this.isGrounded && !this.isJumping) {
            this.velocityY = this.jumpForce;
            this.isJumping = true;
            this.isGrounded = false;
            this.state = 'jumping';
            return true;
        }
        return false;
    }

    update() {
        // Apply gravity
        this.velocityY += this.gravity;
        this.y += this.velocityY;

        // Ground collision
        if (this.y >= this.groundY) {
            this.y = this.groundY;
            this.velocityY = 0;
            this.isJumping = false;
            this.isGrounded = true;
            if (this.state === 'jumping') {
                this.state = 'running';
            }
        }

        // Animation timing
        this.animTimer++;
        if (this.animTimer > 4) {
            this.animFrame++;
            this.animTimer = 0;
        }

        // Blinking
        this.blinkTimer++;
        if (this.blinkTimer > 150) {
            this.isBlinking = true;
            if (this.blinkTimer > 160) {
                this.isBlinking = false;
                this.blinkTimer = 0;
            }
        }
    }

    draw(ctx) {
        const p = this;

        ctx.save();

        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(p.x, p.groundY + 22, 22, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Calculate bounce for running animation
        const bounce = p.state === 'running' ? Math.sin(p.animFrame * 0.5) * 4 : 0;
        const yOffset = p.y + bounce;

        // Draw the schoolgirl
        this.drawLegs(ctx, p.x, yOffset);
        this.drawSkirt(ctx, p.x, yOffset);
        this.drawBody(ctx, p.x, yOffset);
        this.drawArms(ctx, p.x, yOffset);
        this.drawHead(ctx, p.x, yOffset);

        ctx.restore();
    }

    drawLegs(ctx, x, y) {
        const legSwing = this.state === 'running' ? Math.sin(this.animFrame * 0.5) * 15 : 0;

        // Skin color for legs
        ctx.fillStyle = '#FFD5B8';

        if (this.state === 'jumping') {
            // Legs bent when jumping
            ctx.beginPath();
            ctx.ellipse(x - 8, y + 5, 7, 18, -0.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x + 8, y + 5, 7, 18, 0.2, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Running legs
            ctx.save();
            ctx.translate(x - 10, y - 10);
            ctx.rotate(legSwing * 0.03);
            ctx.beginPath();
            ctx.ellipse(0, 15, 7, 22, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            ctx.save();
            ctx.translate(x + 10, y - 10);
            ctx.rotate(-legSwing * 0.03);
            ctx.beginPath();
            ctx.ellipse(0, 15, 7, 22, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // White socks
        ctx.fillStyle = '#FFFFFF';
        if (this.state === 'jumping') {
            ctx.fillRect(x - 14, y + 15, 12, 10);
            ctx.fillRect(x + 2, y + 15, 12, 10);
        } else {
            ctx.fillRect(x - 16 + legSwing * 0.5, y + 18, 12, 10);
            ctx.fillRect(x + 4 - legSwing * 0.5, y + 18, 12, 10);
        }

        // Black school shoes
        ctx.fillStyle = '#1a1a1a';
        if (this.state === 'jumping') {
            ctx.beginPath();
            ctx.ellipse(x - 8, y + 28, 10, 5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x + 8, y + 28, 10, 5, 0, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.ellipse(x - 10 + legSwing * 0.5, y + 30, 10, 5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x + 10 - legSwing * 0.5, y + 30, 10, 5, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    drawSkirt(ctx, x, y) {
        // Navy blue pleated school skirt
        ctx.fillStyle = '#1e3a5f';

        const skirtSway = this.state === 'running' ? Math.sin(this.animFrame * 0.5) * 3 : 0;

        ctx.beginPath();
        ctx.moveTo(x - 22, y - 25);
        ctx.lineTo(x + 22, y - 25);
        ctx.lineTo(x + 28 + skirtSway, y + 5);
        ctx.lineTo(x - 28 - skirtSway, y + 5);
        ctx.closePath();
        ctx.fill();

        // Pleats
        ctx.strokeStyle = '#152d4a';
        ctx.lineWidth = 2;
        for (let i = -20; i <= 20; i += 8) {
            ctx.beginPath();
            ctx.moveTo(x + i, y - 25);
            ctx.lineTo(x + i + skirtSway * 0.3, y + 3);
            ctx.stroke();
        }
    }

    drawBody(ctx, x, y) {
        // White school shirt
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(x - 20, y - 55);
        ctx.lineTo(x + 20, y - 55);
        ctx.lineTo(x + 22, y - 25);
        ctx.lineTo(x - 22, y - 25);
        ctx.closePath();
        ctx.fill();

        // Shirt collar
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(x - 12, y - 55);
        ctx.lineTo(x, y - 45);
        ctx.lineTo(x + 12, y - 55);
        ctx.fill();

        // Red ribbon/tie
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.moveTo(x, y - 52);
        ctx.lineTo(x - 8, y - 42);
        ctx.lineTo(x, y - 35);
        ctx.lineTo(x + 8, y - 42);
        ctx.closePath();
        ctx.fill();

        // Ribbon center
        ctx.fillStyle = '#c0392b';
        ctx.beginPath();
        ctx.arc(x, y - 47, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    drawArms(ctx, x, y) {
        const armSwing = this.state === 'running' ? Math.sin(this.animFrame * 0.5) * 0.5 : 0;

        // White sleeves + skin
        if (this.state === 'jumping') {
            // Arms up celebrating!
            // Left arm
            ctx.fillStyle = '#FFFFFF';
            ctx.save();
            ctx.translate(x - 20, y - 50);
            ctx.rotate(-0.8);
            ctx.fillRect(0, 0, 10, 22);
            ctx.restore();

            ctx.fillStyle = '#FFD5B8';
            ctx.save();
            ctx.translate(x - 30, y - 70);
            ctx.rotate(-0.8);
            ctx.beginPath();
            ctx.arc(5, 0, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // Right arm
            ctx.fillStyle = '#FFFFFF';
            ctx.save();
            ctx.translate(x + 10, y - 50);
            ctx.rotate(0.8);
            ctx.fillRect(0, 0, 10, 22);
            ctx.restore();

            ctx.fillStyle = '#FFD5B8';
            ctx.save();
            ctx.translate(x + 20, y - 70);
            ctx.rotate(0.8);
            ctx.beginPath();
            ctx.arc(5, 0, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        } else {
            // Running arms
            // Left arm
            ctx.fillStyle = '#FFFFFF';
            ctx.save();
            ctx.translate(x - 20, y - 50);
            ctx.rotate(armSwing);
            ctx.fillRect(0, 0, 10, 20);
            ctx.fillStyle = '#FFD5B8';
            ctx.beginPath();
            ctx.arc(5, 22, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // Right arm
            ctx.fillStyle = '#FFFFFF';
            ctx.save();
            ctx.translate(x + 10, y - 50);
            ctx.rotate(-armSwing);
            ctx.fillRect(0, 0, 10, 20);
            ctx.fillStyle = '#FFD5B8';
            ctx.beginPath();
            ctx.arc(5, 22, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    drawHead(ctx, x, y) {
        // Hair behind head
        ctx.fillStyle = '#2c1810';
        ctx.beginPath();
        ctx.arc(x, y - 70, 26, 0, Math.PI * 2);
        ctx.fill();

        // Face
        ctx.fillStyle = '#FFD5B8';
        ctx.beginPath();
        ctx.arc(x, y - 68, 22, 0, Math.PI * 2);
        ctx.fill();

        // Hair - front bangs
        ctx.fillStyle = '#2c1810';
        ctx.beginPath();
        ctx.moveTo(x - 22, y - 70);
        ctx.quadraticCurveTo(x - 20, y - 95, x, y - 90);
        ctx.quadraticCurveTo(x + 20, y - 95, x + 22, y - 70);
        ctx.quadraticCurveTo(x + 15, y - 75, x + 10, y - 65);
        ctx.quadraticCurveTo(x + 5, y - 72, x, y - 62);
        ctx.quadraticCurveTo(x - 5, y - 72, x - 10, y - 65);
        ctx.quadraticCurveTo(x - 15, y - 75, x - 22, y - 70);
        ctx.fill();

        // Twintails (pigtails)
        const hairBounce = this.state === 'running' ? Math.sin(this.animFrame * 0.4) * 8 : 0;

        // Left twintail
        ctx.beginPath();
        ctx.moveTo(x - 20, y - 75);
        ctx.quadraticCurveTo(x - 45 - hairBounce, y - 60, x - 40 - hairBounce, y - 30);
        ctx.quadraticCurveTo(x - 35, y - 35, x - 30, y - 50);
        ctx.quadraticCurveTo(x - 25, y - 65, x - 20, y - 75);
        ctx.fill();

        // Right twintail
        ctx.beginPath();
        ctx.moveTo(x + 20, y - 75);
        ctx.quadraticCurveTo(x + 45 + hairBounce, y - 60, x + 40 + hairBounce, y - 30);
        ctx.quadraticCurveTo(x + 35, y - 35, x + 30, y - 50);
        ctx.quadraticCurveTo(x + 25, y - 65, x + 20, y - 75);
        ctx.fill();

        // Hair ties (red)
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.arc(x - 25, y - 72, 5, 0, Math.PI * 2);
        ctx.arc(x + 25, y - 72, 5, 0, Math.PI * 2);
        ctx.fill();

        // Eyes
        this.drawEyes(ctx, x, y);

        // Blush
        ctx.fillStyle = 'rgba(255, 150, 150, 0.5)';
        ctx.beginPath();
        ctx.ellipse(x - 14, y - 62, 6, 3, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 14, y - 62, 6, 3, 0, 0, Math.PI * 2);
        ctx.fill();

        // Mouth
        this.drawMouth(ctx, x, y);
    }

    drawEyes(ctx, x, y) {
        const eyeY = y - 68;

        if (this.isBlinking || this.state === 'tired') {
            // Closed eyes - happy curves
            ctx.strokeStyle = '#2c1810';
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(x - 9, eyeY, 6, 0.2, Math.PI - 0.2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x + 9, eyeY, 6, 0.2, Math.PI - 0.2);
            ctx.stroke();
        } else {
            // Big anime eyes
            // Eye whites
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.ellipse(x - 9, eyeY, 8, 10, 0, 0, Math.PI * 2);
            ctx.ellipse(x + 9, eyeY, 8, 10, 0, 0, Math.PI * 2);
            ctx.fill();

            // Iris
            ctx.fillStyle = '#4a2810';
            ctx.beginPath();
            ctx.arc(x - 8, eyeY + 1, 6, 0, Math.PI * 2);
            ctx.arc(x + 10, eyeY + 1, 6, 0, Math.PI * 2);
            ctx.fill();

            // Pupils
            ctx.fillStyle = '#1a0a00';
            ctx.beginPath();
            ctx.arc(x - 8, eyeY + 2, 3, 0, Math.PI * 2);
            ctx.arc(x + 10, eyeY + 2, 3, 0, Math.PI * 2);
            ctx.fill();

            // Eye shine (big)
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(x - 6, eyeY - 2, 3, 0, Math.PI * 2);
            ctx.arc(x + 12, eyeY - 2, 3, 0, Math.PI * 2);
            ctx.fill();

            // Eye shine (small)
            ctx.beginPath();
            ctx.arc(x - 10, eyeY + 3, 1.5, 0, Math.PI * 2);
            ctx.arc(x + 8, eyeY + 3, 1.5, 0, Math.PI * 2);
            ctx.fill();

            // Eyelashes
            ctx.strokeStyle = '#2c1810';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x - 16, eyeY - 8);
            ctx.lineTo(x - 14, eyeY - 5);
            ctx.moveTo(x + 16, eyeY - 8);
            ctx.lineTo(x + 14, eyeY - 5);
            ctx.stroke();
        }
    }

    drawMouth(ctx, x, y) {
        ctx.fillStyle = '#e74c3c';
        ctx.strokeStyle = '#c0392b';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';

        if (this.state === 'jumping') {
            // Big excited smile!
            ctx.beginPath();
            ctx.arc(x, y - 56, 8, 0, Math.PI);
            ctx.fill();
            ctx.stroke();

            // Tongue
            ctx.fillStyle = '#ff9999';
            ctx.beginPath();
            ctx.arc(x, y - 52, 4, 0, Math.PI);
            ctx.fill();
        } else if (this.state === 'tired') {
            // Tired pout
            ctx.beginPath();
            ctx.arc(x, y - 55, 5, Math.PI + 0.3, -0.3);
            ctx.stroke();
        } else {
            // Determined smile
            ctx.beginPath();
            ctx.arc(x, y - 57, 6, 0.1, Math.PI - 0.1);
            ctx.stroke();
        }
    }

    getBounds() {
        return {
            x: this.x - 18,
            y: this.y - 80,
            width: 36,
            height: 100
        };
    }

    reset() {
        this.y = this.groundY;
        this.velocityY = 0;
        this.isJumping = false;
        this.isGrounded = true;
        this.state = 'idle';
        this.animFrame = 0;
    }

    setRunning() {
        if (this.state === 'idle') {
            this.state = 'running';
        }
    }

    setTired() {
        this.state = 'tired';
    }
}
