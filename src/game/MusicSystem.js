export class MusicSystem {
    constructor() {
        this.currentSongIndex = 0;
        this.playlist = [
            {
                title: "White Christmas",
                artist: "Classic",
                src: "/white_christmas.mp3",
                color: "#1a237e", // Blue
                type: "holiday"
            },
            {
                title: "Famous",
                artist: "Kanye West",
                src: "/famous.mp3",
                color: "#ff6f00", // Orange
                type: "hiphop"
            },
            {
                title: "Hotline Bling",
                artist: "Drake",
                src: "/hotline_bling.mp3",
                color: "#f48fb1", // Pink
                type: "pop"
            },
            {
                title: "Last Night",
                artist: "Morgan Wallen",
                src: "/last_night.mp3",
                color: "#ffcc80", // Sunset
                type: "country"
            }
        ];
        this.audio = new Audio();
        this.isPlaying = false;

        // Handle song end
        this.audio.addEventListener('ended', () => {
            this.playNext();
        });

        // Handle errors (e.g. missing file)
        this.audio.addEventListener('error', (e) => {
            console.error(`Error playing ${this.playlist[this.currentSongIndex].title}:`, e);
            // Skip to next if file missing? Or just stop?
            // Let's stop to avoid infinite loop of errors
            this.stop();
        });
    }

    play(index) {
        if (index >= 0 && index < this.playlist.length) {
            this.currentSongIndex = index;
            const song = this.playlist[this.currentSongIndex];

            this.audio.src = song.src;
            this.audio.play().catch(e => console.log("Playback failed (user interaction needed?):", e));
            this.isPlaying = true;

            console.log(`Playing: ${song.title}`);
            return song;
        }
    }

    playNext() {
        const nextIndex = (this.currentSongIndex + 1) % this.playlist.length;
        return this.play(nextIndex);
    }

    stop() {
        this.audio.pause();
        this.audio.currentTime = 0;
        this.isPlaying = false;
    }

    update(deltaTime) {
        // No per-frame update needed for HTML Audio
    }

    getCurrentSong() {
        return this.playlist[this.currentSongIndex];
    }
}
