import { StatusBar, Style } from '@capacitor/status-bar';

export default class StatusBarModule {
  constructor() {
    this.icon = '📊';
    this.title = 'Status Bar';
    this.description = 'Control status bar appearance';
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="getInfo">
          Get Info
        </button>
        <button class="btn btn-secondary" data-action="styleDark">
          Dark Style
        </button>
        <button class="btn btn-secondary" data-action="styleLight">
          Light Style
        </button>
        <button class="btn btn-secondary" data-action="hide">
          Hide
        </button>
        <button class="btn btn-secondary" data-action="show">
          Show
        </button>
      </div>
      <div class="result-box" id="statusbar-result"></div>
    `;
    
    card.querySelector('[data-action="getInfo"]').addEventListener('click', () => this.getInfo());
    card.querySelector('[data-action="styleDark"]').addEventListener('click', () => this.setStyle(Style.Dark));
    card.querySelector('[data-action="styleLight"]').addEventListener('click', () => this.setStyle(Style.Light));
    card.querySelector('[data-action="hide"]').addEventListener('click', () => this.hide());
    card.querySelector('[data-action="show"]').addEventListener('click', () => this.show());
    
    return card;
  }
  
  async getInfo() {
    const resultBox = document.getElementById('statusbar-result');
    
    try {
      const info = await StatusBar.getInfo();
      const details = `
Status Bar Info:
Visible: ${info.visible ? 'Yes ✅' : 'No ❌'}
Style: ${info.style}
Color: ${info.color || 'Default'}
Overlay: ${info.overlay ? 'Yes' : 'No'}
      `.trim();
      
      resultBox.innerHTML = `<pre>${details}</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}

Note: Status bar control only works on native mobile devices.</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  async setStyle(style) {
    const resultBox = document.getElementById('statusbar-result');
    
    try {
      await StatusBar.setStyle({ style });
      resultBox.innerHTML = `<pre>✅ Status bar style set to: ${style === Style.Dark ? 'Dark' : 'Light'}</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  async hide() {
    const resultBox = document.getElementById('statusbar-result');
    
    try {
      await StatusBar.hide();
      resultBox.innerHTML = `<pre>👁️‍🗨️ Status bar hidden</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  async show() {
    const resultBox = document.getElementById('statusbar-result');
    
    try {
      await StatusBar.show();
      resultBox.innerHTML = `<pre>👁️ Status bar shown</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  async setBackgroundColor(color) {
    try {
      await StatusBar.setBackgroundColor({ color });
    } catch (error) {
      console.log('Set background color error:', error);
    }
  }
}

