export class TileMap {
    constructor(game) {
        this.game = game;
        this.tileSize = 48;
        this.cols = 20;
        this.rows = 15;

        // 0: Floor, 1: Wall, 2: Desk (Obstacle)
        this.map = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 2, 0, 0, 2, 2, 0, 0, 0, 2, 2, 0, 0, 2, 2, 0, 0, 1],
            [1, 0, 2, 2, 0, 0, 2, 2, 0, 0, 0, 2, 2, 0, 0, 2, 2, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 2, 0, 0, 2, 2, 0, 0, 0, 2, 2, 0, 0, 2, 2, 0, 0, 1],
            [1, 0, 2, 2, 0, 0, 2, 2, 0, 0, 0, 2, 2, 0, 0, 2, 2, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
    }

    isSolid(x, y) {
        const col = Math.floor(x / this.tileSize);
        const row = Math.floor(y / this.tileSize);

        if (col < 0 || col >= this.cols || row < 0 || row >= this.rows) return true;
        return this.map[row][col] !== 0;
    }

    draw(ctx) {
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const tile = this.map[row][col];
                const x = col * this.tileSize;
                const y = row * this.tileSize;

                // --- Floor (Dark Wood Planks) ---
                ctx.fillStyle = '#5d4037'; // Base wood color
                ctx.fillRect(x, y, this.tileSize, this.tileSize);

                // Plank lines
                ctx.fillStyle = '#3e2723';
                ctx.fillRect(x, y + 11, this.tileSize, 2);
                ctx.fillRect(x, y + 23, this.tileSize, 2);
                ctx.fillRect(x, y + 35, this.tileSize, 2);

                // Vertical plank separators (staggered)
                if (row % 2 === 0) {
                    ctx.fillRect(x + 10, y, 2, 12);
                    ctx.fillRect(x + 30, y + 12, 2, 12);
                    ctx.fillRect(x + 15, y + 24, 2, 12);
                } else {
                    ctx.fillRect(x + 24, y, 2, 12);
                    ctx.fillRect(x + 8, y + 12, 2, 12);
                    ctx.fillRect(x + 35, y + 24, 2, 12);
                }

                // --- Wall (Office Grey/Blue with Baseboard) ---
                if (tile === 1) {
                    ctx.fillStyle = '#cfd8dc'; // Light grey wall
                    ctx.fillRect(x, y, this.tileSize, this.tileSize);

                    // Wall shading/texture
                    ctx.fillStyle = '#b0bec5';
                    ctx.fillRect(x, y, 4, this.tileSize);
                    ctx.fillRect(x + 44, y, 4, this.tileSize);

                    // Baseboard
                    ctx.fillStyle = '#546e7a'; // Darker blue-grey
                    ctx.fillRect(x, y + 36, this.tileSize, 12);
                    ctx.fillStyle = '#455a64'; // Baseboard trim
                    ctx.fillRect(x, y + 36, this.tileSize, 2);
                }

                // --- Desk (Wood with Computer) ---
                else if (tile === 2) {
                    // Desk Surface
                    ctx.fillStyle = '#8d6e63'; // Lighter wood
                    ctx.fillRect(x + 4, y + 12, 40, 32);
                    ctx.fillStyle = '#6d4c41'; // Shadow/Side
                    ctx.fillRect(x + 4, y + 40, 40, 4);

                    // Monitor Stand
                    ctx.fillStyle = '#212121';
                    ctx.fillRect(x + 20, y + 8, 8, 4);
                    ctx.fillRect(x + 16, y + 12, 16, 2);

                    // Monitor Screen
                    ctx.fillStyle = '#212121'; // Bezel
                    ctx.fillRect(x + 10, y - 4, 28, 18);
                    ctx.fillStyle = '#1a237e'; // Screen off/dark blue
                    ctx.fillRect(x + 12, y - 2, 24, 14);

                    // Code on screen (Green pixels)
                    ctx.fillStyle = '#00e676';
                    ctx.fillRect(x + 14, y, 4, 2);
                    ctx.fillRect(x + 20, y, 8, 2);
                    ctx.fillRect(x + 14, y + 4, 12, 2);
                    ctx.fillRect(x + 14, y + 8, 6, 2);
                }
            }
        }
    }
}
