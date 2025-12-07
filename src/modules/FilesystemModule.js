import { Filesystem, Directory } from '@capacitor/filesystem';

export default class FilesystemModule {
  constructor() {
    this.icon = '📁';
    this.title = 'Filesystem';
    this.description = 'Read and write files';
    this.testFile = 'test.txt';
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-action="write">
          Write File
        </button>
        <button class="btn btn-secondary" data-action="read">
          Read File
        </button>
        <button class="btn btn-secondary" data-action="delete">
          Delete File
        </button>
        <button class="btn btn-secondary" data-action="list">
          List Files
        </button>
      </div>
      <div class="result-box" id="fs-result"></div>
    `;
    
    card.querySelector('[data-action="write"]').addEventListener('click', () => this.writeFile());
    card.querySelector('[data-action="read"]').addEventListener('click', () => this.readFile());
    card.querySelector('[data-action="delete"]').addEventListener('click', () => this.deleteFile());
    card.querySelector('[data-action="list"]').addEventListener('click', () => this.listFiles());
    
    return card;
  }
  
  async writeFile() {
    try {
      const content = `Hello from Capacitor!\nTimestamp: ${new Date().toISOString()}`;
      
      await Filesystem.writeFile({
        path: this.testFile,
        data: content,
        directory: Directory.Documents
      });
      
      const resultBox = document.getElementById('fs-result');
      resultBox.innerHTML = '<pre>File written successfully!</pre>';
      resultBox.classList.add('show');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  }
  
  async readFile() {
    try {
      const result = await Filesystem.readFile({
        path: this.testFile,
        directory: Directory.Documents
      });
      
      const resultBox = document.getElementById('fs-result');
      resultBox.innerHTML = `<pre>File content:\n${result.data}</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      alert('Error: ' + error.message + '\n(File might not exist yet)');
    }
  }
  
  async deleteFile() {
    try {
      await Filesystem.deleteFile({
        path: this.testFile,
        directory: Directory.Documents
      });
      
      const resultBox = document.getElementById('fs-result');
      resultBox.innerHTML = '<pre>File deleted successfully!</pre>';
      resultBox.classList.add('show');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  }
  
  async listFiles() {
    try {
      const result = await Filesystem.readdir({
        path: '',
        directory: Directory.Documents
      });
      
      const fileList = result.files.length > 0 
        ? result.files.map(f => f.name || f).join('\n')
        : 'No files found';
      
      const resultBox = document.getElementById('fs-result');
      resultBox.innerHTML = `<pre>Files in Documents:\n${fileList}</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  }
}

