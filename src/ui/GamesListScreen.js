// Games List Screen - Level 2 Navigation

import { getGamesByCategory, getCategoryById } from '../data/gameConfig.js';
import NavigationManager from './NavigationManager.js';

export default class GamesListScreen {
  constructor(container, categoryId) {
    this.container = container;
    this.categoryId = categoryId;
    this.category = getCategoryById(categoryId);
    this.games = getGamesByCategory(categoryId);
  }

  render() {
    this.container.innerHTML = `
      <div class="screen-container games-list-screen">
        <div class="screen-header">
          <button class="back-button">← 返回</button>
          <div class="header-content">
            <h1>${this.category.icon} ${this.category.name}</h1>
            <p>选择一个游戏开始</p>
          </div>
        </div>
        <div class="games-grid">
          ${this.renderGames()}
        </div>
      </div>
    `;

    this.attachEventListeners();
  }

  renderGames() {
    return this.games.map(game => `
      <div class="game-card" data-game-id="${game.id}" style="background: ${this.category.gradient}">
        <div class="game-icon">${game.icon}</div>
        <div class="game-info">
          <div class="game-name">${game.name}</div>
          <div class="game-description">${game.description}</div>
        </div>
      </div>
    `).join('');
  }

  attachEventListeners() {
    const backButton = this.container.querySelector('.back-button');
    backButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('Back button clicked - navigating to categories');
      NavigationManager.goBack();
    });
    
    backButton.addEventListener('touchend', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('Back button touched - navigating to categories');
      NavigationManager.goBack();
    });

    const gameCards = this.container.querySelectorAll('.game-card');
    gameCards.forEach(card => {
      card.addEventListener('click', () => {
        const gameId = card.dataset.gameId;
        NavigationManager.navigateTo('game', { 
          category: this.categoryId, 
          game: gameId 
        });
      });
    });
  }

  destroy() {
    // Clean up if needed
  }
}

