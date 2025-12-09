// Number Bonds Game - Find pairs that sum to target

import BaseScene from '../scenes/BaseScene.js';

export default class NumberBondsScene extends BaseScene {
  constructor() {
    super('NumberBondsScene');
    this.score = 0;
    this.level = 1;
    this.targetNumber = 10;
    this.numbers = [];
    this.selectedNumbers = [];
  }

  create() {
    super.create();

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Title
    this.createText(centerX, 50, '数字配对', {
      fontSize: '36px',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    // Score and level
    this.scoreText = this.createText(centerX - 150, 100, `得分: ${this.score}`, {
      fontSize: '24px',
      color: '#10b981'
    }).setOrigin(0.5);

    this.levelText = this.createText(centerX + 150, 100, `等级: ${this.level}`, {
      fontSize: '24px',
      color: '#f59e0b'
    }).setOrigin(0.5);

    // Target display
    this.targetText = this.createText(centerX, 180, `目标: ${this.targetNumber}`, {
      fontSize: '40px',
      fontWeight: 'bold',
      color: '#6366f1'
    }).setOrigin(0.5);

    this.instructionText = this.createText(centerX, 230, '选择两个数字相加等于目标', {
      fontSize: '18px',
      color: '#a0a0a0'
    }).setOrigin(0.5);

    // Generate numbers
    this.generateNumbers();
  }

  generateNumbers() {
    // Clear existing numbers
    if (this.numberCircles) {
      this.numberCircles.forEach(circle => circle.destroy());
    }

    this.numbers = [];
    this.selectedNumbers = [];
    this.numberCircles = [];

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Generate number set with at least one valid pair
    const firstNum = Phaser.Math.Between(1, this.targetNumber - 1);
    const secondNum = this.targetNumber - firstNum;
    
    this.numbers = [firstNum, secondNum];

    // Add random numbers
    while (this.numbers.length < 8) {
      const num = Phaser.Math.Between(1, this.targetNumber * 2);
      if (!this.numbers.includes(num)) {
        this.numbers.push(num);
      }
    }

    // Shuffle
    Phaser.Utils.Array.Shuffle(this.numbers);

    // Display numbers in a circle pattern
    const radius = 180;
    const angleStep = (Math.PI * 2) / 8;

    this.numbers.forEach((num, index) => {
      const angle = angleStep * index - Math.PI / 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius + 50;

      const circle = this.add.circle(x, y, 40, 0x6366f1);
      circle.setStrokeStyle(3, 0x4f46e5);
      circle.setInteractive({ useHandCursor: true });

      const text = this.add.text(x, y, num.toString(), {
        fontSize: '28px',
        color: '#ffffff',
        fontWeight: 'bold'
      }).setOrigin(0.5);

      circle.setData({ number: num, text: text, index: index });

      circle.on('pointerdown', () => this.selectNumber(circle));
      circle.on('pointerover', () => {
        if (!circle.getData('selected')) {
          circle.setScale(1.1);
          text.setScale(1.1);
        }
      });
      circle.on('pointerout', () => {
        if (!circle.getData('selected')) {
          circle.setScale(1);
          text.setScale(1);
        }
      });

      this.numberCircles.push({ circle, text, number: num });
    });
  }

  selectNumber(circle) {
    if (circle.getData('selected')) {
      // Deselect
      circle.setData('selected', false);
      circle.setFillStyle(0x6366f1);
      const index = this.selectedNumbers.indexOf(circle);
      if (index > -1) {
        this.selectedNumbers.splice(index, 1);
      }
      return;
    }

    if (this.selectedNumbers.length >= 2) {
      return;
    }

    // Select
    circle.setData('selected', true);
    circle.setFillStyle(0xf59e0b);
    this.selectedNumbers.push(circle);

    // Check if two selected
    if (this.selectedNumbers.length === 2) {
      this.time.delayedCall(300, () => {
        this.checkSum();
      });
    }
  }

  checkSum() {
    const num1 = this.selectedNumbers[0].getData('number');
    const num2 = this.selectedNumbers[1].getData('number');
    const sum = num1 + num2;

    if (sum === this.targetNumber) {
      // Correct!
      this.score += 10 * this.level;
      this.scoreText.setText(`得分: ${this.score}`);

      // Flash green
      this.selectedNumbers.forEach(circle => {
        circle.setFillStyle(0x10b981);
      });

      this.time.delayedCall(500, () => {
        this.nextLevel();
      });
    } else {
      // Wrong
      this.selectedNumbers.forEach(circle => {
        circle.setData('selected', false);
        circle.setFillStyle(0xef4444);
      });

      this.time.delayedCall(500, () => {
        this.selectedNumbers.forEach(circle => {
          circle.setFillStyle(0x6366f1);
        });
        this.selectedNumbers = [];
      });
    }
  }

  nextLevel() {
    this.level++;
    this.levelText.setText(`等级: ${this.level}`);
    
    // Increase difficulty
    this.targetNumber = 10 + (this.level - 1) * 5;
    this.targetText.setText(`目标: ${this.targetNumber}`);

    this.generateNumbers();
  }
}

