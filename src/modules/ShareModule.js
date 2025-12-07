import { Share } from '@capacitor/share';

export default class ShareModule {
  constructor() {
    this.icon = '🔗';
    this.title = 'Share';
    this.description = 'Share content with other apps';
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="shareText">
          Share Text
        </button>
        <button class="btn btn-secondary" data-action="shareUrl">
          Share URL
        </button>
      </div>
      <div class="result-box" id="share-result"></div>
    `;
    
    card.querySelector('[data-action="shareText"]').addEventListener('click', () => this.shareText());
    card.querySelector('[data-action="shareUrl"]').addEventListener('click', () => this.shareUrl());
    
    return card;
  }
  
  async shareText() {
    try {
      await Share.share({
        title: 'Capacitor Demo',
        text: 'Check out this awesome Capacitor demo app!',
        dialogTitle: 'Share with'
      });
      
      const resultBox = document.getElementById('share-result');
      resultBox.innerHTML = '<pre>Share dialog opened!</pre>';
      resultBox.classList.add('show');
    } catch (error) {
      console.error('Share error:', error);
    }
  }
  
  async shareUrl() {
    try {
      await Share.share({
        title: 'Capacitor',
        text: 'Build cross-platform apps with web tech',
        url: 'https://capacitorjs.com',
        dialogTitle: 'Share Capacitor'
      });
      
      const resultBox = document.getElementById('share-result');
      resultBox.innerHTML = '<pre>Share dialog opened!</pre>';
      resultBox.classList.add('show');
    } catch (error) {
      console.error('Share error:', error);
    }
  }
}

