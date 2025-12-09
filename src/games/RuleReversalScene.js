// Rule Reversal Game - Rules change suddenly during gameplay

import BaseScene from '../scenes/BaseScene.js';

export default class RuleReversalScene extends BaseScene {
  constructor() {
    super('RuleReversalScene');
    this.score = 0;
    this.questionsAnswered = 0;
    this.ruleReversed = false;
    this.reverseAfter = 5; // Questions before rule reverses
  }

  create() {
    super.create();

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Title
    this.createText(centerX, 50, '规则反转', {
      fontSize: '36px',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    // Score
    this.scoreText = this.createText(centerX, 100, `得分: ${this.score}`, {
      fontSize: '24px',
      color: '#10b981'
    }).setOrigin(0.5);

    // Rule display
    this.ruleText = this.createText(centerX, 160, '规则: 选择较大的数字', {
      fontSize: '24px',
      color: '#f59e0b',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    // Number display
    this.numbersContainer = this.add.container(centerX, centerY);

    // Create answer buttons
    this.createNumberButtons();

    // Generate first question
    this.generateQuestion();
  }

  createNumberButtons() {
    this.numberButtons = [];
    const buttonWidth = 140;
    const buttonHeight = 140;
    const gap = 60;
    
    for (let i = 0; i < 2; i++) {
      const x = (i === 0 ? -buttonWidth / 2 - gap / 2 : buttonWidth / 2 + gap / 2);
      
      const button = this.add.rectangle(x, 0, buttonWidth, buttonHeight, 0x6366f1);
      button.setStrokeStyle(4, 0x4f46e5);
      button.setInteractive({ useHandCursor: true });

      const text = this.add.text(x, 0, '', {
        fontSize: '48px',
        color: '#ffffff',
        fontWeight: 'bold'
      }).setOrigin(0.5);

      button.on('pointerdown', () => this.checkAnswer(i));
      button.on('pointerover', () => {
        button.setScale(1.05);
        text.setScale(1.05);
      });
      button.on('pointerout', () => {
        button.setScale(1);
        text.setScale(1);
      });

      const container = this.add.container(0, 0);
      container.add([button, text]);
      this.numbersContainer.add(container);

      this.numberButtons.push({ rect: button, text: text });
    }
  }

  generateQuestion() {
    const num1 = Phaser.Math.Between(1, 99);
    let num2 = Phaser.Math.Between(1, 99);
    
    // Make sure numbers are different
    while (num2 === num1) {
      num2 = Phaser.Math.Between(1, 99);
    }

    this.currentNumbers = [num1, num2];
    
    this.numberButtons[0].text.setText(num1.toString());
    this.numberButtons[1].text.setText(num2.toString());

    // Check if should reverse rule
    if (this.questionsAnswered === this.reverseAfter && !this.ruleReversed) {
      this.reverseRule();
    }
  }

  reverseRule() {
    this.ruleReversed = true;
    this.ruleText.setText('规则: 选择较小的数字');
    this.ruleText.setColor('#ef4444');
    
    // Dramatic animation
    this.ruleText.setScale(1.5);
    this.tweens.add({
      targets: this.ruleText,
      scale: 1,
      duration: 500,
      ease: 'Back.out'
    });

    // Flash the screen
    const flash = this.add.rectangle(
      0, 0,
      this.cameras.main.width,
      this.cameras.main.height,
      0xff0000,
      0.3
    ).setOrigin(0, 0);

    this.tweens.add({
      targets: flash,
      alpha: 0,
      duration: 500,
      onComplete: () => flash.destroy()
    });
  }

  checkAnswer(index) {
    const selected = this.currentNumbers[index];
    const other = this.currentNumbers[1 - index];
    
    let correct = false;
    if (this.ruleReversed) {
      correct = selected < other;
    } else {
      correct = selected > other;
    }

    const button = this.numberButtons[index];

    if (correct) {
      button.rect.setFillStyle(0x10b981);
      this.score += 10;
      this.scoreText.setText(`得分: ${this.score}`);
      this.questionsAnswered++;

      this.time.delayedCall(300, () => {
        button.rect.setFillStyle(0x6366f1);
        this.generateQuestion();
      });
    } else {
      button.rect.setFillStyle(0xef4444);
      this.time.delayedCall(500, () => {
        this.gameOver();
      });
    }
  }

  gameOver() {
    this.numberButtons.forEach(btn => btn.rect.disableInteractive());

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    const overlay = this.add.rectangle(0, 0, this.cameras.main.width, this.cameras.main.height, 0x000000, 0.8)
      .setOrigin(0, 0);

    this.add.text(centerX, centerY - 100, '游戏结束', {
      fontSize: '48px',
      color: '#ef4444',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    this.add.text(centerX, centerY - 40, `最终得分: ${this.score}`, {
      fontSize: '32px',
      color: '#ffffff'
    }).setOrigin(0.5);

    const statusText = this.ruleReversed ? '成功适应规则反转！' : '在规则反转前结束';
    this.add.text(centerX, centerY, statusText, {
      fontSize: '20px',
      color: '#a0a0a0'
    }).setOrigin(0.5);

    const restartButton = this.add.rectangle(centerX, centerY + 70, 200, 60, 0x6366f1)
      .setInteractive({ useHandCursor: true });
    
    const restartText = this.add.text(centerX, centerY + 70, '再试一次', {
      fontSize: '24px',
      color: '#ffffff'
    }).setOrigin(0.5);

    restartButton.on('pointerdown', () => {
      this.scene.restart();
    });
  }
}

