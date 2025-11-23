export class Jukebox {
    constructor(game, x, y) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.width = 48;
        this.height = 64;
        this.name = "Jukebox";
    }

    update(deltaTime) {
        // Animation logic could go here (e.g. flashing lights)
    }

    async interact() {
        this.game.jukeboxUI.toggle();
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);

        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(24, 60, 20, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        // --- Procedural Jukebox Art ---

        // Main Body (Wood/Retro)
        ctx.fillStyle = '#3e2723'; // Dark Wood
        ctx.fillRect(0, 0, 48, 64);

        // Side Panels (Lighter Wood)
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(0, 0, 8, 64);
        ctx.fillRect(40, 0, 8, 64);

        // Speaker Grille (Gold/Mesh)
        ctx.fillStyle = '#ffb300';
        ctx.fillRect(10, 30, 28, 24);
        // Mesh pattern
        ctx.fillStyle = '#3e2723';
        for (let i = 0; i < 5; i++) {
            ctx.fillRect(14 + i * 5, 30, 2, 24);
        }

        // Glass Top (Blueish)
        ctx.fillStyle = '#81d4fa';
        ctx.beginPath();
        ctx.arc(24, 20, 16, Math.PI, 0); // Semi-circle top
        ctx.lineTo(40, 20);
        ctx.lineTo(40, 25);
        ctx.lineTo(8, 25);
        ctx.lineTo(8, 20);
        ctx.fill();

        // Neon Lights (Flashing)
        const time = Date.now();
        const color1 = Math.sin(time / 200) > 0 ? '#ff0000' : '#00ff00';
        const color2 = Math.sin(time / 200) > 0 ? '#00ff00' : '#0000ff';

        ctx.fillStyle = color1;
        ctx.fillRect(2, 5, 4, 54); // Left strip
        ctx.fillStyle = color2;
        ctx.fillRect(42, 5, 4, 54); // Right strip

        ctx.restore();
    }
}
