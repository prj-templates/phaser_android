import Phaser from 'phaser';

export default class Gem extends Phaser.Events.EventEmitter {
  static TYPES = [
    { emoji: '💎', color: 0x00ffff, name: 'diamond' },   // Diamond
    { emoji: '🌟', color: 0xffff00, name: 'star' },      // Star
    { emoji: '❤️', color: 0xff0000, name: 'heart' },     // Heart
    { emoji: '🔥', color: 0xff4500, name: 'fire' },      // Fire
    { emoji: '🍀', color: 0x00ff00, name: 'clover' },    // Clover
    { emoji: '🌙', color: 0x9370db, name: 'moon' },      // Moon
  ];

  constructor(scene, x, y, size, row, col) {
    super();
    
    this.scene = scene;
    this.size = size;
    this.row = row;
    this.col = col;
    this.isSelected = false;
    
    // Random gem type
    this.randomizeType();
    
    // Create sprite
    this.createSprite(x, y);
  }

  randomizeType() {
    const typeIndex = Phaser.Math.Between(0, Gem.TYPES.length - 1);
    this.type = typeIndex;
    this.emoji = Gem.TYPES[typeIndex].emoji;
    this.color = Gem.TYPES[typeIndex].color;
    this.name = Gem.TYPES[typeIndex].name;
  }

  createSprite(x, y) {
    // Create emoji text as sprite
    this.sprite = this.scene.add.text(x, y, this.emoji, {
      fontSize: `${this.size * 0.8}px`,
      fontFamily: 'Arial'
    });
    this.sprite.setOrigin(0.5);
    this.sprite.setInteractive({ useHandCursor: true });
    
    // Add glow effect background
    this.createGlow();
    
    // Add click handler
    this.sprite.on('pointerdown', () => this.emit('selected'));
    
    // Hover effect
    this.sprite.on('pointerover', () => {
      this.scene.tweens.add({
        targets: this.sprite,
        scale: 1.1,
        duration: 100
      });
    });
    
    this.sprite.on('pointerout', () => {
      if (!this.isSelected) {
        this.scene.tweens.add({
          targets: this.sprite,
          scale: 1,
          duration: 100
        });
      }
    });
    
    // Idle animation
    this.scene.tweens.add({
      targets: this.sprite,
      angle: { from: -5, to: 5 },
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }

  createGlow() {
    // Create background circle for glow effect
    const glow = this.scene.add.circle(
      this.sprite.x,
      this.sprite.y,
      this.size * 0.35,
      this.color,
      0.4
    );
    glow.setDepth(-1);
    
    this.glowSprite = glow;
    
    // Pulsing glow animation
    this.scene.tweens.add({
      targets: glow,
      alpha: 0.7,
      scale: 1.15,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }

  select() {
    this.isSelected = true;
    this.scene.tweens.add({
      targets: [this.sprite, this.glowSprite],
      scale: 1.2,
      duration: 100
    });
  }

  deselect() {
    this.isSelected = false;
    this.scene.tweens.add({
      targets: [this.sprite, this.glowSprite],
      scale: 1,
      duration: 100
    });
  }

  moveTo(col, row, x, y) {
    this.col = col;
    this.row = row;
    
    return new Promise(resolve => {
      this.scene.tweens.add({
        targets: [this.sprite, this.glowSprite],
        x: x,
        y: y,
        duration: 300,
        ease: 'Cubic.easeOut',
        onComplete: resolve
      });
    });
  }

  destroy() {
    return new Promise(resolve => {
      this.scene.tweens.add({
        targets: [this.sprite, this.glowSprite],
        scale: 0,
        alpha: 0,
        angle: 180,
        duration: 300,
        ease: 'Back.easeIn',
        onComplete: () => {
          this.sprite.destroy();
          if (this.glowSprite) {
            this.glowSprite.destroy();
          }
          resolve();
        }
      });
    });
  }
}

