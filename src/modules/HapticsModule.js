import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

export default class HapticsModule {
  constructor() {
    this.icon = '📳';
    this.title = 'Haptics';
    this.description = 'Vibration feedback effects';
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="light">
          Light Impact
        </button>
        <button class="btn btn-primary" data-action="medium">
          Medium Impact
        </button>
        <button class="btn btn-primary" data-action="heavy">
          Heavy Impact
        </button>
        <button class="btn btn-secondary" data-action="selection">
          Selection Changed
        </button>
      </div>
    `;
    
    card.querySelector('[data-action="light"]').addEventListener('click', () => this.impact(ImpactStyle.Light));
    card.querySelector('[data-action="medium"]').addEventListener('click', () => this.impact(ImpactStyle.Medium));
    card.querySelector('[data-action="heavy"]').addEventListener('click', () => this.impact(ImpactStyle.Heavy));
    card.querySelector('[data-action="selection"]').addEventListener('click', () => this.selectionChanged());
    
    return card;
  }
  
  async impact(style) {
    try {
      await Haptics.impact({ style });
    } catch (error) {
      console.error('Haptics error:', error);
    }
  }
  
  async selectionChanged() {
    try {
      await Haptics.selectionChanged();
    } catch (error) {
      console.error('Haptics error:', error);
    }
  }
}

