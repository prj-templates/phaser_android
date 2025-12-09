// Sequence Memory Game - Remember and repeat sequences

import BaseScene from '../scenes/BaseScene.js';

export default class SequenceMemoryScene extends BaseScene {
  constructor() {
    super('SequenceMemoryScene');
    this.sequence = [];
    this.playerSequence = [];
    this.level = 1;
    this.isShowingSequence = false;
    this.colors = [
      { color: 0xff6b6b, name: '红' },
      { color: 0x4ecdc4, name: '青' },
      { color: 0xffe66d, name: '黄' },
      { color: 0x95e1d3, name: '绿' }
    ];
    this.buttons = [];
  }

  create() {
    super.create();

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Title
    this.createText(centerX, 50, '序列记忆', {
      fontSize: '36px',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    // Level text
    this.levelText = this.createText(centerX, 100, `等级: ${this.level}`, {
      fontSize: '24px'
    }).setOrigin(0.5);

    // Instructions
    this.instructionText = this.createText(centerX, 150, '观察序列...', {
      fontSize: '20px',
      color: '#4ecdc4'
    }).setOrigin(0.5);

    // Create color buttons
    this.createColorButtons(centerX, centerY);

    // Start first sequence
    this.time.delayedCall(1000, () => {
      this.startNewRound();
    });
  }

  createColorButtons(centerX, centerY) {
    const buttonSize = 120;
    const gap = 30;
    const totalWidth = (buttonSize * 4) + (gap * 3);
    const startX = centerX - totalWidth / 2 + buttonSize / 2;

    this.colors.forEach((colorData, index) => {
      const x = startX + index * (buttonSize + gap);
      const y = centerY + 50;

      const button = this.add.rectangle(x, y, buttonSize, buttonSize, colorData.color);
      button.setStrokeStyle(4, 0xffffff);
      button.setInteractive({ useHandCursor: true });
      button.setData('index', index);
      button.setAlpha(0.7);

      button.on('pointerdown', () => this.onButtonClick(index));
      button.on('pointerover', () => {
        if (!this.isShowingSequence) {
          button.setScale(1.05);
        }
      });
      button.on('pointerout', () => {
        button.setScale(1);
      });

      this.buttons.push(button);
    });
  }

  startNewRound() {
    this.playerSequence = [];
    this.addToSequence();
    this.showSequence();
  }

  addToSequence() {
    const randomIndex = Phaser.Math.Between(0, 3);
    this.sequence.push(randomIndex);
  }

  async showSequence() {
    this.isShowingSequence = true;
    this.instructionText.setText('观察序列...');
    
    // Disable buttons during sequence
    this.buttons.forEach(btn => btn.disableInteractive());

    await this.delay(500);

    for (let i = 0; i < this.sequence.length; i++) {
      const index = this.sequence[i];
      await this.highlightButton(index);
      await this.delay(200);
    }

    await this.delay(500);

    this.isShowingSequence = false;
    this.instructionText.setText('重复序列！');
    this.buttons.forEach(btn => btn.setInteractive({ useHandCursor: true }));
  }

  async highlightButton(index) {
    const button = this.buttons[index];
    button.setAlpha(1);
    button.setScale(1.1);
    
    await this.delay(400);
    
    button.setAlpha(0.7);
    button.setScale(1);
  }

  onButtonClick(index) {
    if (this.isShowingSequence) return;

    this.playerSequence.push(index);
    this.highlightButton(index);

    // Check if correct
    const currentStep = this.playerSequence.length - 1;
    if (this.playerSequence[currentStep] !== this.sequence[currentStep]) {
      // Wrong!
      this.gameover();
      return;
    }

    // Check if sequence complete
    if (this.playerSequence.length === this.sequence.length) {
      this.level++;
      this.levelText.setText(`等级: ${this.level}`);
      this.instructionText.setText('正确！准备下一轮...');
      
      this.time.delayedCall(1000, () => {
        this.startNewRound();
      });
    }
  }

  gameover() {
    this.isShowingSequence = true;
    this.buttons.forEach(btn => btn.disableInteractive());
    
    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    const overlay = this.add.rectangle(0, 0, this.cameras.main.width, this.cameras.main.height, 0x000000, 0.8)
      .setOrigin(0, 0);

    const gameoverText = this.add.text(centerX, centerY - 80, '游戏结束', {
      fontSize: '48px',
      color: '#ef4444',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    const scoreText = this.add.text(centerX, centerY - 20, `到达等级: ${this.level}`, {
      fontSize: '32px',
      color: '#ffffff'
    }).setOrigin(0.5);

    const restartButton = this.add.rectangle(centerX, centerY + 60, 200, 60, 0x6366f1)
      .setInteractive({ useHandCursor: true });
    
    const restartText = this.add.text(centerX, centerY + 60, '再试一次', {
      fontSize: '24px',
      color: '#ffffff'
    }).setOrigin(0.5);

    restartButton.on('pointerdown', () => {
      this.scene.restart();
    });
  }

  delay(ms) {
    return new Promise(resolve => this.time.delayedCall(ms, resolve));
  }
}

