import Phaser from 'phaser';

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    const { width, height } = this.cameras.main;

    // Background gradient effect
    this.createBackground();

    // Title with glow effect
    this.createTitle(width, height);

    // Start button
    this.createStartButton(width, height);

    // Create floating particles
    this.createParticles();
  }

  createBackground() {
    const graphics = this.add.graphics();
    graphics.fillGradientStyle(0x1a0033, 0x1a0033, 0x4a0e7a, 0x4a0e7a, 1);
    graphics.fillRect(0, 0, 720, 1280);
  }

  createTitle(width, height) {
    const title = this.add.text(width / 2, height / 3, 'GEM\nCRUSH', {
      fontSize: '120px',
      fontFamily: 'Arial Black',
      color: '#ffffff',
      align: 'center',
      stroke: '#ff00ff',
      strokeThickness: 8
    });
    title.setOrigin(0.5);

    // Pulsing animation
    this.tweens.add({
      targets: title,
      scale: { from: 1, to: 1.1 },
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }

  createStartButton(width, height) {
    const button = this.add.container(width / 2, height * 0.65);

    // Button background
    const bg = this.add.rectangle(0, 0, 300, 80, 0xff00ff);
    bg.setStrokeStyle(4, 0xffffff);

    // Button text
    const text = this.add.text(0, 0, 'START', {
      fontSize: '48px',
      fontFamily: 'Arial Black',
      color: '#ffffff'
    });
    text.setOrigin(0.5);

    button.add([bg, text]);

    // Make interactive
    bg.setInteractive({ useHandCursor: true })
      .on('pointerover', () => {
        bg.setFillStyle(0xff66ff);
        this.tweens.add({
          targets: button,
          scale: 1.1,
          duration: 100
        });
      })
      .on('pointerout', () => {
        bg.setFillStyle(0xff00ff);
        this.tweens.add({
          targets: button,
          scale: 1,
          duration: 100
        });
      })
      .on('pointerdown', () => {
        this.cameras.main.fade(500, 0, 0, 0);
        this.time.delayedCall(500, () => {
          this.scene.start('GameScene');
        });
      });
  }

  createParticles() {
    for (let i = 0; i < 20; i++) {
      const x = Phaser.Math.Between(0, 720);
      const y = Phaser.Math.Between(0, 1280);
      const size = Phaser.Math.Between(2, 6);
      
      const particle = this.add.circle(x, y, size, 0xffffff, 0.6);
      
      this.tweens.add({
        targets: particle,
        y: y - 100,
        alpha: 0,
        duration: Phaser.Math.Between(2000, 4000),
        repeat: -1,
        delay: Phaser.Math.Between(0, 2000)
      });
    }
  }
}

