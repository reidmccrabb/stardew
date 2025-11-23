import { Santa } from './Santa.js';
import { Elf } from './Elf.js';
import { TileMap } from './TileMap.js';
import { DialogueSystem } from './DialogueSystem.js';
import { Assets } from './Assets.js';
import { MusicSystem } from './MusicSystem.js';
import { Jukebox } from './Jukebox.js';
import { JukeboxUI } from './JukeboxUI.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.lastTime = 0;
        this.isRunning = false;

        this.assets = new Assets();
        this.tileMap = new TileMap(this);
        this.dialogueSystem = new DialogueSystem(this);
        this.musicSystem = new MusicSystem();
        this.jukeboxUI = new JukeboxUI(this);

        this.entities = [];
        this.player = new Santa(this);

        // Input state
        this.keys = {
            w: false, a: false, s: false, d: false,
            ArrowUp: false, ArrowLeft: false, ArrowDown: false, ArrowRight: false,
            e: false
        };
        this.keysJustPressed = {}; // Track keys pressed this frame
        this.prevKeys = { ...this.keys };
        this.mouse = { x: 0, y: 0, down: false };

        this.bindInput();
        this.initWorld();
    }

    initWorld() {
        // Add NPCs
        this.entities.push(new Elf(this, 300, 200, "Dev Dave", ["I'm refactoring the sleigh guidance system.", "It's full of spaghetti code!"]));
        this.entities.push(new Elf(this, 600, 300, "QA Quinn", ["Found another bug in the toy sorter.", "Why does it think a cat is a present?"]));
        this.entities.push(new Elf(this, 150, 400, "Ops Oliver", ["Server load is high this time of year.", "Did you try turning it off and on again?"]));

        // Add Jukebox
        this.entities.push(new Jukebox(this, 140, 100));
    }

    bindInput() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
            this.keysJustPressed[e.key] = true; // Register press
        });
        window.addEventListener('keyup', (e) => {
            if (this.keys.hasOwnProperty(e.key)) this.keys[e.key] = false;
        });
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });
        this.canvas.addEventListener('mousedown', () => this.mouse.down = true);
        this.canvas.addEventListener('mouseup', () => this.mouse.down = false);
    }

    async start() {
        await this.assets.load();
        this.isRunning = true;
        this.gameLoop(0);
    }

    stop() {
        this.isRunning = false;
    }

    update(deltaTime) {
        // If Jukebox UI is active, pause game updates (except music)
        if (this.jukeboxUI.active) {
            this.jukeboxUI.handleInput();
            this.keysJustPressed = {}; // Clear input
            return;
        }

        this.dialogueSystem.update(deltaTime);
        this.musicSystem.update(deltaTime);
        this.player.update(deltaTime);
        this.entities.forEach(e => e.update(deltaTime));

        // Store previous key state for single-press detection
        this.prevKeys = { ...this.keys };
        this.keysJustPressed = {}; // Clear frame presses
    }

    draw() {
        // Clear screen
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw World
        this.tileMap.draw(this.ctx);

        // Y-Sort Entities for depth
        const renderList = [this.player, ...this.entities];
        renderList.sort((a, b) => a.y - b.y);

        renderList.forEach(e => e.draw(this.ctx));

        // Draw UI
        this.dialogueSystem.draw(this.ctx);
        this.jukeboxUI.draw(this.ctx);
    }

    gameLoop(timestamp) {
        if (!this.isRunning) return;

        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        this.update(deltaTime);
        this.draw();

        requestAnimationFrame((t) => this.gameLoop(t));
    }
}
