

export class Elf {
    constructor(game, x, y, name, dialogue) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.width = 32;
        this.height = 48;
        this.name = name || "Dev Elf";
        this.dialogue = dialogue || ["Hello Santa!", "I'm debugging the Naughty List algorithm."];
        this.dialogueIndex = 0;
    }

    update(deltaTime) {
        // Idle animation or wandering logic could go here
    }

    interact() {
        const text = this.dialogue[this.dialogueIndex];
        this.game.dialogueSystem.startDialogue(this.name, text);

        // Cycle dialogue
        this.dialogueIndex = (this.dialogueIndex + 1) % this.dialogue.length;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);

        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.beginPath();
        ctx.ellipse(0, 20, 14, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Idle Bob
        const bob = Math.sin(Date.now() / 300) * 1.5;
        ctx.translate(0, bob);

        // --- Elf Pixel Art Construction ---

        // Boots (Brown)
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(-9, 15, 7, 5);
        ctx.fillRect(2, 15, 7, 5);

        // Tights (Striped Red/White)
        ctx.fillStyle = '#d32f2f'; // Red
        ctx.fillRect(-10, 6, 20, 10);
        ctx.fillStyle = '#fafafa'; // White stripes
        ctx.fillRect(-10, 8, 20, 2);
        ctx.fillRect(-10, 12, 20, 2);

        // Tunic (Green)
        ctx.fillStyle = '#2e7d32';
        ctx.fillRect(-11, -8, 22, 16);

        // Belt
        ctx.fillStyle = '#212121';
        ctx.fillRect(-11, 4, 22, 3);
        ctx.fillStyle = '#ffeb3b';
        ctx.fillRect(-3, 3, 6, 5); // Buckle

        // Collar (Red jagged)
        ctx.fillStyle = '#d32f2f';
        ctx.beginPath();
        ctx.moveTo(-8, -8);
        ctx.lineTo(-4, -2);
        ctx.lineTo(0, -8);
        ctx.lineTo(4, -2);
        ctx.lineTo(8, -8);
        ctx.fill();

        // Head
        ctx.fillStyle = '#ffccbc';
        ctx.fillRect(-8, -20, 16, 12);

        // Glasses (Black frames)
        ctx.fillStyle = '#212121';
        ctx.fillRect(-7, -16, 14, 4);
        ctx.fillStyle = '#e0f7fa'; // Glass reflection
        ctx.fillRect(-6, -15, 5, 2);
        ctx.fillRect(1, -15, 5, 2);

        // Ears (Pointy)
        ctx.fillStyle = '#ffccbc';
        ctx.beginPath();
        ctx.moveTo(-8, -16);
        ctx.lineTo(-12, -18);
        ctx.lineTo(-8, -14);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(8, -16);
        ctx.lineTo(12, -18);
        ctx.lineTo(8, -14);
        ctx.fill();

        // Hat (Green)
        ctx.fillStyle = '#2e7d32';
        ctx.beginPath();
        ctx.moveTo(-10, -20);
        ctx.lineTo(10, -20);
        ctx.lineTo(0, -35);
        ctx.fill();

        // Hat Trim (Red)
        ctx.fillStyle = '#d32f2f';
        ctx.fillRect(-10, -22, 20, 4);

        ctx.restore();
    }
}
