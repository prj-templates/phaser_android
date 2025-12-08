import { Clipboard } from '@capacitor/clipboard';

export default class ClipboardModule {
  constructor() {
    this.icon = '📋';
    this.title = 'Clipboard';
    this.description = 'Read and write to clipboard';
  }
  
  render() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-icon">${this.icon}</div>
      <h2 class="card-title">${this.title}</h2>
      <p class="card-description">${this.description}</p>
      <div class="card-actions">
        <input type="text" 
               class="clipboard-input" 
               id="clipboard-input" 
               placeholder="Enter text to copy..."
               style="width: 100%; padding: 12px; margin-bottom: 10px; border-radius: 8px; border: 1px solid var(--card-border); background: rgba(0,0,0,0.3); color: var(--text-primary); font-size: 1rem;">
        <button class="btn btn-primary" data-action="writeClipboard">
          Copy to Clipboard
        </button>
        <button class="btn btn-secondary" data-action="readClipboard">
          Paste from Clipboard
        </button>
      </div>
      <div class="result-box" id="clipboard-result"></div>
    `;
    
    card.querySelector('[data-action="writeClipboard"]').addEventListener('click', () => this.writeToClipboard());
    card.querySelector('[data-action="readClipboard"]').addEventListener('click', () => this.readFromClipboard());
    
    return card;
  }
  
  async writeToClipboard() {
    const input = document.getElementById('clipboard-input');
    const resultBox = document.getElementById('clipboard-result');
    const text = input.value.trim();
    
    if (!text) {
      resultBox.innerHTML = `<pre>⚠️ Please enter some text to copy</pre>`;
      resultBox.classList.add('show');
      return;
    }
    
    try {
      await Clipboard.write({
        string: text
      });
      
      resultBox.innerHTML = `<pre>✅ Copied to clipboard:
"${text}"</pre>`;
      resultBox.classList.add('show');
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
      resultBox.classList.add('show');
    }
  }
  
  async readFromClipboard() {
    const resultBox = document.getElementById('clipboard-result');
    
    try {
      const result = await Clipboard.read();
      const clipboardText = result.value || result.string || 'Clipboard is empty';
      
      resultBox.innerHTML = `<pre>📋 Clipboard content:
"${clipboardText}"</pre>`;
      resultBox.classList.add('show');
      
      // Also fill the input field
      const input = document.getElementById('clipboard-input');
      input.value = clipboardText;
    } catch (error) {
      resultBox.innerHTML = `<pre>Error: ${error.message}

Note: Clipboard access may require permissions.</pre>`;
      resultBox.classList.add('show');
    }
  }
}

