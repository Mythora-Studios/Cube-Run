let selectedSkin = localStorage.getItem('selectedSkin');
if (selectedSkin === null) {
    selectedSkin = 1;
    localStorage.setItem('selectedSkin', selectedSkin);
} else {
    selectedSkin = Number(selectedSkin);
}

const startScren = document.getElementById('startScren');
const startGameButton = document.querySelector('.startGamme');
const Backbutton = document.getElementById("BackButton");
const gameContainer = document.getElementById('gameContainer');
const phaserStage = document.getElementById('phaserStage');
const activeLevelLabel = document.getElementById('activeLevelLabel');
const settingContainerBackButton = document.getElementById('BackButton2');
const settingContainer = document.getElementById('settingContainer');
const settingsButton = document.getElementById('openSettingsBtn');
const colorCubeText = document.getElementById('mainTitle');
const skinsButton = document.getElementById("openSkinsBtn");
const skinContainer = document.getElementById("skinContainer");
const skinContainerBackButton = document.getElementById("BackButton3");
const gameOverScreen = document.getElementById('gameOverScreen');
const resetButton = document.getElementById("restartButton");
const deathHomeButton = document.getElementById("deathHomeButton");
const devModeCheckbox = document.getElementById('devModeCheckbox');
const devSpeedInput = document.getElementById('devSpeed');
const devModeControls = document.getElementById('devModeControls');
const devFly = document.getElementById('devFly');
const finishScreen = document.getElementById("finishScreen");
const finishRestartButton = document.getElementById("finishRestartButton");
const finishHomeButton = document.getElementById("finishHomeButton");
const classicSkin = document.getElementById("classicSkin");
const greenSkin = document.getElementById("greenSkin");
const levelSelectScreen = document.getElementById('levelSelectScreen');
const level1Button = document.getElementById('level1Button');
const level2Button = document.getElementById('level2Button');
const level3Button = document.getElementById('level3Button');
const BackButton4 = document.getElementById('BackButton4');
const devInput = document.getElementById("devInput");
const devOutput = document.getElementById("devOutput");
const pinInput = document.getElementById("PIN");
const devPanel = document.getElementById("devPanel");

let speed = 160;
let devMode = false;
let player;
let isGameOver = false;
let isLevelFinished = false;
let isFlying = false;
let currentLevelKey = 'Level1';
let coinsP = 0;

const isMobile =
    navigator.maxTouchPoints > 0 ||
    window.matchMedia("(pointer: coarse)").matches;

document.getElementById("devSubmit").addEventListener("click", () => {
    devOutput.textContent = `Eingabe: ${devInput.value}`
});

document.getElementById("closeDevPanel").addEventListener("click", () => {
    devPanel.hidden = true;
    pinInput.value = "";
});


function fitStageToScreen() {
    if (!phaserStage) return;
    const scaleX = window.innerWidth / 1280;
    const scaleY = window.innerHeight / 720;
    const scale = Math.min(scaleX, scaleY);
    phaserStage.style.transform = `scale(${scale})`;
}

window.addEventListener('resize', fitStageToScreen);
fitStageToScreen();

classicSkin.addEventListener("click", () => {
    selectedSkin = 1;
    localStorage.setItem('selectedSkin', selectedSkin);
});

greenSkin.addEventListener("click", () => {
    selectedSkin = 2;
    localStorage.setItem('selectedSkin', selectedSkin);
});

const regler = document.getElementById("lautstärke");
const audioPlayer = document.getElementById("bg-music");

const playlist = [
    "assets/hinterfgrund.mp3",
    "assets/Song2.mp3",
    "assets/Song3.mp3",
    "assets/Song4.mp3",
    "assets/Song5.mp3"
];

const gespeicherteLautstaerke = localStorage.getItem('spielLautstaerke');
if (gespeicherteLautstaerke !== null) {
    const vol = parseFloat(gespeicherteLautstaerke);
    audioPlayer.volume = vol;
    regler.value = vol;
} else {
    audioPlayer.volume = 0.5;
    regler.value = 0.5;
}

function stopOtherLevels(targetKey) {
    if (!game || !game.scene) return;
    game.scene.scenes.forEach(scene => {
        if (scene.scene.key !== targetKey) {
            scene.scene.stop();
        }
    });
}

function resetCoinCounter() {
    coinsP = 0;
    const coinEl = document.getElementById('coinCount');
    if (coinEl) {
        coinEl.textContent = '0';
    }
}

function updateLevelLabel(levelKey) {
    if (!activeLevelLabel) return;
    if (levelKey === 'Level1') activeLevelLabel.textContent = 'Level 1';
    else if (levelKey === 'Level2') activeLevelLabel.textContent = 'Level 2';
    else if (levelKey === 'Level3') activeLevelLabel.textContent = 'Level 3';
    else activeLevelLabel.textContent = levelKey;
}

function startLevel(levelKey) {
    currentLevelKey = levelKey;
    isGameOver = false;
    isLevelFinished = false;
    resetCoinCounter();
    updateLevelLabel(levelKey);
    fitStageToScreen();

    gameOverScreen.style.display = 'none';
    finishScreen.style.display = 'none';
    startScren.style.display = 'none';
    colorCubeText.style.display = 'none';
    levelSelectScreen.style.display = 'none';
    gameContainer.classList.add('aktiv');

    stopOtherLevels(levelKey);

    if (game.scene.isActive(levelKey)) {
        game.scene.getScene(levelKey).scene.restart();
    } else {
        game.scene.start(levelKey);
    }
}

function returnToHome() {
    isGameOver = false;
    isLevelFinished = false;
    stopOtherLevels(null);
    game.scene.scenes.forEach(scene => scene.scene.stop());

    gameOverScreen.style.display = 'none';
    finishScreen.style.display = 'none';
    levelSelectScreen.style.display = 'none';
    settingContainer.style.display = 'none';
    skinContainer.style.display = 'none';
    gameContainer.classList.remove('aktiv');

    startScren.style.display = 'flex';
    colorCubeText.style.display = 'block';
}

startGameButton.addEventListener('click', () => {
    startScren.style.display = 'none';
    colorCubeText.style.display = 'none';
    levelSelectScreen.style.display = 'flex';
});

BackButton4.addEventListener('click', () => {
    startScren.style.display = 'flex';
    colorCubeText.style.display = 'block';
    levelSelectScreen.style.display = 'none';
});

level1Button.addEventListener('click', () => startLevel('Level1'));
level2Button.addEventListener('click', () => startLevel('Level2'));
level3Button.addEventListener('click', () => startLevel('Level3'));

Backbutton.addEventListener('click', () => {
    returnToHome();
});

settingsButton.addEventListener("click", () => {
    startScren.style.display = 'none';
    colorCubeText.style.display = 'none';
    settingContainer.style.display = 'flex';
});

settingContainerBackButton.addEventListener("click", () => {
    startScren.style.display = 'flex';
    colorCubeText.style.display = 'block';
    settingContainer.style.display = 'none';
});

skinsButton.addEventListener("click", () => {
    startScren.style.display = 'none';
    colorCubeText.style.display = 'none';
    skinContainer.style.display = 'flex';
});

skinContainerBackButton.addEventListener("click", () => {
    startScren.style.display = "flex";
    colorCubeText.style.display = "block";
    skinContainer.style.display = "none";
});

resetButton.addEventListener("click", () => {
    startLevel(currentLevelKey);
});

finishRestartButton.addEventListener("click", () => {
    startLevel(currentLevelKey);
});

deathHomeButton.addEventListener("click", () => {
    returnToHome();
});

finishHomeButton.addEventListener("click", () => {
    returnToHome();
});

devModeCheckbox.addEventListener("change", (e) => {
    devMode = e.target.checked;
    if (devMode) {
        devModeControls.style.display = "block";
        const speedValue = parseFloat(devSpeedInput.value);
        if (!isNaN(speedValue)) {
            speed = speedValue;
        }
    } else {
        devModeControls.style.display = "none";
        speed = 160;
    }
});

devSpeedInput.addEventListener("input", (e) => {
    const speedValue = parseFloat(e.target.value);
    if (!isNaN(speedValue) && devMode) {
        speed = speedValue;
    }
});

devFly.addEventListener("change", (e) => {
    isFlying = e.target.checked;
    if (player && player.body) {
        player.body.allowGravity = !(devMode && isFlying);
    }
});

function setupNextSong() {
    const randomIndex = Math.floor(Math.random() * playlist.length);
    audioPlayer.src = playlist[randomIndex];
    audioPlayer.volume = parseFloat(regler.value);
}

function playMusic() {
    if (!audioPlayer.src) {
        setupNextSong();
    }
    audioPlayer.play().catch(e => console.log("Autoplay blockiert:", e));
}

audioPlayer.addEventListener("ended", () => {
    setupNextSong();
    audioPlayer.play();
});

window.addEventListener("click", () => {
    playMusic();
}, { once: true });

regler.addEventListener("input", (event) => {
    const aktuellerWert = event.target.value;
    audioPlayer.volume = parseFloat(aktuellerWert);
    localStorage.setItem('spielLautstaerke', aktuellerWert);
});

function enterPIN() {
    if (pinInput.value === "1711") {
        devPanel.hidden = false;
    } else {
        devPanel.hidden = true;
    }
}

pinInput.addEventListener("input", enterPIN);

function collectCoin(player, coin) {
    coin.disableBody(true, true);
    coinsP++;
    document.getElementById('coinCount').textContent = coinsP;
}

function preloadCommonAssets(scene) {
    scene.load.on('loaderror', (file) => {
        console.warn('Asset konnte nicht geladen werden:', file.key, file.url);
    });

    scene.load.image('spielerTex', 'assets/spielerSkin.png');
    scene.load.image('greenSkinTex', 'assets/greenSkin.png');
    scene.load.image('platform', 'assets/Platform.png');
    scene.load.image('background', 'assets/background.png');
    scene.load.image('coin', 'assets/coin.png');
    scene.load.image('flag', 'assets/flag.png');
    scene.load.image('buttonLeft', 'assets/right.png');
    scene.load.image('buttonRight', 'assets/left.png');
    scene.load.image('buttonJump', 'assets/jump.png');
}

function createFallbackTextures(scene) {
    if (!scene.textures.exists('spielerTex')) {
        const g = scene.add.graphics();
        g.fillStyle(0x00ffff, 1);
        g.fillRect(0, 0, 48, 48);
        g.generateTexture('spielerTex', 48, 48);
        g.destroy();
    }

    if (!scene.textures.exists('greenSkinTex')) {
        const g = scene.add.graphics();
        g.fillStyle(0x00ff00, 1);
        g.fillRect(0, 0, 48, 48);
        g.generateTexture('greenSkinTex', 48, 48);
        g.destroy();
    }

    if (!scene.textures.exists('platform')) {
        const g = scene.add.graphics();
        g.fillStyle(0x8b4513, 1);
        g.fillRect(0, 0, 220, 40);
        g.generateTexture('platform', 220, 40);
        g.destroy();
    }

    if (!scene.textures.exists('coin')) {
        const g = scene.add.graphics();
        g.fillStyle(0xffde59, 1);
        g.fillCircle(20, 20, 18);
        g.generateTexture('coin', 40, 40);
        g.destroy();
    }

    if (!scene.textures.exists('flag')) {
        const g = scene.add.graphics();
        g.fillStyle(0xff0055, 1);
        g.fillRect(0, 0, 50, 80);
        g.generateTexture('flag', 50, 80);
        g.destroy();
    }
}

function setupWorldAndPlayer(scene, worldWidth, worldHeight, buildLevelCallback) {
    createFallbackTextures(scene);

    scene.cameras.main.setBackgroundColor('#1e90ff');
    scene.physics.world.setBounds(0, 0, worldWidth, worldHeight);

    scene.add.rectangle(0, 0, worldWidth, worldHeight, 0x1e90ff).setOrigin(0, 0);

    if (scene.textures.exists('background')) {
        const bgTex = scene.textures.get('background').getSourceImage();
        if (bgTex && bgTex.width > 0 && bgTex.height > 0) {
            const background = scene.add.image(0, 0, 'background').setOrigin(0, 0);
            background.setDisplaySize(worldWidth, worldHeight);
        }
    }

    scene.physics.world.setBoundsCollision(true, true, true, false);

    const platforms = scene.physics.add.staticGroup();
    const coins = scene.physics.add.staticGroup();
    scene.levelFlag = null;

    buildLevelCallback(scene, platforms, coins);

    const skinKey = selectedSkin === 2 ? 'greenSkinTex' : 'spielerTex';
    player = scene.physics.add.sprite(150, 320, skinKey);
    player.setCollideWorldBounds(true);

    const pTex = scene.textures.get(skinKey).getSourceImage();
    if (pTex && pTex.width > 120) {
        player.setScale(0.05);
    } else {
        player.setScale(1);
    }

    player.body.updateFromGameObject();
    player.health = 100;

    if (devMode && isFlying) {
        player.body.allowGravity = false;
    }

    scene.physics.add.collider(player, platforms);

    if (scene.levelFlag) {
        scene.physics.add.collider(player, scene.levelFlag, () => {
            if (isGameOver || isLevelFinished) return;
            isLevelFinished = true;
            gameContainer.classList.remove('aktiv');
            scene.scene.pause();
            finishScreen.style.display = 'flex';
        });
    }

    scene.physics.add.overlap(player, coins, collectCoin, null, scene);
    scene.physics.add.collider(coins, platforms);

    scene.cursors = scene.input.keyboard.createCursorKeys();
    scene.keys = scene.input.keyboard.addKeys({
        left: Phaser.Input.Keyboard.KeyCodes.A,
        right: Phaser.Input.Keyboard.KeyCodes.D,
        up: Phaser.Input.Keyboard.KeyCodes.W,
        down: Phaser.Input.Keyboard.KeyCodes.S,
        jump: Phaser.Input.Keyboard.KeyCodes.SPACE
    });

    scene.moveLeft = false;
    scene.moveRight = false;
    scene.jump = false;

    if (isMobile) {
        const buttonLeft = scene.add.image(1, 500, 'buttonLeft').setOrigin(0, 0).setScrollFactor(0).setScale(2).setInteractive();
        buttonLeft.on('pointerdown', () => { scene.moveLeft = true; });
        buttonLeft.on('pointerup', () => { scene.moveLeft = false; });
        buttonLeft.on('pointerout', () => { scene.moveLeft = false; });

        const buttonRight = scene.add.image(200, 500, 'buttonRight').setOrigin(0, 0).setScrollFactor(0).setScale(2).setInteractive();
        buttonRight.on('pointerdown', () => { scene.moveRight = true; });
        buttonRight.on('pointerup', () => { scene.moveRight = false; });
        buttonRight.on('pointerout', () => { scene.moveRight = false; });

        const buttonJump = scene.add.image(900, 500, 'buttonJump').setOrigin(0, 0).setScrollFactor(0).setScale(2).setInteractive();
        buttonJump.on('pointerdown', () => { scene.jump = true; });
        buttonJump.on('pointerup', () => { scene.jump = false; });
        buttonJump.on('pointerout', () => { scene.jump = false; });
    }

    scene.cameras.main.setBounds(0, 0, worldWidth, worldHeight);
    scene.cameras.main.startFollow(player, true, 0.1, 0.1);
}

function updatePlayer(scene) {
    if (isGameOver || isLevelFinished || !player || !player.body || !scene.keys || !scene.cursors || !gameContainer.classList.contains('aktiv')) {
        return;
    }

    if (scene.keys.left.isDown || scene.cursors.left.isDown || scene.moveLeft) {
        player.setVelocityX(-speed);
        player.flipX = true;
    } else if (scene.keys.right.isDown || scene.cursors.right.isDown || scene.moveRight) {
        player.setVelocityX(speed);
        player.flipX = false;
    } else {
        player.setVelocityX(0);
    }

    if (devMode && isFlying) {
        player.body.allowGravity = false;

        if (scene.keys.up.isDown || scene.cursors.up.isDown || scene.keys.jump.isDown || scene.jump) {
            player.setVelocityY(-speed);
        } else if (scene.keys.down.isDown || scene.cursors.down.isDown) {
            player.setVelocityY(speed);
        } else {
            player.setVelocityY(0);
        }
    } else {
        player.body.allowGravity = true;

        if ((scene.keys.jump.isDown || scene.keys.up.isDown || scene.cursors.up.isDown || scene.jump) && player.body.touching.down) {
            player.setVelocityY(-330);
        }
    }

    if (player.y > 760) {
        gameOver(scene);
    }
}

function gameOver(scene) {
    if (isGameOver || isLevelFinished) return;
    isGameOver = true;
    scene.physics.pause();
    player.setTint(0xff0000);
    gameOverScreen.style.display = 'flex';
}

if (window.innerWidth < 800) {
    alert("Bitte benutze einen größeren Bildschirm für ein besseres Spielerlebnis.");
}

const config = {
    type: Phaser.CANVAS,
    parent: 'phaserStage',
    width: 1280,
    height: 720,
    input: {
        activePointers: 4
    },
    scale: {
        mode: Phaser.Scale.NONE
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 500 },
            debug: false
        }
    },
    scene: [Level1, Level2, Level3]
};

const game = new Phaser.Game(config);