export class JukeboxUI {
    constructor(game) {
        this.game = game;
        this.active = false;
        this.selectedIndex = 0;
    }

    toggle() {
        this.active = !this.active;
        // Reset selection when opening
        if (this.active) {
            this.selectedIndex = this.game.musicSystem.currentSongIndex;
        }
    }

    handleInput() {
        if (!this.active) return;

        const keys = this.game.keysJustPressed;

        if (keys.w || keys.ArrowUp) {
            this.selectedIndex = (this.selectedIndex - 1 + 4) % 4;
        }
        if (keys.s || keys.ArrowDown) {
            this.selectedIndex = (this.selectedIndex + 1) % 4;
        }
        if (keys.e || keys.Enter) {
            this.game.musicSystem.play(this.selectedIndex);
            // Optional: Close UI on select? Or keep open?
            // Let's keep open to let them browse
        }
        if (keys.Escape) {
            this.active = false;
        }
    }

    draw(ctx) {
        if (!this.active) return;

        const width = 600;
        const height = 400;
        const x = (this.game.canvas.width - width) / 2;
        const y = (this.game.canvas.height - height) / 2;

        // Background (Jukebox Glass/Neon style)
        ctx.fillStyle = 'rgba(20, 20, 30, 0.95)';
        ctx.fillRect(x, y, width, height);

        // Border
        ctx.strokeStyle = '#ffb300';
        ctx.lineWidth = 4;
        ctx.strokeRect(x, y, width, height);

        // Header
        ctx.fillStyle = '#ffb300';
        ctx.font = '24px "Courier New"';
        ctx.textAlign = 'center';
        ctx.fillText("JUKEBOX SELECT", x + width / 2, y + 40);

        // Song List
        const songs = this.game.musicSystem.playlist;

        songs.forEach((song, index) => {
            const itemY = y + 80 + (index * 70);
            const isSelected = index === this.selectedIndex;

            // Selection Highlight
            if (isSelected) {
                ctx.fillStyle = 'rgba(255, 179, 0, 0.2)';
                ctx.fillRect(x + 20, itemY, width - 40, 60);
                ctx.strokeStyle = '#ffb300';
                ctx.lineWidth = 2;
                ctx.strokeRect(x + 20, itemY, width - 40, 60);
            }

            // Draw Album Cover (Procedural)
            this.drawAlbumCover(ctx, x + 30, itemY + 5, song.type);

            // Text
            ctx.textAlign = 'left';
            ctx.font = isSelected ? 'bold 20px "Courier New"' : '20px "Courier New"';
            ctx.fillStyle = isSelected ? '#ffffff' : '#aaaaaa';
            ctx.fillText(song.title, x + 90, itemY + 25);

            ctx.font = '14px "Courier New"';
            ctx.fillStyle = isSelected ? '#dddddd' : '#888888';
            ctx.fillText(song.artist, x + 90, itemY + 45);

            // Now Playing Indicator
            if (this.game.musicSystem.currentSongIndex === index && this.game.musicSystem.isPlaying) {
                ctx.fillStyle = '#00e676';
                ctx.fillText("♫ PLAYING", x + width - 120, itemY + 35);
            }
        });

        // Instructions
        ctx.textAlign = 'center';
        ctx.fillStyle = '#888888';
        ctx.font = '14px "Courier New"';
        ctx.fillText("[W/S] Navigate  [E] Play  [ESC] Close", x + width / 2, y + height - 20);
    }

    drawAlbumCover(ctx, x, y, type) {
        const size = 50;
        ctx.save();
        ctx.translate(x, y);

        // Base
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, size, size);

        if (type === 'holiday') {
            // White Christmas (Tree)
            ctx.fillStyle = '#1a237e'; // Night sky
            ctx.fillRect(0, 0, size, size);
            // Tree
            ctx.fillStyle = '#2e7d32';
            ctx.beginPath();
            ctx.moveTo(25, 5);
            ctx.lineTo(45, 45);
            ctx.lineTo(5, 45);
            ctx.fill();
            // Snow
            ctx.fillStyle = '#fff';
            ctx.fillRect(10, 10, 2, 2);
            ctx.fillRect(30, 20, 2, 2);
            ctx.fillRect(40, 10, 2, 2);
        }
        else if (type === 'hiphop') {
            // Famous (Orange/Text)
            ctx.fillStyle = '#ff6f00'; // Orange
            ctx.fillRect(0, 0, size, size);
            // Text lines
            ctx.fillStyle = '#000';
            ctx.fillRect(5, 15, 40, 4);
            ctx.fillRect(5, 25, 30, 4);
            ctx.fillRect(5, 35, 35, 4);
        }
        else if (type === 'pop') {
            // Hotline Bling (Pink/Silhouette)
            const grad = ctx.createLinearGradient(0, 0, 0, size);
            grad.addColorStop(0, '#f48fb1');
            grad.addColorStop(1, '#ffcc80');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, size, size);
            // Silhouette
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(25, 20, 8, 0, Math.PI * 2); // Head
            ctx.fill();
            ctx.fillRect(15, 30, 20, 20); // Body
        }
        else if (type === 'country') {
            // Last Night (Sunset/Guitar)
            ctx.fillStyle = '#ffcc80'; // Sunset
            ctx.fillRect(0, 0, size, size);
            ctx.fillStyle = '#d84315'; // Sun
            ctx.beginPath();
            ctx.arc(25, 40, 15, Math.PI, 0);
            ctx.fill();
            // Guitar neck
            ctx.fillStyle = '#3e2723';
            ctx.fillRect(22, 5, 6, 45);
        }

        // Border
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.strokeRect(0, 0, size, size);

        ctx.restore();
    }
}
