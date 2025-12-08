import { Motion } from '@capacitor/motion';

export default class CompassModule {
  constructor() {
    this.icon = '🧭';
    this.title = 'Compass';
    this.description = 'Digital compass using magnetometer';
    this.listener = null;
    this.currentHeading = 0;
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="startCompass">
          Start Compass
        </button>
        <button class="btn btn-secondary" data-action="stopCompass" disabled>
          Stop Compass
        </button>
      </div>
      
      <!-- Compass Display -->
      <div id="compass-display" style="display: none; margin-top: 20px;">
        <div style="position: relative; width: 250px; height: 250px; margin: 0 auto;">
          <!-- Compass Circle -->
          <svg width="250" height="250" style="position: absolute; top: 0; left: 0;">
            <circle cx="125" cy="125" r="120" fill="rgba(0,0,0,0.4)" stroke="var(--primary)" stroke-width="2"/>
            <circle cx="125" cy="125" r="110" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
            <circle cx="125" cy="125" r="100" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
            
            <!-- Cardinal directions -->
            <text x="125" y="25" text-anchor="middle" fill="var(--danger)" font-size="20" font-weight="bold">N</text>
            <text x="225" y="133" text-anchor="middle" fill="var(--text-secondary)" font-size="18">E</text>
            <text x="125" y="235" text-anchor="middle" fill="var(--text-secondary)" font-size="18">S</text>
            <text x="25" y="133" text-anchor="middle" fill="var(--text-secondary)" font-size="18">W</text>
            
            <!-- Degree markers -->
            <text x="125" y="55" text-anchor="middle" fill="var(--text-secondary)" font-size="12">0°</text>
            <text x="195" y="133" text-anchor="middle" fill="var(--text-secondary)" font-size="12">90°</text>
            <text x="125" y="215" text-anchor="middle" fill="var(--text-secondary)" font-size="12">180°</text>
            <text x="55" y="133" text-anchor="middle" fill="var(--text-secondary)" font-size="12">270°</text>
          </svg>
          
          <!-- Compass Needle (will rotate) -->
          <div id="compass-needle" style="position: absolute; top: 0; left: 0; width: 250px; height: 250px; transition: transform 0.3s ease-out;">
            <svg width="250" height="250">
              <!-- North pointer (red) -->
              <polygon points="125,125 115,45 125,35 135,45" fill="var(--danger)" stroke="darkred" stroke-width="1"/>
              <!-- South pointer (white) -->
              <polygon points="125,125 115,205 125,215 135,205" fill="white" stroke="gray" stroke-width="1"/>
              <!-- Center circle -->
              <circle cx="125" cy="125" r="8" fill="var(--primary)" stroke="white" stroke-width="2"/>
            </svg>
          </div>
        </div>
        
        <!-- Heading Info -->
        <div style="text-align: center; margin-top: 20px; color: var(--text-secondary);">
          <div style="font-size: 2.5rem; font-weight: bold; color: var(--primary);" id="heading-degrees">0°</div>
          <div style="font-size: 1.2rem; margin-top: 5px;" id="heading-direction">North</div>
          <div style="font-size: 0.9rem; margin-top: 10px; opacity: 0.7;" id="compass-accuracy">Calibrating...</div>
        </div>
      </div>
      
      <div class="result-box" id="compass-result"></div>
    `;
    
    card.querySelector('[data-action="startCompass"]').addEventListener('click', (e) => this.startCompass(e.target));
    card.querySelector('[data-action="stopCompass"]').addEventListener('click', (e) => this.stopCompass(e.target));
    
    return card;
  }
  
  async startCompass(button) {
    const startBtn = button;
    const stopBtn = document.querySelector('[data-action="stopCompass"]');
    const display = document.getElementById('compass-display');
    const resultBox = document.getElementById('compass-result');
    
    try {
      startBtn.disabled = true;
      stopBtn.disabled = false;
      display.style.display = 'block';
      
      // Start listening to orientation/magnetometer data
      this.listener = await Motion.addListener('orientation', (event) => {
        this.updateCompass(event);
      });
      
      resultBox.innerHTML = `<pre>🧭 Compass active. Move device in figure-8 pattern to calibrate.</pre>`;
      resultBox.classList.add('show');
      
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}

Note: Compass requires magnetometer sensor.
This feature works best on physical devices.</pre>`;
      resultBox.classList.add('show');
      startBtn.disabled = false;
      stopBtn.disabled = true;
    }
  }
  
  stopCompass(button) {
    const startBtn = document.querySelector('[data-action="startCompass"]');
    const stopBtn = button;
    const display = document.getElementById('compass-display');
    const resultBox = document.getElementById('compass-result');
    
    if (this.listener) {
      this.listener.remove();
      this.listener = null;
    }
    
    startBtn.disabled = false;
    stopBtn.disabled = true;
    display.style.display = 'none';
    
    resultBox.innerHTML = `<pre>🛑 Compass stopped</pre>`;
    resultBox.classList.add('show');
  }
  
  updateCompass(event) {
    // Get heading from orientation data
    // The exact property depends on the platform and sensor availability
    let heading = 0;
    
    if (event.alpha !== null && event.alpha !== undefined) {
      // alpha represents rotation around Z axis (compass heading on some devices)
      heading = event.alpha;
    } else if (event.magneticHeading !== undefined) {
      heading = event.magneticHeading;
    } else if (event.trueHeading !== undefined) {
      heading = event.trueHeading;
    }
    
    // Normalize heading to 0-360
    heading = ((heading % 360) + 360) % 360;
    this.currentHeading = heading;
    
    // Update needle rotation
    const needle = document.getElementById('compass-needle');
    if (needle) {
      needle.style.transform = `rotate(${heading}deg)`;
    }
    
    // Update heading display
    const degreesElement = document.getElementById('heading-degrees');
    if (degreesElement) {
      degreesElement.textContent = `${Math.round(heading)}°`;
    }
    
    // Update direction text
    const directionElement = document.getElementById('heading-direction');
    if (directionElement) {
      directionElement.textContent = this.getCardinalDirection(heading);
    }
    
    // Update accuracy info if available
    const accuracyElement = document.getElementById('compass-accuracy');
    if (accuracyElement && event.accuracy !== undefined) {
      const accuracyText = this.getAccuracyText(event.accuracy);
      accuracyElement.textContent = accuracyText;
    } else if (accuracyElement) {
      accuracyElement.textContent = 'Reading compass...';
    }
  }
  
  getCardinalDirection(degrees) {
    const directions = [
      { name: 'North', emoji: '⬆️' },
      { name: 'North-East', emoji: '↗️' },
      { name: 'East', emoji: '➡️' },
      { name: 'South-East', emoji: '↘️' },
      { name: 'South', emoji: '⬇️' },
      { name: 'South-West', emoji: '↙️' },
      { name: 'West', emoji: '⬅️' },
      { name: 'North-West', emoji: '↖️' }
    ];
    
    const index = Math.round(degrees / 45) % 8;
    const direction = directions[index];
    return `${direction.emoji} ${direction.name}`;
  }
  
  getAccuracyText(accuracy) {
    // Accuracy might be provided in different formats depending on platform
    if (typeof accuracy === 'number') {
      if (accuracy < 15) return '🟢 High accuracy';
      if (accuracy < 30) return '🟡 Medium accuracy';
      return '🟠 Low accuracy - calibrate device';
    }
    return 'Accuracy: ' + accuracy;
  }
  
  destroy() {
    if (this.listener) {
      this.listener.remove();
    }
  }
}

