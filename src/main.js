// Basic demos
import CameraModule from './modules/CameraModule.js';
import GeolocationModule from './modules/GeolocationModule.js';
import DeviceModule from './modules/DeviceModule.js';
import NetworkModule from './modules/NetworkModule.js';
import NotificationModule from './modules/NotificationModule.js';
import HapticsModule from './modules/HapticsModule.js';
import ShareModule from './modules/ShareModule.js';
import FilesystemModule from './modules/FilesystemModule.js';
import BatteryModule from './modules/BatteryModule.js';
import ScreenOrientationModule from './modules/ScreenOrientationModule.js';
import AppStateModule from './modules/AppStateModule.js';
import ClipboardModule from './modules/ClipboardModule.js';
import StatusBarModule from './modules/StatusBarModule.js';

// Game/Interactive demos
import MotionSensorGameModule from './modules/MotionSensorGameModule.js';
import CompassModule from './modules/CompassModule.js';

class App {
  constructor() {
    this.basicContainer = document.getElementById('basic-container');
    this.gamesContainer = document.getElementById('games-container');
    
    // Basic demos - organized by category
    this.basicModules = [
      // Media & Camera
      new CameraModule(),
      
      // Location & Sensors
      new GeolocationModule(),
      new CompassModule(),
      
      // Device Information
      new DeviceModule(),
      new BatteryModule(),
      new NetworkModule(),
      
      // System Integration
      new AppStateModule(),
      new ScreenOrientationModule(),
      new StatusBarModule(),
      
      // User Interaction
      new NotificationModule(),
      new HapticsModule(),
      new ShareModule(),
      new ClipboardModule(),
      
      // Storage
      new FilesystemModule()
    ];
    
    // Game/Interactive demos
    this.gameModules = [
      new MotionSensorGameModule()
    ];
    
    this.init();
  }
  
  init() {
    // Render basic modules
    this.basicModules.forEach(module => {
      this.basicContainer.appendChild(module.render());
    });
    
    // Render game modules
    this.gameModules.forEach(module => {
      this.gamesContainer.appendChild(module.render());
    });
    
    // Setup tab navigation
    this.setupTabNavigation();
  }
  
  setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        const targetTab = button.dataset.tab;
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(`tab-${targetTab}`).classList.add('active');
      });
    });
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new App();
});
