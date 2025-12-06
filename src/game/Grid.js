import Gem from './Gem.js';

export default class Grid {
  constructor(scene, config) {
    this.scene = scene;
    this.x = config.x;
    this.y = config.y;
    this.rows = config.rows;
    this.cols = config.cols;
    this.gemSize = config.gemSize;
    
    this.gems = [];
    this.selectedGem = null;
    this.isProcessing = false;
    
    this.initialize();
  }

  initialize() {
    const startX = this.x - (this.cols * this.gemSize) / 2 + this.gemSize / 2;
    const startY = this.y - (this.rows * this.gemSize) / 2 + this.gemSize / 2;
    
    // Create grid
    for (let row = 0; row < this.rows; row++) {
      this.gems[row] = [];
      for (let col = 0; col < this.cols; col++) {
        const x = startX + col * this.gemSize;
        const y = startY + row * this.gemSize;
        
        const gem = new Gem(this.scene, x, y, this.gemSize, row, col);
        this.gems[row][col] = gem;
        
        gem.on('selected', () => this.onGemSelected(gem));
      }
    }
    
    // Make sure there are no initial matches
    this.removeInitialMatches();
  }

  removeInitialMatches() {
    let hasMatches = true;
    let iterations = 0;
    const maxIterations = 100;
    
    while (hasMatches && iterations < maxIterations) {
      hasMatches = false;
      iterations++;
      
      for (let row = 0; row < this.rows; row++) {
        for (let col = 0; col < this.cols; col++) {
          const matches = this.getMatches(row, col);
          if (matches.length >= 3) {
            this.gems[row][col].randomizeType();
            hasMatches = true;
          }
        }
      }
    }
  }

  onGemSelected(gem) {
    if (this.isProcessing) return;
    
    if (!this.selectedGem) {
      // First gem selected
      this.selectedGem = gem;
      gem.select();
    } else {
      // Second gem selected
      if (this.areAdjacent(this.selectedGem, gem)) {
        // Swap gems
        this.swapGems(this.selectedGem, gem);
      }
      
      this.selectedGem.deselect();
      this.selectedGem = null;
    }
  }

  areAdjacent(gem1, gem2) {
    const rowDiff = Math.abs(gem1.row - gem2.row);
    const colDiff = Math.abs(gem1.col - gem2.col);
    
    return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
  }

  async swapGems(gem1, gem2) {
    this.isProcessing = true;
    
    // Swap in array
    const tempRow = gem1.row;
    const tempCol = gem1.col;
    
    this.gems[gem1.row][gem1.col] = gem2;
    this.gems[gem2.row][gem2.col] = gem1;
    
    gem1.row = gem2.row;
    gem1.col = gem2.col;
    gem2.row = tempRow;
    gem2.col = tempCol;
    
    // Animate swap
    await Promise.all([
      gem1.moveTo(gem1.col, gem1.row, this.getWorldX(gem1.col), this.getWorldY(gem1.row)),
      gem2.moveTo(gem2.col, gem2.row, this.getWorldX(gem2.col), this.getWorldY(gem2.row))
    ]);
    
    // Check for matches
    const matches1 = this.getMatches(gem1.row, gem1.col);
    const matches2 = this.getMatches(gem2.row, gem2.col);
    
    if (matches1.length < 3 && matches2.length < 3) {
      // No matches, swap back
      await this.swapBack(gem1, gem2);
      this.scene.audioManager.playSound('invalid');
    } else {
      // Valid move
      this.scene.audioManager.playSound('swap');
      this.scene.scoreManager.decrementMoves();
      await this.processMatches();
    }
    
    this.isProcessing = false;
  }

  async swapBack(gem1, gem2) {
    // Swap back in array
    const tempRow = gem1.row;
    const tempCol = gem1.col;
    
    this.gems[gem1.row][gem1.col] = gem2;
    this.gems[gem2.row][gem2.col] = gem1;
    
    gem1.row = gem2.row;
    gem1.col = gem2.col;
    gem2.row = tempRow;
    gem2.col = tempCol;
    
    // Animate
    await Promise.all([
      gem1.moveTo(gem1.col, gem1.row, this.getWorldX(gem1.col), this.getWorldY(gem1.row)),
      gem2.moveTo(gem2.col, gem2.row, this.getWorldX(gem2.col), this.getWorldY(gem2.row))
    ]);
  }

  async processMatches() {
    let totalMatches = 0;
    
    while (true) {
      const allMatches = this.findAllMatches();
      
      if (allMatches.length === 0) break;
      
      totalMatches += allMatches.length;
      
      // Remove matched gems
      await this.removeMatches(allMatches);
      
      // Drop gems
      await this.dropGems();
      
      // Fill empty spaces
      await this.fillEmpty();
      
      // Small delay before checking for new matches
      await this.delay(200);
    }
    
    if (totalMatches > 0) {
      this.scene.audioManager.playSound('match');
    }
  }

  findAllMatches() {
    const matched = new Set();
    
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        const matches = this.getMatches(row, col);
        if (matches.length >= 3) {
          matches.forEach(gem => matched.add(gem));
        }
      }
    }
    
    return Array.from(matched);
  }

  getMatches(row, col) {
    const gem = this.gems[row][col];
    const matches = [gem];
    
    // Check horizontal
    let left = col - 1;
    while (left >= 0 && this.gems[row][left].type === gem.type) {
      matches.push(this.gems[row][left]);
      left--;
    }
    
    let right = col + 1;
    while (right < this.cols && this.gems[row][right].type === gem.type) {
      matches.push(this.gems[row][right]);
      right++;
    }
    
    if (matches.length >= 3) {
      return matches;
    }
    
    // Check vertical
    const verticalMatches = [gem];
    let up = row - 1;
    while (up >= 0 && this.gems[up][col].type === gem.type) {
      verticalMatches.push(this.gems[up][col]);
      up--;
    }
    
    let down = row + 1;
    while (down < this.rows && this.gems[down][col].type === gem.type) {
      verticalMatches.push(this.gems[down][col]);
      down++;
    }
    
    if (verticalMatches.length >= 3) {
      return verticalMatches;
    }
    
    return [];
  }

  async removeMatches(matches) {
    const promises = matches.map(gem => {
      this.scene.scoreManager.addScore(10 * matches.length);
      this.scene.particleManager.explode(gem.sprite.x, gem.sprite.y, gem.type);
      return gem.destroy();
    });
    
    await Promise.all(promises);
  }

  async dropGems() {
    const promises = [];
    
    for (let col = 0; col < this.cols; col++) {
      let emptyRow = this.rows - 1;
      
      for (let row = this.rows - 1; row >= 0; row--) {
        const gem = this.gems[row][col];
        
        if (gem && gem.sprite.active) {
          if (row !== emptyRow) {
            // Move gem down
            this.gems[emptyRow][col] = gem;
            this.gems[row][col] = null;
            gem.row = emptyRow;
            
            const worldY = this.getWorldY(emptyRow);
            promises.push(gem.moveTo(col, emptyRow, gem.sprite.x, worldY));
          }
          emptyRow--;
        }
      }
    }
    
    await Promise.all(promises);
  }

  async fillEmpty() {
    const promises = [];
    
    for (let col = 0; col < this.cols; col++) {
      for (let row = 0; row < this.rows; row++) {
        if (!this.gems[row][col] || !this.gems[row][col].sprite.active) {
          const x = this.getWorldX(col);
          const y = this.getWorldY(row);
          
          const gem = new Gem(this.scene, x, y - 200, this.gemSize, row, col);
          this.gems[row][col] = gem;
          
          gem.on('selected', () => this.onGemSelected(gem));
          
          promises.push(gem.moveTo(col, row, x, y));
        }
      }
    }
    
    await Promise.all(promises);
  }

  getWorldX(col) {
    const startX = this.x - (this.cols * this.gemSize) / 2 + this.gemSize / 2;
    return startX + col * this.gemSize;
  }

  getWorldY(row) {
    const startY = this.y - (this.rows * this.gemSize) / 2 + this.gemSize / 2;
    return startY + row * this.gemSize;
  }

  delay(ms) {
    return new Promise(resolve => this.scene.time.delayedCall(ms, resolve));
  }

  update() {
    // Update logic if needed
  }
}

