class Level2 extends Phaser.Scene {
    constructor() {
        super({ key: 'Level2', active: false });
    }

    preload() {
        preloadCommonAssets(this);
    }

    create() {
        const worldWidth = 2650;
        const worldHeight = 720;

        setupWorldAndPlayer(this, worldWidth, worldHeight, (scene, platforms, coins) => {
            const platformPositions = [
                { x: 150, y: 480 },
                { x: 430, y: 410 },
                { x: 730, y: 330 },
                { x: 1050, y: 430 },
                { x: 1380, y: 360 },
                { x: 1720, y: 280 },
                { x: 2080, y: 390 },
                { x: 2450, y: 450 }
            ];

            platformPositions.forEach(pos => {
                const p = platforms.create(pos.x, pos.y, 'platform');
                p.setScale(0.2);
                p.refreshBody();
            });

            const levelFlag = scene.physics.add.sprite(2450, 350, 'flag');
            levelFlag.setScale(0.2);
            levelFlag.body.setAllowGravity(false);
            scene.levelFlag = levelFlag;

            const coinPositions = [
                { x: 430, y: 350 },
                { x: 730, y: 270 },
                { x: 1380, y: 300 },
                { x: 1720, y: 220 },
                { x: 2080, y: 330 }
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