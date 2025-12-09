// Base Scene - Common functionality for all game scenes

export default class BaseScene extends Phaser.Scene {
  constructor(key) {
    super(key);
  }

  preload() {
    // Common preload logic
  }

  create() {
    // Setup common elements
    this.setupBackground();
  }

  setupBackground() {
    // Create gradient background
    const graphics = this.add.graphics();
    graphics.fillGradientStyle(0x1a1a2e, 0x1a1a2e, 0x16213e, 0x16213e, 1);
    graphics.fillRect(0, 0, this.cameras.main.width, this.cameras.main.height);
  }

  createButton(x, y, text, callback, style = {}) {
    const defaultStyle = {
      fontSize: '24px',
      fontFamily: 'Arial, sans-serif',
      color: '#ffffff',
      backgroundColor: '#6366f1',
      padding: { x: 20, y: 10 },
      ...style
    };

    const button = this.add.text(x, y, text, defaultStyle)
      .setInteractive({ useHandCursor: true })
      .setOrigin(0.5);

    button.on('pointerdown', callback);
    button.on('pointerover', () => {
      button.setScale(1.05);
    });
    button.on('pointerout', () => {
      button.setScale(1);
    });

    return button;
  }

  createText(x, y, text, style = {}) {
    const defaultStyle = {
      fontSize: '32px',
      fontFamily: 'Arial, sans-serif',
      color: '#ffffff',
      ...style
    };

    return this.add.text(x, y, text, defaultStyle);
  }

  showSuccess(message, callback) {
    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    const overlay = this.add.rectangle(0, 0, this.cameras.main.width, this.cameras.main.height, 0x000000, 0.7)
      .setOrigin(0, 0);

    const successText = this.createText(centerX, centerY - 50, message, {
      fontSize: '48px',
      color: '#10b981'
    }).setOrigin(0.5);

    this.time.delayedCall(2000, () => {
      overlay.destroy();
      successText.destroy();
      if (callback) callback();
    });
  }
}

