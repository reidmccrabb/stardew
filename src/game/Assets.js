export class Assets {
    constructor() {
        this.images = {};
    }

    async load() {
        const imagePaths = {
            tileset: '/tileset.png',
            santa: '/santa.png',
            elf: '/elf.png'
        };

        const promises = Object.entries(imagePaths).map(([key, src]) => {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => {
                    console.log(`Loaded asset: ${key}`);
                    this.images[key] = img;
                    resolve();
                };
                img.onerror = (e) => {
                    console.error(`Failed to load asset: ${key}`, e);
                    reject(e);
                };
                img.src = src;
            });
        });

        await Promise.all(promises);
    }

    getImage(key) {
        return this.images[key];
    }
}
