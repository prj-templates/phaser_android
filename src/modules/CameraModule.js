import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export default class CameraModule {
  constructor() {
    this.icon = '📷';
    this.title = 'Camera';
    this.description = 'Take photos or select from gallery';
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="takePhoto">
          Take Photo
        </button>
        <button class="btn btn-secondary" data-action="pickPhoto">
          Pick from Gallery
        </button>
      </div>
      <div class="image-preview" id="camera-preview"></div>
    `;
    
    card.querySelector('[data-action="takePhoto"]').addEventListener('click', () => this.takePhoto());
    card.querySelector('[data-action="pickPhoto"]').addEventListener('click', () => this.pickPhoto());
    
    return card;
  }
  
  async takePhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });
      
      this.showImage(image.webPath);
    } catch (error) {
      alert('Camera error: ' + error.message);
    }
  }
  
  async pickPhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Photos
      });
      
      this.showImage(image.webPath);
    } catch (error) {
      alert('Gallery error: ' + error.message);
    }
  }
  
  showImage(path) {
    const preview = document.getElementById('camera-preview');
    preview.innerHTML = `<img src="${path}" alt="Photo">`;
    preview.classList.add('show');
  }
}

