export class DialogueSystem {
    constructor(game) {
        this.game = game;
        this.active = false;
        this.currentText = '';
        this.speaker = '';
        this.charIndex = 0;
        this.lastCharTime = 0;
        this.textSpeed = 30; // ms per char
    }

    startDialogue(speaker, text) {
        this.active = true;
        this.speaker = speaker;
        this.currentText = text;
        this.charIndex = 0;
        this.game.keys.e = false; // Prevent immediate skip
    }

    update(deltaTime) {
        if (!this.active) return;

        // Typewriter effect
        if (this.charIndex < this.currentText.length) {
            this.lastCharTime += deltaTime;
            if (this.lastCharTime > this.textSpeed) {
                this.charIndex++;
                this.lastCharTime = 0;
            }
        }

        // Close on interaction
        if (this.game.keys.e) {
            if (this.charIndex < this.currentText.length) {
                // Instant finish
                this.charIndex = this.currentText.length;
                this.game.keys.e = false;
            } else {
                // Close
                this.active = false;
                this.game.keys.e = false;
            }
        }
    }

    draw(ctx) {
        if (!this.active) return;

        const padding = 20;
        const height = 150;
        const y = this.game.canvas.height - height - padding;
        const x = padding;
        const width = this.game.canvas.width - (padding * 2);

        // Box background
        ctx.fillStyle = '#fff';
        ctx.fillRect(x, y, width, height);
        ctx.strokeStyle = '#8b4513'; // Brown border
        ctx.lineWidth = 4;
        ctx.strokeRect(x, y, width, height);

        // Speaker Name
        ctx.fillStyle = '#8b4513';
        ctx.font = 'bold 24px monospace';
        ctx.fillText(this.speaker, x + 20, y + 40);

        // Text
        ctx.fillStyle = '#000';
        ctx.font = '20px monospace';
        const textToShow = this.currentText.substring(0, this.charIndex);
        this.wrapText(ctx, textToShow, x + 20, y + 70, width - 40, 24);
    }

    wrapText(ctx, text, x, y, maxWidth, lineHeight) {
        const words = text.split(' ');
        let line = '';

        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + ' ';
            const metrics = ctx.measureText(testLine);
            const testWidth = metrics.width;
            if (testWidth > maxWidth && n > 0) {
                ctx.fillText(line, x, y);
                line = words[n] + ' ';
                y += lineHeight;
            }
            else {
                line = testLine;
            }
        }
        ctx.fillText(line, x, y);
    }
}
