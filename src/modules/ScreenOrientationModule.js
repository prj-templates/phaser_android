import { ScreenOrientation } from '@capacitor/screen-orientation';

export default class ScreenOrientationModule {
  constructor() {
    this.icon = '🔄';
    this.title = 'Screen Orientation';
    this.description = 'Control and detect screen orientation';
    this.listener = null;
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="getCurrentOrientation">
          Get Current
        </button>
        <button class="btn btn-secondary" data-action="lockPortrait">
          Lock Portrait
        </button>
        <button class="btn btn-secondary" data-action="lockLandscape">
          Lock Landscape
        </button>
        <button class="btn btn-secondary" data-action="unlock">
          Unlock
        </button>
      </div>
      <div class="result-box" id="orientation-result"></div>
    `;
    
    card.querySelector('[data-action="getCurrentOrientation"]').addEventListener('click', () => this.getCurrentOrientation());
    card.querySelector('[data-action="lockPortrait"]').addEventListener('click', () => this.lockOrientation('portrait'));
    card.querySelector('[data-action="lockLandscape"]').addEventListener('click', () => this.lockOrientation('landscape'));
    card.querySelector('[data-action="unlock"]').addEventListener('click', () => this.unlockOrientation());
    
    // Start listening to orientation changes
    this.startListening();
    
    return card;
  }
  
  async getCurrentOrientation() {
    const resultBox = document.getElementById('orientation-result');
    
    try {
      const orientation = await ScreenOrientation.orientation();
      const info = `
Current Orientation: ${orientation.type}

Screen Details:
${window.screen.orientation ? `Type: ${window.screen.orientation.type}` : ''}
${window.screen.orientation ? `Angle: ${window.screen.orientation.angle}°` : ''}
Window Size: ${window.innerWidth} x ${window.innerHeight}
      `.trim();
      
      resultBox.innerHTML = `<pre>${info}</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  async lockOrientation(orientation) {
    const resultBox = document.getElementById('orientation-result');
    
    try {
      await ScreenOrientation.lock({ orientation });
      resultBox.innerHTML = `<pre>🔒 Locked to ${orientation}</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}

Note: Orientation locking only works on native devices.</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  async unlockOrientation() {
    const resultBox = document.getElementById('orientation-result');
    
    try {
      await ScreenOrientation.unlock();
      resultBox.innerHTML = `<pre>🔓 Orientation unlocked</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  async startListening() {
    try {
      this.listener = await ScreenOrientation.addListener('screenOrientationChange', (orientation) => {
        const resultBox = document.getElementById('orientation-result');
        if (resultBox) {
          resultBox.innerHTML = `<pre>🔄 Orientation changed to: ${orientation.type}</pre>`;
          resultBox.classList.add('show');
        }
      });
    } catch (error) {
      console.log('Orientation listener not available:', error);
    }
  }
  
  destroy() {
    if (this.listener) {
      this.listener.remove();
    }
  }
}

