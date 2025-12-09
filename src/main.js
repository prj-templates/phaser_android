// Main Application Entry Point

import NavigationManager from './ui/NavigationManager.js';
import CategoryScreen from './ui/CategoryScreen.js';
import GamesListScreen from './ui/GamesListScreen.js';
import GameScreen from './ui/GameScreen.js';

class BrainTrainingApp {
  constructor() {
    this.appContainer = document.getElementById('app-container');
    this.currentScreenComponent = null;
    
    this.init();
  }

  init() {
    // Show loading state
    this.showLoading();

    // Try to lock to landscape orientation (if supported)
    this.setLandscapeOrientation();

    // Listen to navigation changes
    NavigationManager.onNavigate((state) => {
      this.renderScreen(state);
    });

    // Small delay to ensure smooth initial load
    setTimeout(() => {
      this.hideLoading();
      // Start with categories screen
      NavigationManager.navigateTo('categories');
    }, 500);
  }

  async setLandscapeOrientation() {
    try {
      // Try to lock orientation in Capacitor/Cordova environment
      if (typeof window.Capacitor !== 'undefined') {
        try {
          const { ScreenOrientation } = await import('@capacitor/screen-orientation');
          await ScreenOrientation.lock({ orientation: 'landscape' });
          console.log('✓ Landscape orientation locked (Capacitor)');
        } catch (err) {
          console.log('⚠ Capacitor orientation lock failed:', err.message);
        }
      } else if (screen.orientation && typeof screen.orientation.lock === 'function') {
        // Web API
        await screen.orientation.lock('landscape');
        console.log('✓ Landscape orientation locked (Web API)');
      } else {
        console.log('⚠ Orientation lock not available');
      }
    } catch (error) {
      // Orientation lock not supported or failed, that's okay
      console.log('⚠ Orientation lock error:', error.message);
    }
  }

  showLoading() {
    this.appContainer.innerHTML = `
      <div class="loading-screen">
        <div class="loading-content">
          <div class="loading-spinner">🧠</div>
          <h2>头脑大师</h2>
          <p>加载中...</p>
        </div>
      </div>
    `;
  }

  hideLoading() {
    const loadingScreen = this.appContainer.querySelector('.loading-screen');
    if (loadingScreen) {
      loadingScreen.style.opacity = '0';
      setTimeout(() => {
        loadingScreen.remove();
      }, 300);
    }
  }

  async renderScreen(state) {
    // Add fade effect
    this.appContainer.style.opacity = '0.8';

    // Destroy previous screen component
    if (this.currentScreenComponent && this.currentScreenComponent.destroy) {
      this.currentScreenComponent.destroy();
    }

    // Clear container
    this.appContainer.innerHTML = '';

    // Render appropriate screen
    switch (state.screen) {
      case 'categories':
        this.currentScreenComponent = new CategoryScreen(this.appContainer);
        this.currentScreenComponent.render();
        break;

      case 'games':
        this.currentScreenComponent = new GamesListScreen(this.appContainer, state.category);
        this.currentScreenComponent.render();
        break;

      case 'game':
        this.currentScreenComponent = new GameScreen(this.appContainer, state.game);
        this.currentScreenComponent.render();
        break;
    }

    // Fade in
    setTimeout(() => {
      this.appContainer.style.opacity = '1';
    }, 50);
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new BrainTrainingApp();
});
