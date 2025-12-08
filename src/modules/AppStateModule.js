import { App } from '@capacitor/app';

export default class AppStateModule {
  constructor() {
    this.icon = '📱';
    this.title = 'App State';
    this.description = 'Monitor app foreground/background state';
    this.listeners = [];
    this.stateHistory = [];
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="getAppInfo">
          Get App Info
        </button>
        <button class="btn btn-secondary" data-action="getState">
          Get Current State
        </button>
        <button class="btn btn-secondary" data-action="clearHistory">
          Clear History
        </button>
      </div>
      <div class="result-box" id="appstate-result"></div>
    `;
    
    card.querySelector('[data-action="getAppInfo"]').addEventListener('click', () => this.getAppInfo());
    card.querySelector('[data-action="getState"]').addEventListener('click', () => this.getCurrentState());
    card.querySelector('[data-action="clearHistory"]').addEventListener('click', () => this.clearHistory());
    
    // Start listening to state changes
    this.startListening();
    
    return card;
  }
  
  async getAppInfo() {
    const resultBox = document.getElementById('appstate-result');
    
    try {
      const info = await App.getInfo();
      const details = `
App Information:
Name: ${info.name}
ID: ${info.id}
Version: ${info.version}
Build: ${info.build}
      `.trim();
      
      resultBox.innerHTML = `<pre>${details}</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}

Note: Full app info only available on native devices.</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  async getCurrentState() {
    const resultBox = document.getElementById('appstate-result');
    
    try {
      const state = await App.getState();
      const now = new Date().toLocaleTimeString();
      
      let info = `
Current State: ${state.isActive ? '🟢 Active (Foreground)' : '⚫ Inactive (Background)'}
Time: ${now}

State History:
${this.stateHistory.length > 0 ? this.stateHistory.join('\n') : 'No state changes yet'}
      `.trim();
      
      resultBox.innerHTML = `<pre>${info}</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  clearHistory() {
    this.stateHistory = [];
    const resultBox = document.getElementById('appstate-result');
    resultBox.innerHTML = `<pre>✅ History cleared</pre>`;
    resultBox.classList.add('show');
  }
  
  async startListening() {
    try {
      // Listen for app state changes
      const stateListener = await App.addListener('appStateChange', (state) => {
        const now = new Date().toLocaleTimeString();
        const stateText = state.isActive ? '🟢 Active' : '⚫ Background';
        const historyEntry = `${now} - ${stateText}`;
        
        this.stateHistory.unshift(historyEntry);
        if (this.stateHistory.length > 10) {
          this.stateHistory.pop();
        }
        
        const resultBox = document.getElementById('appstate-result');
        if (resultBox && resultBox.classList.contains('show')) {
          this.getCurrentState();
        }
      });
      
      // Listen for URL open events
      const urlListener = await App.addListener('appUrlOpen', (data) => {
        const now = new Date().toLocaleTimeString();
        this.stateHistory.unshift(`${now} - 🔗 URL opened: ${data.url}`);
        if (this.stateHistory.length > 10) {
          this.stateHistory.pop();
        }
      });
      
      // Listen for back button (Android)
      const backListener = await App.addListener('backButton', () => {
        const now = new Date().toLocaleTimeString();
        this.stateHistory.unshift(`${now} - ⬅️ Back button pressed`);
        if (this.stateHistory.length > 10) {
          this.stateHistory.pop();
        }
      });
      
      this.listeners.push(stateListener, urlListener, backListener);
    } catch (error) {
      console.log('App state listeners not available:', error);
    }
  }
  
  destroy() {
    this.listeners.forEach(listener => listener.remove());
  }
}

