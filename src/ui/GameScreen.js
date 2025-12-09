// Game Screen - Level 3 Navigation (Phaser Container)

import NavigationManager from './NavigationManager.js';
import { getGameById } from '../data/gameConfig.js';

export default class GameScreen {
  constructor(container, gameId) {
    this.container = container;
    this.gameId = gameId;
    this.game = getGameById(gameId);
    this.phaserGame = null;
  }

  render() {
    this.container.innerHTML = `
      <div class="screen-container game-screen">
        <div class="game-header">
          <button class="back-button">← 返回游戏列表</button>
          <div class="game-title">${this.game.icon} ${this.game.name}</div>
        </div>
        <div id="phaser-container"></div>
      </div>
    `;

    this.attachEventListeners();
    this.initPhaserGame();
  }

  attachEventListeners() {
    const backButton = this.container.querySelector('.back-button');
    backButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('Game back button clicked');
      this.destroy();
      NavigationManager.goBack();
    });
    
    backButton.addEventListener('touchend', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('Game back button touched');
      this.destroy();
      NavigationManager.goBack();
    });
  }

  async initPhaserGame() {
    // Dynamic import of the game scene
    try {
      const sceneModule = await import(`../games/${this.game.scene}.js`);
      const SceneClass = sceneModule.default;

      // Initialize Phaser game
      const config = {
        type: Phaser.AUTO,
        parent: 'phaser-container',
        width: window.innerWidth,
        height: window.innerHeight - 60, // Account for header
        backgroundColor: '#1a1a2e',
        scene: [SceneClass],
        scale: {
          mode: Phaser.Scale.RESIZE,
          autoCenter: Phaser.Scale.CENTER_BOTH
        }
      };

      this.phaserGame = new Phaser.Game(config);
    } catch (error) {
      console.error('Failed to load game scene:', error);
      this.container.querySelector('#phaser-container').innerHTML = `
        <div class="game-error">
          <h2>游戏加载失败</h2>
          <p>${error.message}</p>
        </div>
      `;
    }
  }

  destroy() {
    if (this.phaserGame) {
      this.phaserGame.destroy(true);
      this.phaserGame = null;
    }
  }
}

