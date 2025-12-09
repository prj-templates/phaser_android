// Color Match Game - Stroop Effect

import BaseScene from '../scenes/BaseScene.js';

export default class ColorMatchScene extends BaseScene {
  constructor() {
    super('ColorMatchScene');
    this.score = 0;
    this.timeLeft = 45;
    this.colorWords = [
      { word: '红色', color: 0xff6b6b, colorName: 'red' },
      { word: '蓝色', color: 0x4ecdc4, colorName: 'blue' },
      { word: '黄色', color: 0xffe66d, colorName: 'yellow' },
      { word: '绿色', color: 0x95e1d3, colorName: 'green' }
    ];
  }

  create() {
    super.create();

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Title
    this.createText(centerX, 50, '颜色匹配', {
      fontSize: '36px',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    // Score and timer
    this.scoreText = this.createText(centerX - 200, 100, `得分: ${this.score}`, {
      fontSize: '24px',
      color: '#10b981'
    }).setOrigin(0.5);

    this.timerText = this.createText(centerX + 200, 100, `时间: ${this.timeLeft}`, {
      fontSize: '24px',
      color: '#f59e0b'
    }).setOrigin(0.5);

    // Instruction
    this.instructionText = this.createText(centerX, 160, '文字与颜色一致吗？', {
      fontSize: '20px',
      color: '#a0a0a0'
    }).setOrigin(0.5);

    // Word display area
    this.wordDisplay = this.add.container(centerX, centerY - 30);
    const displayBg = this.add.rectangle(0, 0, 400, 150, 0x2d2d44);
    displayBg.setStrokeStyle(3, 0x4f46e5);
    this.wordText = this.add.text(0, 0, '', {
      fontSize: '56px',
      fontWeight: 'bold'
    }).setOrigin(0.5);
    this.wordDisplay.add([displayBg, this.wordText]);

    // Answer buttons
    this.createAnswerButtons(centerX, centerY + 120);

    // Start timer
    this.timerEvent = this.time.addEvent({
      delay: 1000,
      callback: this.updateTimer,
      callbackScope: this,
      loop: true
    });

    // Generate first word
    this.generateWord();
  }

  createAnswerButtons(centerX, y) {
    const buttonWidth = 180;
    const buttonHeight = 70;
    const gap = 40;

    // Yes button
    const yesButton = this.add.rectangle(
      centerX - buttonWidth / 2 - gap / 2,
      y,
      buttonWidth,
      buttonHeight,
      0x10b981
    );
    yesButton.setStrokeStyle(3, 0x059669);
    yesButton.setInteractive({ useHandCursor: true });

    const yesText = this.add.text(
      centerX - buttonWidth / 2 - gap / 2,
      y,
      '✓ 一致',
      { fontSize: '32px', color: '#ffffff', fontWeight: 'bold' }
    ).setOrigin(0.5);

    yesButton.on('pointerdown', () => this.checkAnswer(true));
    yesButton.on('pointerover', () => {
      yesButton.setScale(1.05);
      yesText.setScale(1.05);
    });
    yesButton.on('pointerout', () => {
      yesButton.setScale(1);
      yesText.setScale(1);
    });

    // No button
    const noButton = this.add.rectangle(
      centerX + buttonWidth / 2 + gap / 2,
      y,
      buttonWidth,
      buttonHeight,
      0xef4444
    );
    noButton.setStrokeStyle(3, 0xdc2626);
    noButton.setInteractive({ useHandCursor: true });

    const noText = this.add.text(
      centerX + buttonWidth / 2 + gap / 2,
      y,
      '✗ 不一致',
      { fontSize: '32px', color: '#ffffff', fontWeight: 'bold' }
    ).setOrigin(0.5);

    noButton.on('pointerdown', () => this.checkAnswer(false));
    noButton.on('pointerover', () => {
      noButton.setScale(1.05);
      noText.setScale(1.05);
    });
    noButton.on('pointerout', () => {
      noButton.setScale(1);
      noText.setScale(1);
    });

    this.yesButton = yesButton;
    this.noButton = noButton;
  }

  generateWord() {
    const wordData = Phaser.Utils.Array.GetRandom(this.colorWords);
    const displayColor = Phaser.Utils.Array.GetRandom(this.colorWords);

    this.wordText.setText(wordData.word);
    this.wordText.setColor('#' + displayColor.color.toString(16).padStart(6, '0'));

    // Store if they match
    this.isMatch = wordData.colorName === displayColor.colorName;
  }

  checkAnswer(userSaysMatch) {
    const correct = userSaysMatch === this.isMatch;

    if (correct) {
      this.score += 10;
      this.scoreText.setText(`得分: ${this.score}`);
      
      // Flash the word display green
      this.wordDisplay.list[0].setFillStyle(0x10b981);
    } else {
      this.score = Math.max(0, this.score - 5);
      this.scoreText.setText(`得分: ${this.score}`);
      
      // Flash the word display red
      this.wordDisplay.list[0].setFillStyle(0xef4444);
    }

    this.time.delayedCall(200, () => {
      this.wordDisplay.list[0].setFillStyle(0x2d2d44);
      this.generateWord();
    });
  }

  updateTimer() {
    this.timeLeft--;
    this.timerText.setText(`时间: ${this.timeLeft}`);

    if (this.timeLeft <= 0) {
      this.gameOver();
    }
  }

  gameOver() {
    this.timerEvent.remove();
    this.yesButton.disableInteractive();
    this.noButton.disableInteractive();

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    const overlay = this.add.rectangle(0, 0, this.cameras.main.width, this.cameras.main.height, 0x000000, 0.8)
      .setOrigin(0, 0);

    this.add.text(centerX, centerY - 80, '时间到！', {
      fontSize: '48px',
      color: '#f59e0b',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    this.add.text(centerX, centerY - 20, `最终得分: ${this.score}`, {
      fontSize: '32px',
      color: '#ffffff'
    }).setOrigin(0.5);

    const restartButton = this.add.rectangle(centerX, centerY + 60, 200, 60, 0x6366f1)
      .setInteractive({ useHandCursor: true });
    
    const restartText = this.add.text(centerX, centerY + 60, '再玩一次', {
      fontSize: '24px',
      color: '#ffffff'
    }).setOrigin(0.5);

    restartButton.on('pointerdown', () => {
      this.scene.restart();
    });
  }
}

