class Level1 extends Phaser.Scene {
    constructor() {
        super({ key: 'Level1', active: false });
    }

    preload() {
        preloadCommonAssets(this);
    }

    create() {
        const worldWidth = 2100;
        const worldHeight = 720;

        setupWorldAndPlayer(this, worldWidth, worldHeight, (scene, platforms, coins) => {
            const platformPositions = [
                { x: 150, y: 450 },
                { x: 420, y: 500 },
                { x: 700, y: 470 },
                { x: 1000, y: 400 },
                { x: 1300, y: 330 },
                { x: 1600, y: 420 },
                { x: 1920, y: 480 }
            ];

            platformPositions.forEach(pos => {
                const p = platforms.create(pos.x, pos.y, 'platform');
                p.setScale(0.2);
                p.refreshBody();
            });

            const levelFlag = scene.physics.add.sprite(1920, 380, 'flag');
            levelFlag.setScale(0.2);
            levelFlag.body.setAllowGravity(false);
            scene.levelFlag = levelFlag;

            const coinPositions = [
                { x: 420, y: 440 },
                { x: 700, y: 410 },
                { x: 1000, y: 340 },
                { x: 1300, y: 270 }
            ];

            coinPositions.forEach(pos => {
                const c = coins.create(pos.x, pos.y, 'coin');
                c.setScale(0.1);
                c.refreshBody();
            });

            scene.enemies = scene.physics.add.group();

            const enemyPositions = [
                { x: 500, y: 400 },
                { x: 1200, y: 350 }
            ];

            enemyPositions.forEach(pos => {
                const enemy = scene.enemies.create(pos.x, pos.y, 'spielerTex');
                enemy.setScale(0.1);
                enemy.setCollideWorldBounds(true);
                enemy.setBounce(1);
                enemy.setVelocityX(100);
            });

            scene.physics.add.collider(scene.enemies, platforms);
        });

        scene.physics.add.overlap(player, scene.enemies, () => {
            gameOver(scene);
        });
    }

    update() {
        updatePlayer(this);
    }
}