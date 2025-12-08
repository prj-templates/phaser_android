export default class BatteryModule {
  constructor() {
    this.icon = '🔋';
    this.title = 'Battery Status';
    this.description = 'Monitor battery level and charging status';
    this.watchId = null;
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="getBattery">
          Get Battery Info
        </button>
        <button class="btn btn-secondary" data-action="watchBattery">
          Start Monitoring
        </button>
        <button class="btn btn-secondary" data-action="stopWatch" disabled>
          Stop Monitoring
        </button>
      </div>
      <div class="result-box" id="battery-result"></div>
    `;
    
    card.querySelector('[data-action="getBattery"]').addEventListener('click', () => this.getBatteryInfo());
    card.querySelector('[data-action="watchBattery"]').addEventListener('click', (e) => this.startWatching(e.target));
    card.querySelector('[data-action="stopWatch"]').addEventListener('click', (e) => this.stopWatching(e.target));
    
    return card;
  }
  
  async getBatteryInfo() {
    const resultBox = document.getElementById('battery-result');
    
    try {
      // Check if Battery Status API is supported (Web)
      if ('getBattery' in navigator) {
        const battery = await navigator.getBattery();
        this.displayBatteryInfo(battery);
      } else {
        resultBox.innerHTML = `<pre>Battery API not supported in this browser.
Use on a mobile device with Capacitor.</pre>`;
        resultBox.classList.add('show');
      }
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  displayBatteryInfo(battery) {
    const resultBox = document.getElementById('battery-result');
    const level = (battery.level * 100).toFixed(0);
    const charging = battery.charging ? '⚡ Charging' : '🔌 Not Charging';
    const chargingTime = battery.chargingTime === Infinity ? 'N/A' : `${Math.floor(battery.chargingTime / 60)} minutes`;
    const dischargingTime = battery.dischargingTime === Infinity ? 'N/A' : `${Math.floor(battery.dischargingTime / 60)} minutes`;
    
    const info = `
Battery Level: ${level}%
Status: ${charging}
Charging Time: ${chargingTime}
Discharging Time: ${dischargingTime}

${this.getBatteryEmoji(level, battery.charging)}
    `.trim();
    
    resultBox.innerHTML = `<pre>${info}</pre>`;
    resultBox.classList.add('show');
  }
  
  getBatteryEmoji(level, charging) {
    if (charging) return '⚡ Charging...';
    if (level > 80) return '🟢 Excellent';
    if (level > 50) return '🟡 Good';
    if (level > 20) return '🟠 Low';
    return '🔴 Critical';
  }
  
  async startWatching(button) {
    const watchBtn = button;
    const stopBtn = document.querySelector('[data-action="stopWatch"]');
    const resultBox = document.getElementById('battery-result');
    
    try {
      if ('getBattery' in navigator) {
        const battery = await navigator.getBattery();
        
        watchBtn.disabled = true;
        stopBtn.disabled = false;
        
        const updateBattery = () => this.displayBatteryInfo(battery);
        
        battery.addEventListener('levelchange', updateBattery);
        battery.addEventListener('chargingchange', updateBattery);
        
        this.watchId = { battery, updateBattery };
        updateBattery();
        
        resultBox.innerHTML = `<pre>🔄 Monitoring battery status...</pre>`;
        resultBox.classList.add('show');
      } else {
        resultBox.innerHTML = `<pre>Battery monitoring not supported.</pre>`;
        resultBox.classList.add('show');
      }
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  stopWatching(button) {
    const watchBtn = document.querySelector('[data-action="watchBattery"]');
    const stopBtn = button;
    const resultBox = document.getElementById('battery-result');
    
    if (this.watchId) {
      this.watchId.battery.removeEventListener('levelchange', this.watchId.updateBattery);
      this.watchId.battery.removeEventListener('chargingchange', this.watchId.updateBattery);
      this.watchId = null;
      
      watchBtn.disabled = false;
      stopBtn.disabled = true;
      
      resultBox.innerHTML = `<pre>✋ Monitoring stopped.</pre>`;
      resultBox.classList.add('show');
    }
  }
}

