import { Device } from '@capacitor/device';

export default class DeviceModule {
  constructor() {
    this.icon = '📱';
    this.title = 'Device Info';
    this.description = 'Get device details and battery status';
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
          Get Device Info
        </button>
        <button class="btn btn-secondary" data-action="getBattery">
          Get Battery Status
        </button>
      </div>
      <div class="result-box" id="device-result"></div>
    `;
    
    card.querySelector('[data-action="getInfo"]').addEventListener('click', () => this.getInfo());
    card.querySelector('[data-action="getBattery"]').addEventListener('click', () => this.getBattery());
    
    return card;
  }
  
  async getInfo() {
    try {
      const info = await Device.getInfo();
      const id = await Device.getId();
      
      const details = `
Model: ${info.model}
Manufacturer: ${info.manufacturer}
Platform: ${info.platform}
OS Version: ${info.osVersion}
App Version: ${info.appVersion || 'N/A'}
Memory: ${info.memUsed ? (info.memUsed / 1024 / 1024).toFixed(2) + 'MB' : 'N/A'}
Device ID: ${id.identifier}
Is Virtual: ${info.isVirtual ? 'Yes' : 'No'}
      `.trim();
      
      const resultBox = document.getElementById('device-result');
      resultBox.innerHTML = `<pre>${details}</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  }
  
  async getBattery() {
    try {
      const battery = await Device.getBatteryInfo();
      
      const details = `
Battery Level: ${(battery.batteryLevel * 100).toFixed(0)}%
Is Charging: ${battery.isCharging ? 'Yes' : 'No'}
      `.trim();
      
      const resultBox = document.getElementById('device-result');
      resultBox.innerHTML = `<pre>${details}</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  }
}

