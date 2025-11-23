

export class Santa {
    constructor(game) {
        this.game = game;
        this.x = 100;
        this.y = 100;
        this.width = 32;
        this.height = 48; // Taller for RPG look
        this.speed = 3;
        this.facing = 'down'; // down, up, left, right
        this.moving = false;
    }

    update(deltaTime) {
        if (this.game.dialogueSystem.active) return;

        this.move();
        this.handleInteraction();
    }

    move() {
        const keys = this.game.keys;
        let dx = 0;
        let dy = 0;

        if (keys.w || keys.ArrowUp) { dy -= 1; this.facing = 'up'; }
        if (keys.s || keys.ArrowDown) { dy += 1; this.facing = 'down'; }
        if (keys.a || keys.ArrowLeft) { dx -= 1; this.facing = 'left'; }
        if (keys.d || keys.ArrowRight) { dx += 1; this.facing = 'right'; }

        this.moving = (dx !== 0 || dy !== 0);

        if (this.moving) {
            // Normalize diagonal movement
            if (dx !== 0 && dy !== 0) {
                const length = Math.sqrt(dx * dx + dy * dy);
                dx /= length;
                dy /= length;
            }

            const nextX = this.x + dx * this.speed;
            const nextY = this.y + dy * this.speed;

            // Collision Check with TileMap
            // Check corners of the collision box (feet)
            const feetY = nextY + this.height / 2;
            const feetX = nextX;

            if (!this.game.tileMap.isSolid(feetX - 10, feetY) &&
                !this.game.tileMap.isSolid(feetX + 10, feetY) &&
                !this.game.tileMap.isSolid(feetX - 10, feetY - 10) &&
                !this.game.tileMap.isSolid(feetX + 10, feetY - 10)) {
                this.x = nextX;
                this.y = nextY;
            }
        }
    }

    handleInteraction() {
        if (this.game.keysJustPressed.e) {
            // Check for interactables in front of player
            let checkX = this.x;
            let checkY = this.y + 10; // Offset for feet

            const reach = 40;
            if (this.facing === 'up') checkY -= reach;
            if (this.facing === 'down') checkY += reach;
            if (this.facing === 'left') checkX -= reach;
            if (this.facing === 'right') checkX += reach;

            // Check NPCs and Objects
            this.game.entities.forEach(e => {
                if (e.interact) {
                    // Use center of entity if available, else x/y
                    const entX = e.x + (e.width ? e.width / 2 : 0);
                    const entY = e.y + (e.height ? e.height / 2 : 0);

                    const dist = Math.hypot(entX - checkX, entY - checkY);
                    console.log(`Checking interaction with ${e.name || 'Entity'}: dist=${dist.toFixed(2)}, reach=80`);

                    // Increased range for larger objects like Jukebox
                    if (dist < 80) {
                        console.log(`Interacting with ${e.name}`);
                        e.interact();
                    }
                }
            });
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);

        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.beginPath();
        ctx.ellipse(0, 20, 14, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Bobbing animation
        let bob = 0;
        if (this.moving) {
            bob = Math.sin(Date.now() / 100) * 2;
            ctx.translate(0, bob);
        }

        // --- Santa Pixel Art Construction ---
        // Using small rectangles to simulate pixels

        // Boots
        ctx.fillStyle = '#212121'; // Black
        ctx.fillRect(-10, 15, 8, 6); // Left
        ctx.fillRect(2, 15, 8, 6);   // Right

        // Pants (Red)
        ctx.fillStyle = '#d32f2f';
        ctx.fillRect(-11, 5, 22, 12);

        // Coat (Red)
        ctx.fillStyle = '#d32f2f';
        ctx.fillRect(-12, -10, 24, 18);

        // Belt
        ctx.fillStyle = '#212121';
        ctx.fillRect(-12, 4, 24, 4);
        ctx.fillStyle = '#ffeb3b'; // Gold Buckle
        ctx.fillRect(-4, 3, 8, 6);
        ctx.fillStyle = '#212121'; // Inner Buckle
        ctx.fillRect(-2, 4, 4, 4);

        // White Trim (Coat Center)
        ctx.fillStyle = '#fafafa';
        ctx.fillRect(-2, -10, 4, 14);

        // White Trim (Bottom)
        ctx.fillStyle = '#fafafa';
        ctx.fillRect(-13, 8, 26, 4);

        // Head/Face
        ctx.fillStyle = '#ffccbc'; // Skin
        ctx.fillRect(-9, -22, 18, 14);

        // Eyes
        ctx.fillStyle = '#212121';
        if (this.facing === 'left') {
            ctx.fillRect(-8, -18, 2, 2);
        } else if (this.facing === 'right') {
            ctx.fillRect(6, -18, 2, 2);
        } else {
            ctx.fillRect(-5, -18, 2, 2);
            ctx.fillRect(3, -18, 2, 2);
        }

        // Beard (White)
        ctx.fillStyle = '#fafafa';
        ctx.fillRect(-10, -14, 20, 10);
        ctx.fillRect(-8, -12, 16, 14); // Longer part

        // Hat (Red)
        ctx.fillStyle = '#d32f2f';
        ctx.fillRect(-11, -26, 22, 6); // Brim base
        ctx.fillRect(-9, -30, 18, 4);
        ctx.fillRect(-6, -34, 12, 4);
        ctx.fillRect(-3, -38, 6, 4);

        // Hat Pom-pom
        ctx.fillStyle = '#fafafa';
        ctx.fillRect(-4, -41, 8, 4);

        // Arms (based on facing)
        ctx.fillStyle = '#d32f2f';
        if (this.moving) {
            // Swing arms
            const swing = Math.sin(Date.now() / 100) * 4;
            ctx.fillRect(-16, -8 + swing, 4, 12);
            ctx.fillRect(12, -8 - swing, 4, 12);
        } else {
            ctx.fillRect(-16, -8, 4, 12);
            ctx.fillRect(12, -8, 4, 12);
        }
        // Mittens
        ctx.fillStyle = '#fafafa'; // White mittens
        if (this.moving) {
            const swing = Math.sin(Date.now() / 100) * 4;
            ctx.fillRect(-16, 2 + swing, 4, 4);
            ctx.fillRect(12, 2 - swing, 4, 4);
        } else {
            ctx.fillRect(-16, 2, 4, 4);
            ctx.fillRect(12, 2, 4, 4);
        }

        ctx.restore();
    }
}

