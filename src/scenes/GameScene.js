import Phaser from 'phaser';
import Grid from '../game/Grid.js';
import AudioManager from '../game/AudioManager.js';
import ScoreManager from '../game/ScoreManager.js';
import ParticleManager from '../game/ParticleManager.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    const { width, height } = this.cameras.main;

    // Create background
    this.createBackground();

    // Initialize managers
    this.audioManager = new AudioManager(this);
    this.scoreManager = new ScoreManager(this);
    this.particleManager = new ParticleManager(this);

    // Create grid
    this.grid = new Grid(this, {
      x: width / 2,
      y: height / 2 + 50,
      rows: 9,
      cols: 7,
      gemSize: 80
    });

    // Create UI
    this.createUI(width);

    // Start background music
    this.audioManager.playMusic();
  }

  createBackground() {
    const graphics = this.add.graphics();
    graphics.fillGradientStyle(0x0a0015, 0x0a0015, 0x1a0033, 0x1a0033, 1);
    graphics.fillRect(0, 0, 720, 1280);

    // Animated background stars
    for (let i = 0; i < 50; i++) {
      const x = Phaser.Math.Between(0, 720);
      const y = Phaser.Math.Between(0, 1280);
      const star = this.add.circle(x, y, 2, 0xffffff, 0.8);
      
      this.tweens.add({
        targets: star,
        alpha: 0.3,
        duration: Phaser.Math.Between(1000, 2000),
        yoyo: true,
        repeat: -1
      });
    }
  }

  createUI(width) {
    // Score display
    const scoreContainer = this.add.container(width / 2, 80);
    
    const scoreBg = this.add.rectangle(0, 0, 300, 80, 0x000000, 0.7);
    scoreBg.setStrokeStyle(3, 0xff00ff);
    
    this.scoreText = this.add.text(0, -10, '0', {
      fontSize: '48px',
      fontFamily: 'Arial Black',
      color: '#ffffff',
      stroke: '#ff00ff',
      strokeThickness: 4
    });
    this.scoreText.setOrigin(0.5);
    
    const scoreLabel = this.add.text(0, 20, 'SCORE', {
      fontSize: '20px',
      fontFamily: 'Arial',
      color: '#aaaaaa'
    });
    scoreLabel.setOrigin(0.5);
    
    scoreContainer.add([scoreBg, this.scoreText, scoreLabel]);

    // Moves counter
    const movesContainer = this.add.container(120, 180);
    
    this.movesText = this.add.text(0, 0, 'Moves: 30', {
      fontSize: '24px',
      fontFamily: 'Arial Black',
      color: '#ffffff'
    });
    this.movesText.setOrigin(0.5);
    
    movesContainer.add(this.movesText);

    // Subscribe to score updates
    this.scoreManager.on('scoreUpdate', (score) => {
      this.updateScore(score);
    });

    this.scoreManager.on('movesUpdate', (moves) => {
      this.movesText.setText(`Moves: ${moves}`);
    });

    this.scoreManager.on('gameOver', () => {
      this.gameOver();
    });
  }

  updateScore(score) {
    this.tweens.add({
      targets: this.scoreText,
      scale: 1.3,
      duration: 100,
      yoyo: true,
      onComplete: () => {
        this.scoreText.setText(score.toString());
      }
    });
  }

  gameOver() {
    const { width, height } = this.cameras.main;

    // Dim background
    const overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.8);
    
    // Game over panel
    const panel = this.add.container(width / 2, height / 2);
    
    const bg = this.add.rectangle(0, 0, 500, 400, 0x1a0033);
    bg.setStrokeStyle(4, 0xff00ff);
    
    const title = this.add.text(0, -120, 'GAME OVER', {
      fontSize: '64px',
      fontFamily: 'Arial Black',
      color: '#ffffff',
      stroke: '#ff00ff',
      strokeThickness: 6
    });
    title.setOrigin(0.5);
    
    const scoreText = this.add.text(0, -20, `Final Score: ${this.scoreManager.getScore()}`, {
      fontSize: '32px',
      fontFamily: 'Arial',
      color: '#ffffff'
    });
    scoreText.setOrigin(0.5);
    
    // Restart button
    const restartBtn = this.add.rectangle(0, 80, 250, 70, 0xff00ff);
    restartBtn.setStrokeStyle(3, 0xffffff);
    
    const restartText = this.add.text(0, 80, 'RESTART', {
      fontSize: '32px',
      fontFamily: 'Arial Black',
      color: '#ffffff'
    });
    restartText.setOrigin(0.5);
    
    restartBtn.setInteractive({ useHandCursor: true })
      .on('pointerdown', () => {
        this.scene.restart();
      });
    
    panel.add([bg, title, scoreText, restartBtn, restartText]);
    
    // Animate panel
    panel.setScale(0);
    this.tweens.add({
      targets: panel,
      scale: 1,
      duration: 300,
      ease: 'Back.easeOut'
    });
  }

  update() {
    if (this.grid) {
      this.grid.update();
    }
  }
}

