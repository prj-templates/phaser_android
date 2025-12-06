export default class AudioManager {
  constructor(scene) {
    this.scene = scene;
    this.sounds = {};
    this.music = null;
    this.musicEnabled = true;
    this.sfxEnabled = true;
    
    this.createSounds();
  }

  createSounds() {
    // Create procedural sounds using Web Audio API
    // Since we don't have audio files, we'll create simple beep sounds
    
    // These are placeholders - in a real game, you'd load actual audio files
    // For now, we'll create simple tone sounds programmatically
  }

  playSound(soundName) {
    if (!this.sfxEnabled) return;
    
    // Create a simple beep sound based on the action
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch (soundName) {
      case 'swap':
        oscillator.frequency.value = 440;
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
        break;
        
      case 'match':
        oscillator.frequency.value = 880;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
        break;
        
      case 'invalid':
        oscillator.frequency.value = 200;
        oscillator.type = 'sawtooth';
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
        break;
        
      case 'explosion':
        // White noise for explosion effect
        const bufferSize = audioContext.sampleRate * 0.3;
        const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }
        
        const whiteNoise = audioContext.createBufferSource();
        whiteNoise.buffer = buffer;
        
        const noiseGain = audioContext.createGain();
        noiseGain.gain.setValueAtTime(0.3, audioContext.currentTime);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        
        whiteNoise.connect(noiseGain);
        noiseGain.connect(audioContext.destination);
        whiteNoise.start(audioContext.currentTime);
        whiteNoise.stop(audioContext.currentTime + 0.2);
        break;
    }
  }

  playMusic() {
    if (!this.musicEnabled) return;
    
    // Create a simple background music loop using oscillators
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Simple melody with multiple oscillators
    const createTone = (freq, startTime, duration) => {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      
      osc.type = 'sine';
      osc.frequency.value = freq;
      
      gain.gain.setValueAtTime(0.1, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
      
      osc.connect(gain);
      gain.connect(audioContext.destination);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };
    
    // Play a simple chord progression
    const notes = [261.63, 329.63, 392.00, 523.25]; // C, E, G, C
    let time = audioContext.currentTime;
    
    const playLoop = () => {
      notes.forEach((freq, i) => {
        createTone(freq, time + i * 0.5, 0.4);
      });
      time += 2;
    };
    
    // Play initial loop
    playLoop();
    
    // Continue every 2 seconds (simplified background music)
    this.musicInterval = setInterval(() => {
      if (this.musicEnabled) {
        playLoop();
      }
    }, 2000);
  }

  stopMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (!this.musicEnabled) {
      this.stopMusic();
    } else {
      this.playMusic();
    }
  }

  toggleSFX() {
    this.sfxEnabled = !this.sfxEnabled;
  }
}

