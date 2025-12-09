// Quick Math Game - Solve arithmetic problems quickly

import BaseScene from '../scenes/BaseScene.js';

export default class QuickMathScene extends BaseScene {
  constructor() {
    super('QuickMathScene');
    this.score = 0;
    this.timeLeft = 60;
    this.currentProblem = null;
  }

  create() {
    super.create();

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Title
    this.createText(centerX, 50, '快速算术', {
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

    // Problem display
    this.problemText = this.createText(centerX, centerY - 80, '', {
      fontSize: '48px',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    // Answer buttons
    this.createAnswerButtons(centerX, centerY + 50);

    // Start timer
    this.timerEvent = this.time.addEvent({
      delay: 1000,
      callback: this.updateTimer,
      callbackScope: this,
      loop: true
    });

    // Generate first problem
    this.generateProblem();
  }

  createAnswerButtons(centerX, startY) {
    this.answerButtons = [];
    const buttonWidth = 150;
    const buttonHeight = 60;
    const gap = 30;
    
    for (let i = 0; i < 4; i++) {
      const row = Math.floor(i / 2);
      const col = i % 2;
      const x = centerX - buttonWidth - gap / 2 + col * (buttonWidth + gap);
      const y = startY + row * (buttonHeight + gap);

      const button = this.add.rectangle(x, y, buttonWidth, buttonHeight, 0x6366f1);
      button.setStrokeStyle(3, 0x4f46e5);
      button.setInteractive({ useHandCursor: true });

      const text = this.add.text(x, y, '', {
        fontSize: '32px',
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

      this.answerButtons.push({ rect: button, text: text });
    }
  }

  generateProblem() {
    const operations = ['+', '-', '×'];
    const operation = Phaser.Utils.Array.GetRandom(operations);
    
    let num1, num2, correctAnswer;
    
    if (operation === '+') {
      num1 = Phaser.Math.Between(1, 50);
      num2 = Phaser.Math.Between(1, 50);
      correctAnswer = num1 + num2;
    } else if (operation === '-') {
      num1 = Phaser.Math.Between(10, 50);
      num2 = Phaser.Math.Between(1, num1);
      correctAnswer = num1 - num2;
    } else { // ×
      num1 = Phaser.Math.Between(2, 12);
      num2 = Phaser.Math.Between(2, 12);
      correctAnswer = num1 * num2;
    }

    this.problemText.setText(`${num1} ${operation} ${num2} = ?`);

    // Generate answer options
    const answers = [correctAnswer];
    while (answers.length < 4) {
      const offset = Phaser.Math.Between(-10, 10);
      const wrongAnswer = correctAnswer + offset;
      if (wrongAnswer > 0 && !answers.includes(wrongAnswer)) {
        answers.push(wrongAnswer);
      }
    }

    // Shuffle answers
    Phaser.Utils.Array.Shuffle(answers);

    // Set button texts
    this.answerButtons.forEach((button, index) => {
      button.text.setText(answers[index].toString());
      button.correctAnswer = answers[index] === correctAnswer;
    });
  }

  checkAnswer(index) {
    const button = this.answerButtons[index];
    
    if (button.correctAnswer) {
      // Correct!
      this.score += 10;
      this.scoreText.setText(`得分: ${this.score}`);
      
      // Flash green
      button.rect.setFillStyle(0x10b981);
      this.time.delayedCall(200, () => {
        button.rect.setFillStyle(0x6366f1);
        this.generateProblem();
      });
    } else {
      // Wrong!
      this.score = Math.max(0, this.score - 5);
      this.scoreText.setText(`得分: ${this.score}`);
      
      // Flash red
      button.rect.setFillStyle(0xef4444);
      this.time.delayedCall(200, () => {
        button.rect.setFillStyle(0x6366f1);
      });
    }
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

