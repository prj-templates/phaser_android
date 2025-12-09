// Category Screen - Level 1 Navigation

import { CATEGORIES } from '../data/gameConfig.js';
import NavigationManager from './NavigationManager.js';

export default class CategoryScreen {
  constructor(container) {
    this.container = container;
  }

  render() {
    this.container.innerHTML = `
      <div class="screen-container categories-screen">
        <div class="screen-header">
          <h1>头脑大师</h1>
          <p>选择一个类别开始训练</p>
          <div class="settings-controls">
            <button class="music-toggle" id="music-toggle">
              🔊 音乐
            </button>
          </div>
        </div>
        <div class="categories-grid">
          ${this.renderCategories()}
        </div>
      </div>
    `;

    this.attachEventListeners();
    this.attachMusicToggle();
  }

  renderCategories() {
    return Object.values(CATEGORIES).map(category => `
      <div class="category-card" data-category="${category.id}" style="background: ${category.gradient}">
        <div class="category-icon">${category.icon}</div>
        <div class="category-name">${category.name}</div>
      </div>
    `).join('');
  }

  attachEventListeners() {
    const cards = this.container.querySelectorAll('.category-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const categoryId = card.dataset.category;
        NavigationManager.navigateTo('games', { category: categoryId });
      });
    });
  }

  attachMusicToggle() {
    const musicToggle = this.container.querySelector('#music-toggle');
    const musicEnabled = localStorage.getItem('musicEnabled') !== 'false';
    
    this.updateMusicButton(musicToggle, musicEnabled);

    musicToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const newState = !this.isMusicEnabled();
      localStorage.setItem('musicEnabled', newState);
      this.updateMusicButton(musicToggle, newState);
      
      if (newState) {
        this.playBackgroundMusic();
      } else {
        this.stopBackgroundMusic();
      }
    });

    // Auto-play if enabled
    if (musicEnabled) {
      setTimeout(() => this.playBackgroundMusic(), 500);
    }
  }

  isMusicEnabled() {
    return localStorage.getItem('musicEnabled') !== 'false';
  }

  updateMusicButton(button, enabled) {
    button.textContent = enabled ? '🔊 音乐' : '🔇 音乐';
    button.style.opacity = enabled ? '1' : '0.6';
  }

  playBackgroundMusic() {
    // Placeholder for background music
    console.log('🎵 Background music playing');
    // TODO: Implement actual audio playback
    // const audio = new Audio('/assets/music/background.mp3');
    // audio.loop = true;
    // audio.volume = 0.3;
    // audio.play();
  }

  stopBackgroundMusic() {
    console.log('🎵 Background music stopped');
    // TODO: Stop actual audio playback
  }

  destroy() {
    // Clean up if needed
  }
}

