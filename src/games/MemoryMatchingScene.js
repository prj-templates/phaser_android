// Memory Matching Game - 4x4 Grid with 8 Pairs

import BaseScene from '../scenes/BaseScene.js';

export default class MemoryMatchingScene extends BaseScene {
  constructor() {
    super('MemoryMatchingScene');
    this.cards = [];
    this.flippedCards = [];
    this.matchedPairs = 0;
    this.totalPairs = 8;
    this.canFlip = true;
    this.moves = 0;
  }

  create() {
    super.create();

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Title
    this.createText(centerX, 50, '记忆配对', {
      fontSize: '36px',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    // Moves counter
    this.movesText = this.createText(centerX, 100, '移动次数: 0', {
      fontSize: '24px'
    }).setOrigin(0.5);

    // Create card symbols (8 pairs = 16 cards)
    this.cardSymbols = ['🍎', '🍌', '🍇', '🍊', '🍓', '🍒', '🥝', '🍑'];
    
    // Duplicate for pairs and shuffle
    this.cardData = [...this.cardSymbols, ...this.cardSymbols];
    this.shuffleArray(this.cardData);

    // Create 4x4 grid
    this.createCardGrid(centerX, centerY);
  }

  createCardGrid(centerX, centerY) {
    const cardSize = 100;
    const gap = 15;
    const rows = 4;
    const cols = 4;
    
    const gridWidth = cols * cardSize + (cols - 1) * gap;
    const gridHeight = rows * cardSize + (rows - 1) * gap;
    const startX = centerX - gridWidth / 2 + cardSize / 2;
    const startY = centerY - gridHeight / 2 + cardSize / 2;

    let index = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = startX + col * (cardSize + gap);
        const y = startY + row * (cardSize + gap);
        
        const card = this.createCard(x, y, cardSize, this.cardData[index], index);
        this.cards.push(card);
        index++;
      }
    }
  }

  createCard(x, y, size, symbol, index) {
    const card = this.add.container(x, y);

    // Card background (face down)
    const back = this.add.rectangle(0, 0, size, size, 0x6366f1);
    back.setStrokeStyle(4, 0x4f46e5);

    // Card pattern on back
    const pattern = this.add.text(0, 0, '?', {
      fontSize: '48px',
      color: '#ffffff'
    }).setOrigin(0.5);

    // Card front (symbol)
    const front = this.add.rectangle(0, 0, size, size, 0xffffff);
    front.setStrokeStyle(4, 0xe5e7eb);
    front.setVisible(false);

    const symbolText = this.add.text(0, 0, symbol, {
      fontSize: '48px'
    }).setOrigin(0.5);
    symbolText.setVisible(false);

    card.add([back, pattern, front, symbolText]);

    // Store card data
    card.setData({
      symbol: symbol,
      index: index,
      isFlipped: false,
      isMatched: false,
      back: back,
      pattern: pattern,
      front: front,
      symbolText: symbolText
    });

    // Make interactive
    card.setSize(size, size);
    card.setInteractive({ useHandCursor: true });
    card.on('pointerdown', () => this.onCardClick(card));
    card.on('pointerover', () => {
      if (!card.getData('isFlipped') && !card.getData('isMatched')) {
        card.setScale(1.05);
      }
    });
    card.on('pointerout', () => {
      card.setScale(1);
    });

    return card;
  }

  onCardClick(card) {
    if (!this.canFlip) return;
    if (card.getData('isFlipped')) return;
    if (card.getData('isMatched')) return;
    if (this.flippedCards.length >= 2) return;

    // Flip the card
    this.flipCard(card, true);
    this.flippedCards.push(card);

    // Check for match when two cards are flipped
    if (this.flippedCards.length === 2) {
      this.moves++;
      this.movesText.setText(`移动次数: ${this.moves}`);
      this.canFlip = false;
      
      this.time.delayedCall(800, () => {
        this.checkMatch();
      });
    }
  }

  flipCard(card, faceUp) {
    card.setData('isFlipped', faceUp);
    
    const back = card.getData('back');
    const pattern = card.getData('pattern');
    const front = card.getData('front');
    const symbolText = card.getData('symbolText');

    if (faceUp) {
      // Show front
      back.setVisible(false);
      pattern.setVisible(false);
      front.setVisible(true);
      symbolText.setVisible(true);
    } else {
      // Show back
      back.setVisible(true);
      pattern.setVisible(true);
      front.setVisible(false);
      symbolText.setVisible(false);
    }
  }

  checkMatch() {
    const [card1, card2] = this.flippedCards;
    const symbol1 = card1.getData('symbol');
    const symbol2 = card2.getData('symbol');

    if (symbol1 === symbol2) {
      // Match!
      card1.setData('isMatched', true);
      card2.setData('isMatched', true);
      
      // Add green border to matched cards
      card1.getData('front').setStrokeStyle(4, 0x10b981);
      card2.getData('front').setStrokeStyle(4, 0x10b981);
      
      this.matchedPairs++;
      
      // Check if all pairs are matched
      if (this.matchedPairs === this.totalPairs) {
        this.time.delayedCall(500, () => {
          this.showVictory();
        });
      }
    } else {
      // No match - flip back
      this.time.delayedCall(200, () => {
        this.flipCard(card1, false);
        this.flipCard(card2, false);
      });
    }

    this.flippedCards = [];
    this.canFlip = true;
  }

  showVictory() {
    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Semi-transparent overlay
    const overlay = this.add.rectangle(0, 0, this.cameras.main.width, this.cameras.main.height, 0x000000, 0.8)
      .setOrigin(0, 0);

    // Victory container
    const victoryContainer = this.add.container(centerX, centerY);

    // Victory message
    const victoryText = this.add.text(0, -80, '🎉 恭喜！', {
      fontSize: '64px',
      fontWeight: 'bold',
      color: '#10b981'
    }).setOrigin(0.5);

    const movesText = this.add.text(0, 0, `完成步数: ${this.moves}`, {
      fontSize: '32px',
      color: '#ffffff'
    }).setOrigin(0.5);

    const rating = this.getRating(this.moves);
    const ratingText = this.add.text(0, 50, rating, {
      fontSize: '48px'
    }).setOrigin(0.5);

    // Restart button
    const restartButton = this.add.rectangle(0, 130, 200, 60, 0x6366f1)
      .setInteractive({ useHandCursor: true });
    
    const restartText = this.add.text(0, 130, '再玩一次', {
      fontSize: '24px',
      color: '#ffffff'
    }).setOrigin(0.5);

    restartButton.on('pointerdown', () => {
      this.scene.restart();
    });

    restartButton.on('pointerover', () => {
      restartButton.setScale(1.05);
      restartText.setScale(1.05);
    });

    restartButton.on('pointerout', () => {
      restartButton.setScale(1);
      restartText.setScale(1);
    });

    victoryContainer.add([victoryText, movesText, ratingText, restartButton, restartText]);
  }

  getRating(moves) {
    if (moves <= 12) return '⭐⭐⭐';
    if (moves <= 18) return '⭐⭐';
    return '⭐';
  }

  shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
}

