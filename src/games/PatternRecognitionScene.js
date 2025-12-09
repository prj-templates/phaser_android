// Pattern Recognition Game - Find the pattern in sequences

import BaseScene from '../scenes/BaseScene.js';

export default class PatternRecognitionScene extends BaseScene {
  constructor() {
    super('PatternRecognitionScene');
    this.score = 0;
    this.level = 1;
    this.patterns = [
      { type: 'increment', name: '递增' },
      { type: 'decrement', name: '递减' },
      { type: 'double', name: '翻倍' },
      { type: 'alternate', name: '交替' }
    ];
  }

  create() {
    super.create();

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Title
    this.createText(centerX, 50, '模式识别', {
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

    // Instruction
    this.instructionText = this.createText(centerX, 160, '找出序列中的规律，选择下一个数字', {
      fontSize: '18px',
      color: '#a0a0a0'
    }).setOrigin(0.5);

    // Sequence display
    this.sequenceContainer = this.add.container(centerX, centerY - 50);

    // Answer options
    this.createAnswerOptions(centerX, centerY + 80);

    // Generate first pattern
    this.generatePattern();
  }

  generatePattern() {
    const pattern = Phaser.Utils.Array.GetRandom(this.patterns);
    const startNum = Phaser.Math.Between(1, 10);
    
    let sequence = [];
    let nextValue;

    switch (pattern.type) {
      case 'increment':
        const step = Phaser.Math.Between(2, 5);
        for (let i = 0; i < 4; i++) {
          sequence.push(startNum + i * step);
        }
        nextValue = startNum + 4 * step;
        break;
        
      case 'decrement':
        const decStep = Phaser.Math.Between(2, 4);
        const decStart = Phaser.Math.Between(20, 30);
        for (let i = 0; i < 4; i++) {
          sequence.push(decStart - i * decStep);
        }
        nextValue = decStart - 4 * decStep;
        break;
        
      case 'double':
        let doubleVal = Phaser.Math.Between(1, 3);
        for (let i = 0; i < 4; i++) {
          sequence.push(doubleVal);
          doubleVal *= 2;
        }
        nextValue = doubleVal;
        break;
        
      case 'alternate':
        const altNum1 = Phaser.Math.Between(1, 10);
        const altNum2 = Phaser.Math.Between(11, 20);
        for (let i = 0; i < 4; i++) {
          sequence.push(i % 2 === 0 ? altNum1 : altNum2);
        }
        nextValue = altNum1;
        break;
    }

    this.currentAnswer = nextValue;
    this.displaySequence(sequence);
    this.generateAnswerOptions(nextValue);
  }

  displaySequence(sequence) {
    this.sequenceContainer.removeAll(true);
    
    const boxWidth = 80;
    const gap = 20;
    const totalWidth = sequence.length * boxWidth + (sequence.length - 1) * gap + boxWidth + gap;
    const startX = -totalWidth / 2 + boxWidth / 2;

    sequence.forEach((num, index) => {
      const x = startX + index * (boxWidth + gap);
      
      const box = this.add.rectangle(0, 0, boxWidth, boxWidth, 0x6366f1);
      box.setStrokeStyle(3, 0x4f46e5);
      
      const text = this.add.text(0, 0, num.toString(), {
        fontSize: '32px',
        color: '#ffffff',
        fontWeight: 'bold'
      }).setOrigin(0.5);

      const container = this.add.container(x, 0);
      container.add([box, text]);
      this.sequenceContainer.add(container);
    });

    // Add question mark box
    const x = startX + sequence.length * (boxWidth + gap);
    const questionBox = this.add.rectangle(0, 0, boxWidth, boxWidth, 0xf59e0b);
    questionBox.setStrokeStyle(3, 0xd97706);
    
    const questionText = this.add.text(0, 0, '?', {
      fontSize: '40px',
      color: '#ffffff',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    const questionContainer = this.add.container(x, 0);
    questionContainer.add([questionBox, questionText]);
    this.sequenceContainer.add(questionContainer);
  }

  createAnswerOptions(centerX, startY) {
    this.answerButtons = [];
    const buttonWidth = 100;
    const buttonHeight = 70;
    const gap = 20;

    for (let i = 0; i < 4; i++) {
      const x = centerX - (buttonWidth * 2 + gap * 1.5) + i * (buttonWidth + gap);
      
      const button = this.add.rectangle(x, startY, buttonWidth, buttonHeight, 0x2d2d44);
      button.setStrokeStyle(3, 0x4f46e5);
      button.setInteractive({ useHandCursor: true });

      const text = this.add.text(x, startY, '', {
        fontSize: '28px',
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

  generateAnswerOptions(correctAnswer) {
    const options = [correctAnswer];
    
    while (options.length < 4) {
      const offset = Phaser.Math.Between(-5, 10);
      const wrongAnswer = correctAnswer + offset;
      if (wrongAnswer > 0 && !options.includes(wrongAnswer)) {
        options.push(wrongAnswer);
      }
    }

    Phaser.Utils.Array.Shuffle(options);

    this.answerButtons.forEach((button, index) => {
      button.text.setText(options[index].toString());
      button.isCorrect = options[index] === correctAnswer;
    });
  }

  checkAnswer(index) {
    const button = this.answerButtons[index];
    
    // Disable all buttons
    this.answerButtons.forEach(btn => btn.rect.disableInteractive());

    if (button.isCorrect) {
      // Correct!
      button.rect.setFillStyle(0x10b981);
      this.score += 10 * this.level;
      this.scoreText.setText(`得分: ${this.score}`);
      
      this.time.delayedCall(1000, () => {
        this.level++;
        this.levelText.setText(`等级: ${this.level}`);
        this.resetButtons();
        this.generatePattern();
      });
    } else {
      // Wrong
      button.rect.setFillStyle(0xef4444);
      
      // Show correct answer
      this.answerButtons.forEach(btn => {
        if (btn.isCorrect) {
          btn.rect.setFillStyle(0x10b981);
        }
      });
      
      this.time.delayedCall(1500, () => {
        this.gameOver();
      });
    }
  }

  resetButtons() {
    this.answerButtons.forEach(btn => {
      btn.rect.setFillStyle(0x2d2d44);
      btn.rect.setInteractive({ useHandCursor: true });
    });
  }

  gameOver() {
    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    const overlay = this.add.rectangle(0, 0, this.cameras.main.width, this.cameras.main.height, 0x000000, 0.8)
      .setOrigin(0, 0);

    this.add.text(centerX, centerY - 80, '游戏结束', {
      fontSize: '48px',
      color: '#ef4444',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    this.add.text(centerX, centerY - 20, `最终得分: ${this.score}`, {
      fontSize: '32px',
      color: '#ffffff'
    }).setOrigin(0.5);

    this.add.text(centerX, centerY + 20, `到达等级: ${this.level}`, {
      fontSize: '24px',
      color: '#a0a0a0'
    }).setOrigin(0.5);

    const restartButton = this.add.rectangle(centerX, centerY + 80, 200, 60, 0x6366f1)
      .setInteractive({ useHandCursor: true });
    
    const restartText = this.add.text(centerX, centerY + 80, '再试一次', {
      fontSize: '24px',
      color: '#ffffff'
    }).setOrigin(0.5);

    restartButton.on('pointerdown', () => {
      this.scene.restart();
    });
  }
}

