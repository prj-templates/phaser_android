import { Network } from '@capacitor/network';

export default class NetworkModule {
  constructor() {
    this.icon = '🌐';
    this.title = 'Network';
    this.description = 'Monitor network connectivity';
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
        <button class="btn btn-primary" data-action="checkStatus">
          Check Network
        </button>
        <button class="btn btn-secondary" data-action="startMonitor">
          Start Monitoring
        </button>
        <button class="btn btn-secondary" data-action="stopMonitor" style="display:none;">
          Stop Monitoring
        </button>
      </div>
      <div class="result-box" id="network-result"></div>
    `;
    
    card.querySelector('[data-action="checkStatus"]').addEventListener('click', () => this.checkStatus());
    card.querySelector('[data-action="startMonitor"]').addEventListener('click', (e) => this.startMonitor(e.target));
    card.querySelector('[data-action="stopMonitor"]').addEventListener('click', (e) => this.stopMonitor(e.target));
    
    return card;
  }
  
  async checkStatus() {
    try {
      const status = await Network.getStatus();
      this.showStatus(status);
    } catch (error) {
      alert('Error: ' + error.message);
    }
  }
  
  async startMonitor(btn) {
    const stopBtn = btn.parentElement.querySelector('[data-action="stopMonitor"]');
    btn.style.display = 'none';
    stopBtn.style.display = 'block';
    
    this.listener = await Network.addListener('networkStatusChange', status => {
      this.showStatus(status, true);
    });
    
    this.checkStatus();
  }
  
  stopMonitor(btn) {
    const startBtn = btn.parentElement.querySelector('[data-action="startMonitor"]');
    btn.style.display = 'none';
    startBtn.style.display = 'block';
    
    if (this.listener) {
      this.listener.remove();
      this.listener = null;
    }
  }
  
  showStatus(status, isUpdate = false) {
    const indicator = status.connected ? 
      '<span class="status-indicator status-online"></span>' : 
      '<span class="status-indicator status-offline"></span>';
    
    const details = `
${indicator}Status: ${status.connected ? 'Online' : 'Offline'}
Connection Type: ${status.connectionType}
${isUpdate ? '\n[Live Update]' : ''}
    `.trim();
    
    const resultBox = document.getElementById('network-result');
    resultBox.innerHTML = `<pre>${details}</pre>`;
    resultBox.classList.add('show');
  }
}

