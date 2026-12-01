class Level3 extends Phaser.Scene {
    constructor() {
        super({ key: 'Level3', active: false });
    }

    preload() {
        preloadCommonAssets(this);
    }

    create() {
        const worldWidth = 3100;
        const worldHeight = 720;

        setupWorldAndPlayer(this, worldWidth, worldHeight, (scene, platforms, coins) => {
            const platformPositions = [
                { x: 150, y: 480 },
                { x: 460, y: 400 },
                { x: 780, y: 320 },
                { x: 1100, y: 250 },
                { x: 1440, y: 370 },
                { x: 1780, y: 290 },
                { x: 2140, y: 400 },
                { x: 2500, y: 320 },
                { x: 2880, y: 420 }
            ];

            platformPositions.forEach(pos => {
                const p = platforms.create(pos.x, pos.y, 'platform');
                p.setScale(0.2);
                p.refreshBody();
            });

            const levelFlag = scene.physics.add.sprite(2880, 320, 'flag');
            levelFlag.setScale(0.2);
            levelFlag.body.setAllowGravity(false);
            scene.levelFlag = levelFlag;

            const coinPositions = [
                { x: 460, y: 340 },
                { x: 780, y: 260 },
                { x: 1100, y: 190 },
                { x: 1780, y: 230 },
                { x: 2500, y: 260 }
            ];

            coinPositions.forEach(pos => {
                const c = coins.create(pos.x, pos.y, 'coin');
                c.setScale(0.1);
                c.refreshBody();
            });
        });
    }

    update() {
        updatePlayer(this);
    }
}