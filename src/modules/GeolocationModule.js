import { Geolocation } from '@capacitor/geolocation';

export default class GeolocationModule {
  constructor() {
    this.icon = '📍';
    this.title = 'Geolocation';
    this.description = 'GPS/BeiDou positioning with real-time tracking';
    this.watchId = null;
    this.locationHistory = [];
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
        <button class="btn btn-secondary" data-action="watchLocation">
          Start Tracking
        </button>
        <button class="btn btn-secondary" data-action="stopWatch" disabled>
          Stop Tracking
        </button>
        <button class="btn btn-secondary" data-action="showHistory">
          Show History
        </button>
      </div>
      <div class="result-box" id="geo-result"></div>
    `;
    
    card.querySelector('[data-action="getLocation"]').addEventListener('click', () => this.getLocation());
    card.querySelector('[data-action="watchLocation"]').addEventListener('click', (e) => this.startWatching(e.target));
    card.querySelector('[data-action="stopWatch"]').addEventListener('click', (e) => this.stopWatching(e.target));
    card.querySelector('[data-action="showHistory"]').addEventListener('click', () => this.showHistory());
    
    return card;
  }
  
  async getLocation() {
    const btn = event.target;
    const resultBox = document.getElementById('geo-result');
    
    btn.innerHTML = '<span class="spinner"></span> Getting...';
    btn.disabled = true;
    
    try {
      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      });
      
      this.displayPosition(position, false);
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}

Please ensure location permissions are granted.</pre>`;
      resultBox.classList.add('show');
    } finally {
      btn.innerHTML = 'Get Location';
      btn.disabled = false;
    }
  }
  
  displayPosition(position, isTracking = false) {
    const resultBox = document.getElementById('geo-result');
    const coords = position.coords;
    
    // Determine positioning system (simplified heuristic)
    const posSystem = this.getPositioningSystem(coords);
    
    // Calculate distance from last position if tracking
    let distanceInfo = '';
    if (this.locationHistory.length > 0) {
      const lastPos = this.locationHistory[this.locationHistory.length - 1];
      const distance = this.calculateDistance(
        lastPos.latitude, lastPos.longitude,
        coords.latitude, coords.longitude
      );
      distanceInfo = `\nDistance from last: ${distance.toFixed(2)}m`;
    }
    
    const info = `
${isTracking ? '🔄 TRACKING MODE' : '📍 CURRENT POSITION'}
${isTracking ? 'Time: ' + new Date().toLocaleTimeString() : ''}

Coordinates:
Latitude: ${coords.latitude.toFixed(6)}°
Longitude: ${coords.longitude.toFixed(6)}°
Altitude: ${coords.altitude !== null ? coords.altitude.toFixed(2) + 'm' : 'N/A'}

Accuracy Details:
Position Accuracy: ${coords.accuracy.toFixed(2)}m
Altitude Accuracy: ${coords.altitudeAccuracy !== null ? coords.altitudeAccuracy.toFixed(2) + 'm' : 'N/A'}
${this.getAccuracyRating(coords.accuracy)}

Movement:
Speed: ${coords.speed !== null ? (coords.speed * 3.6).toFixed(2) + ' km/h' : 'Stationary'}
Heading: ${coords.heading !== null ? coords.heading.toFixed(0) + '° ' + this.getDirection(coords.heading) : 'N/A'}${distanceInfo}

Positioning System: ${posSystem}
Timestamp: ${new Date(position.timestamp).toLocaleString()}

🗺️ View on Map:
https://maps.google.com/?q=${coords.latitude},${coords.longitude}
    `.trim();
    
    resultBox.innerHTML = `<pre>${info}</pre>`;
    resultBox.classList.add('show');
  }
  
  getPositioningSystem(coords) {
    // This is a simplified heuristic
    // In reality, mobile devices use multiple GNSS systems simultaneously
    if (coords.accuracy < 5) {
      return '🛰️ High-precision GNSS (GPS/BeiDou/Galileo/GLONASS)';
    } else if (coords.accuracy < 20) {
      return '🛰️ GPS/BeiDou/GNSS';
    } else if (coords.accuracy < 100) {
      return '📡 Assisted GPS (A-GPS) + Cell Tower';
    } else {
      return '📱 Cell Tower / WiFi positioning';
    }
  }
  
  getAccuracyRating(accuracy) {
    if (accuracy < 5) return '🟢 Excellent';
    if (accuracy < 10) return '🟢 Very Good';
    if (accuracy < 20) return '🟡 Good';
    if (accuracy < 50) return '🟠 Fair';
    return '🔴 Poor';
  }
  
  getDirection(heading) {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(((heading % 360) / 45)) % 8;
    return directions[index];
  }
  
  calculateDistance(lat1, lon1, lat2, lon2) {
    // Haversine formula
    const R = 6371e3; // Earth radius in meters
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;
    
    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    
    return R * c;
  }
  
  async startWatching(button) {
    const watchBtn = button;
    const stopBtn = document.querySelector('[data-action="stopWatch"]');
    const resultBox = document.getElementById('geo-result');
    
    try {
      watchBtn.disabled = true;
      stopBtn.disabled = false;
      
      this.watchId = await Geolocation.watchPosition({
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }, (position, err) => {
        if (err) {
          resultBox.innerHTML = `<pre>Tracking error: ${err.message}</pre>`;
          resultBox.classList.add('show');
          return;
        }
        
        if (position) {
          // Add to history
          this.locationHistory.push({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            timestamp: position.timestamp,
            accuracy: position.coords.accuracy
          });
          
          // Keep only last 20 positions
          if (this.locationHistory.length > 20) {
            this.locationHistory.shift();
          }
          
          this.displayPosition(position, true);
        }
      });
      
      resultBox.innerHTML = `<pre>🔄 Starting real-time tracking...</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
      resultBox.classList.add('show');
      watchBtn.disabled = false;
      stopBtn.disabled = true;
    }
  }
  
  async stopWatching(button) {
    const watchBtn = document.querySelector('[data-action="watchLocation"]');
    const stopBtn = button;
    const resultBox = document.getElementById('geo-result');
    
    if (this.watchId !== null) {
      await Geolocation.clearWatch({ id: this.watchId });
      this.watchId = null;
      
      watchBtn.disabled = false;
      stopBtn.disabled = true;
      
      const totalPoints = this.locationHistory.length;
      let totalDistance = 0;
      
      for (let i = 1; i < this.locationHistory.length; i++) {
        const prev = this.locationHistory[i - 1];
        const curr = this.locationHistory[i];
        totalDistance += this.calculateDistance(
          prev.latitude, prev.longitude,
          curr.latitude, curr.longitude
        );
      }
      
      resultBox.innerHTML = `<pre>✋ Tracking stopped

Summary:
Total Points: ${totalPoints}
Total Distance: ${totalDistance.toFixed(2)}m
Average Accuracy: ${this.getAverageAccuracy().toFixed(2)}m</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  getAverageAccuracy() {
    if (this.locationHistory.length === 0) return 0;
    const sum = this.locationHistory.reduce((acc, pos) => acc + pos.accuracy, 0);
    return sum / this.locationHistory.length;
  }
  
  showHistory() {
    const resultBox = document.getElementById('geo-result');
    
    if (this.locationHistory.length === 0) {
      resultBox.innerHTML = `<pre>No location history yet.
Start tracking to record positions.</pre>`;
      resultBox.classList.add('show');
      return;
    }
    
    let historyText = `📊 LOCATION HISTORY (${this.locationHistory.length} points)\n\n`;
    
    this.locationHistory.slice(-10).reverse().forEach((pos, index) => {
      const time = new Date(pos.timestamp).toLocaleTimeString();
      historyText += `${index + 1}. ${time}\n`;
      historyText += `   ${pos.latitude.toFixed(6)}°, ${pos.longitude.toFixed(6)}°\n`;
      historyText += `   Accuracy: ${pos.accuracy.toFixed(2)}m\n\n`;
    });
    
    if (this.locationHistory.length > 10) {
      historyText += `... and ${this.locationHistory.length - 10} more\n`;
    }
    
    resultBox.innerHTML = `<pre>${historyText}</pre>`;
    resultBox.classList.add('show');
  }
  
  destroy() {
    if (this.watchId !== null) {
      Geolocation.clearWatch({ id: this.watchId });
    }
  }
}

