import CameraModule from './modules/CameraModule.js';
import GeolocationModule from './modules/GeolocationModule.js';
import DeviceModule from './modules/DeviceModule.js';
import NetworkModule from './modules/NetworkModule.js';
import NotificationModule from './modules/NotificationModule.js';
import HapticsModule from './modules/HapticsModule.js';
import ShareModule from './modules/ShareModule.js';
import FilesystemModule from './modules/FilesystemModule.js';

class App {
  constructor() {
    this.container = document.getElementById('app-container');
    this.modules = [
      new CameraModule(),
      new GeolocationModule(),
      new DeviceModule(),
      new NetworkModule(),
      new NotificationModule(),
      new HapticsModule(),
      new ShareModule(),
      new FilesystemModule()
    ];
    
    this.init();
  }
  
  init() {
    this.modules.forEach(module => {
      this.container.appendChild(module.render());
    });
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new App();
});
