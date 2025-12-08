import Phaser from 'phaser';
import { Motion } from '@capacitor/motion';

export default class MotionSensorGameModule {
  constructor() {
    this.icon = '🎮';
    this.title = 'Motion Sensor Game';
    this.description = 'Tilt your device to move the ball to the target';
    this.game = null;
    this.gameStarted = false;
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card game-card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="startGame">
          🎮 Start Game
        </button>
      </div>
      <div style="margin-top: 12px; padding: 12px; background: rgba(0,0,0,0.3); border-radius: 8px; font-size: 0.85rem; color: var(--text-secondary);">
        💡 Game will open in fullscreen mode
      </div>
    `;
    
    card.querySelector('[data-action="startGame"]').addEventListener('click', () => this.startGame());
    
    return card;
  }
  
  async startGame() {
    if (this.gameStarted) return;
    
    try {
      // Create fullscreen game overlay
      this.createGameOverlay();
      this.gameStarted = true;
      this.initPhaserGame();
      
    } catch (error) {
      alert('Motion sensor error: ' + error.message);
      this.closeGameOverlay();
    }
  }
  
  createGameOverlay() {
    // Create overlay element
    const overlay = document.createElement('div');
    overlay.id = 'game-overlay';
    overlay.className = 'game-overlay';
    overlay.innerHTML = `
      <div class="game-overlay-header">
        <div class="game-info-bar">
          <span>🎯 Score: <strong id="game-score">0</strong></span>
          <span>📊 Level: <strong id="game-level">1</strong></span>
          <span>⏱️ Time: <strong id="game-time">0</strong>s</span>
        </div>
        <button class="game-exit-btn" id="game-exit-btn">
          ✕ Exit
        </button>
      </div>
      <div class="game-overlay-content">
        <div id="phaser-game-container"></div>
      </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Add exit button handler
    document.getElementById('game-exit-btn').addEventListener('click', () => {
      if (confirm('Are you sure you want to exit the game?')) {
        this.stopGame();
      }
    });
    
    // Prevent body scroll when overlay is open
    document.body.style.overflow = 'hidden';
  }
  
  closeGameOverlay() {
    const overlay = document.getElementById('game-overlay');
    if (overlay) {
      overlay.remove();
    }
    document.body.style.overflow = '';
    this.gameStarted = false;
  }
  
  stopGame() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    
    if (this.gameState && this.gameState.motionListener) {
      this.gameState.motionListener.remove();
      this.gameState.motionListener = null;
    }
    
    if (this.game) {
      this.game.destroy(true);
      this.game = null;
    }
    
    this.closeGameOverlay();
  }
  
  initPhaserGame() {
    // Calculate game size based on screen size
    const gameWidth = Math.min(450, window.innerWidth - 40);
    const gameHeight = Math.min(650, window.innerHeight - 120);
    
    const config = {
      type: Phaser.AUTO,
      width: gameWidth,
      height: gameHeight,
      parent: 'phaser-game-container',
      backgroundColor: '#0f172a',
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 0 },
          debug: false
        }
      },
      scene: {
        create: this.createGameScene.bind(this),
        update: this.updateGameScene.bind(this)
      }
    };
    
    this.game = new Phaser.Game(config);
  }
  
  async createGameScene() {
    const scene = this.game.scene.scenes[0];
    const centerX = scene.cameras.main.centerX;
    const centerY = scene.cameras.main.centerY;
    
    // Game state
    this.gameState = {
      score: 0,
      level: 1,
      startTime: Date.now(),
      motionListener: null,
      acceleration: { x: 0, y: 0 }
    };
    
    // Create ball
    this.ball = scene.add.circle(centerX, centerY, 15, 0x6366f1);
    scene.physics.add.existing(this.ball);
    this.ball.body.setCollideWorldBounds(true);
    this.ball.body.setBounce(0.3);
    this.ball.body.setDamping(true);
    this.ball.body.setDrag(0.95);
    
    // Create target
    this.createNewTarget(scene);
    
    // Create obstacles
    this.obstacles = scene.physics.add.staticGroup();
    this.createObstacles(scene);
    
    // Add collision detection
    scene.physics.add.overlap(this.ball, this.target, () => this.hitTarget(scene), null, this);
    scene.physics.add.collider(this.ball, this.obstacles);
    
    // Add instructions text
    this.instructionText = scene.add.text(
      scene.cameras.main.centerX,
      30,
      'Tilt device to move ball to target!',
      {
        fontSize: '16px',
        color: '#cbd5e1',
        align: 'center'
      }
    ).setOrigin(0.5);
    
    // Start motion sensor
    this.startMotionSensor();
    
    // Update timer
    this.timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - this.gameState.startTime) / 1000);
      document.getElementById('game-time').textContent = elapsed;
    }, 1000);
  }
  
  createNewTarget(scene) {
    if (this.target) {
      this.target.destroy();
    }
    
    // Random position for target, avoiding edges
    const x = Phaser.Math.Between(50, scene.cameras.main.width - 50);
    const y = Phaser.Math.Between(50, scene.cameras.main.height - 50);
    
    this.target = scene.add.circle(x, y, 20, 0x10b981);
    scene.physics.add.existing(this.target, true);
    
    // Add pulsing animation
    scene.tweens.add({
      targets: this.target,
      scale: { from: 1, to: 1.3 },
      duration: 800,
      yoyo: true,
      repeat: -1
    });
  }
  
  createObstacles(scene) {
    this.obstacles.clear(true, true);
    
    const numObstacles = 2 + this.gameState.level;
    
    for (let i = 0; i < Math.min(numObstacles, 8); i++) {
      const width = Phaser.Math.Between(40, 80);
      const height = Phaser.Math.Between(10, 20);
      const x = Phaser.Math.Between(width / 2, scene.cameras.main.width - width / 2);
      const y = Phaser.Math.Between(height / 2, scene.cameras.main.height - height / 2);
      
      const obstacle = scene.add.rectangle(x, y, width, height, 0xef4444);
      this.obstacles.add(obstacle);
    }
  }
  
  async startMotionSensor() {
    try {
      this.gameState.motionListener = await Motion.addListener('accel', (event) => {
        // Capacitor motion API provides acceleration data
        // Invert and scale for game control
        this.gameState.acceleration.x = -event.accelerationIncludingGravity.x * 30;
        this.gameState.acceleration.y = event.accelerationIncludingGravity.y * 30;
      });
    } catch (error) {
      console.error('Motion sensor error:', error);
    }
  }
  
  updateGameScene() {
    if (!this.ball || !this.ball.body) return;
    
    // Apply acceleration from motion sensor
    this.ball.body.setVelocity(
      this.gameState.acceleration.x,
      this.gameState.acceleration.y
    );
  }
  
  hitTarget(scene) {
    // Increase score
    this.gameState.score += 10 * this.gameState.level;
    document.getElementById('game-score').textContent = this.gameState.score;
    
    // Play success effect
    scene.cameras.main.flash(200, 16, 185, 129);
    
    // Check for level up (every 3 targets)
    if (this.gameState.score % 30 === 0) {
      this.gameState.level++;
      document.getElementById('game-level').textContent = this.gameState.level;
      this.createObstacles(scene);
    }
    
    // Create new target
    this.createNewTarget(scene);
    
    // Reset ball position to center
    const centerX = scene.cameras.main.centerX;
    const centerY = scene.cameras.main.centerY;
    this.ball.setPosition(centerX, centerY);
    this.ball.body.setVelocity(0, 0);
  }
  
  destroy() {
    this.stopGame();
  }
}

