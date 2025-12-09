// Sound Manager - Placeholder for future sound effects

class SoundManager {
  constructor() {
    this.enabled = true;
    this.volume = 0.5;
  }

  playClick() {
    if (!this.enabled) return;
    // Placeholder for click sound
    console.log('🔊 Click sound');
  }

  playSuccess() {
    if (!this.enabled) return;
    // Placeholder for success sound
    console.log('🔊 Success sound');
  }

  playError() {
    if (!this.enabled) return;
    // Placeholder for error sound
    console.log('🔊 Error sound');
  }

  playMatch() {
    if (!this.enabled) return;
    // Placeholder for match sound
    console.log('🔊 Match sound');
  }

  playFlip() {
    if (!this.enabled) return;
    // Placeholder for card flip sound
    console.log('🔊 Flip sound');
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  toggle() {
    this.enabled = !this.enabled;
  }
}

export default new SoundManager();

