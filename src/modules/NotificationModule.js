import { LocalNotifications } from '@capacitor/local-notifications';

export default class NotificationModule {
  constructor() {
    this.icon = '🔔';
    this.title = 'Notifications';
    this.description = 'Send local notifications';
    this.notificationId = 1;
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="sendNow">
          Send Notification
        </button>
        <button class="btn btn-secondary" data-action="schedule">
          Schedule (5s delay)
        </button>
      </div>
      <div class="result-box" id="notification-result"></div>
    `;
    
    card.querySelector('[data-action="sendNow"]').addEventListener('click', () => this.sendNow());
    card.querySelector('[data-action="schedule"]').addEventListener('click', () => this.schedule());
    
    return card;
  }
  
  async sendNow() {
    try {
      const perm = await LocalNotifications.checkPermissions();
      if (perm.display !== 'granted') {
        const request = await LocalNotifications.requestPermissions();
        if (request.display !== 'granted') {
          alert('Notification permission denied');
          return;
        }
      }
      
      await LocalNotifications.schedule({
        notifications: [
          {
            title: 'Capacitor Demo',
            body: 'This is a test notification!',
            id: this.notificationId++,
            schedule: { at: new Date(Date.now() + 100) }
          }
        ]
      });
      
      const resultBox = document.getElementById('notification-result');
      resultBox.innerHTML = '<pre>Notification sent!</pre>';
      resultBox.classList.add('show');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  }
  
  async schedule() {
    try {
      const perm = await LocalNotifications.checkPermissions();
      if (perm.display !== 'granted') {
        const request = await LocalNotifications.requestPermissions();
        if (request.display !== 'granted') {
          alert('Notification permission denied');
          return;
        }
      }
      
      await LocalNotifications.schedule({
        notifications: [
          {
            title: 'Scheduled Notification',
            body: 'This was scheduled 5 seconds ago!',
            id: this.notificationId++,
            schedule: { at: new Date(Date.now() + 5000) }
          }
        ]
      });
      
      const resultBox = document.getElementById('notification-result');
      resultBox.innerHTML = '<pre>Notification scheduled for 5 seconds!</pre>';
      resultBox.classList.add('show');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  }
}

