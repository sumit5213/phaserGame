
class MainScene extends Phaser.Scene {

    constructor() {
        super("MainScene");
    }

    preload() {
        // Generate player texture
        const playerGraphics = this.make.graphics({
            x: 0,
            y: 0,
            add: false
        });

        // White monster body
        playerGraphics.fillStyle(0xffffff);
        playerGraphics.fillRoundedRect(5, 5, 50, 50, 15);

        // Eyes
        playerGraphics.fillStyle(0x111111);
        playerGraphics.fillCircle(20, 22, 4);
        playerGraphics.fillCircle(40, 22, 4);

        // Mouth
        playerGraphics.lineStyle(3, 0x111111);
        playerGraphics.beginPath();
        playerGraphics.arc(30, 32, 9, 0, Math.PI);
        playerGraphics.strokePath();

        playerGraphics.generateTexture("player", 60, 60);
        playerGraphics.destroy();

        // Generate coin texture
        const coinGraphics = this.make.graphics({
            x: 0,
            y: 0,
            add: false
        });

        coinGraphics.fillStyle(0xffcc00);
        coinGraphics.fillCircle(20, 20, 18);

        coinGraphics.lineStyle(4, 0xff9900);
        coinGraphics.strokeCircle(20, 20, 15);

        coinGraphics.generateTexture("coin", 40, 40);
        coinGraphics.destroy();
    }

    create() {

        // Background
        this.cameras.main.setBackgroundColor("#3498db");

        // Score
        this.score = 0;

        this.scoreText = this.add.text(
            20,
            20,
            "Score: 0",
            {
                fontSize: "25px",
                color: "#ffffff",
                fontStyle: "bold"
            }
        );

        // Player
        this.player = this.physics.add.sprite(
            350,
            200,
            "player"
        );

        this.player.setCollideWorldBounds(true);
        this.player.setScale(0.8);

        // Coin
        this.coin = this.physics.add.sprite(
            500,
            250,
            "coin"
        );

        this.coin.setCollideWorldBounds(true);
        this.coin.body.setAllowGravity(false);

        // Keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();

        // Collision detection
        this.physics.add.overlap(
            this.player,
            this.coin,
            this.collectCoin,
            null,
            this
        );

        // Coin animation
        this.tweens.add({
            targets: this.coin,
            scale: 1.2,
            duration: 500,
            yoyo: true,
            repeat: -1
        });

    }

    update() {

        const speed = 220;

        // Reset velocity
        this.player.setVelocity(0);

        // Horizontal movement
        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-speed);
        }
        else if (this.cursors.right.isDown) {
            this.player.setVelocityX(speed);
        }

        // Vertical movement
        if (this.cursors.up.isDown) {
            this.player.setVelocityY(-speed);
        }
        else if (this.cursors.down.isDown) {
            this.player.setVelocityY(speed);
        }

        // Prevent faster diagonal movement
        this.player.body.velocity.normalize().scale(
            this.player.body.speed || speed
        );

    }

    collectCoin() {

        // Increase score
        this.score += 10;

        this.scoreText.setText(
            "Score: " + this.score
        );

        // Move coin to random position
        const x = Phaser.Math.Between(50, 650);
        const y = Phaser.Math.Between(70, 350);

        this.coin.setPosition(x, y);

        // Player growth animation
        this.tweens.add({
            targets: this.player,
            scale: 1.2,
            duration: 150,
            yoyo: true
        });

    }

}

// Game configuration
const config = {
    type: Phaser.AUTO,

    width: 700,
    height: 400,

    parent: "game",

    physics: {
        default: "arcade",
        arcade: {
            debug: false
        }
    },

    scene: MainScene
};

// Start game
const game = new Phaser.Game(config);
