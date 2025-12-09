// Navigation Manager - Handles screen transitions and state

class NavigationManager {
  constructor() {
    this.currentScreen = 'categories';
    this.currentCategory = null;
    this.currentGame = null;
    this.listeners = [];
  }

  navigateTo(screen, data = {}) {
    this.currentScreen = screen;
    
    if (data.category) {
      this.currentCategory = data.category;
    }
    
    if (data.game) {
      this.currentGame = data.game;
    }
    
    this.notifyListeners();
  }

  goBack() {
    if (this.currentScreen === 'game') {
      this.navigateTo('games', { category: this.currentCategory });
    } else if (this.currentScreen === 'games') {
      this.navigateTo('categories');
    }
  }

  onNavigate(callback) {
    this.listeners.push(callback);
  }

  notifyListeners() {
    this.listeners.forEach(callback => {
      callback({
        screen: this.currentScreen,
        category: this.currentCategory,
        game: this.currentGame
      });
    });
  }

  getCurrentState() {
    return {
      screen: this.currentScreen,
      category: this.currentCategory,
      game: this.currentGame
    };
  }
}

export default new NavigationManager();

