import { Geolocation } from '@capacitor/geolocation';

export default class GeolocationModule {
  constructor() {
    this.icon = '📍';
    this.title = 'Geolocation';
    this.description = 'Get current GPS position';
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="getLocation">
          Get Location
        </button>
      </div>
      <div class="result-box" id="geo-result"></div>
    `;
    
    card.querySelector('[data-action="getLocation"]').addEventListener('click', () => this.getLocation());
    
    return card;
  }
  
  async getLocation() {
    const btn = event.target;
    const resultBox = document.getElementById('geo-result');
    
    btn.innerHTML = '<span class="spinner"></span> Getting...';
    btn.disabled = true;
    
    try {
      const position = await Geolocation.getCurrentPosition();
      
      const info = `
Latitude: ${position.coords.latitude.toFixed(6)}
Longitude: ${position.coords.longitude.toFixed(6)}
Altitude: ${position.coords.altitude ? position.coords.altitude.toFixed(2) + 'm' : 'N/A'}
Accuracy: ${position.coords.accuracy.toFixed(2)}m
Speed: ${position.coords.speed ? (position.coords.speed * 3.6).toFixed(2) + ' km/h' : 'N/A'}

🗺️ Open in Maps:
https://maps.google.com/?q=${position.coords.latitude},${position.coords.longitude}
      `.trim();
      
      resultBox.innerHTML = `<pre>${info}</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
      resultBox.classList.add('show');
    } finally {
      btn.innerHTML = 'Get Location';
      btn.disabled = false;
    }
  }
}

