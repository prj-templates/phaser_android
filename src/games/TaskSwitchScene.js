// Task Switch Game - Alternate between different sorting rules

import BaseScene from '../scenes/BaseScene.js';

export default class TaskSwitchScene extends BaseScene {
  constructor() {
    super('TaskSwitchScene');
    this.score = 0;
    this.currentTask = 'shape'; // 'shape' or 'color'
    this.shapes = ['circle', 'square', 'triangle'];
    this.colors = [0xff6b6b, 0x4ecdc4, 0xffe66d];
    this.colorNames = ['red', 'blue', 'yellow'];
    this.taskSwitchInterval = 5;
    this.timeInCurrentTask = 0;
  }

  create() {
    super.create();

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Title
    this.createText(centerX, 50, '任务切换', {
      fontSize: '36px',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    // Score
    this.scoreText = this.createText(centerX, 100, `得分: ${this.score}`, {
      fontSize: '24px',
      color: '#10b981'
    }).setOrigin(0.5);

    // Current task display
    this.taskText = this.createText(centerX, 160, '', {
      fontSize: '28px',
      color: '#f59e0b',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    // Target display
    this.targetText = this.createText(centerX, 210, '', {
      fontSize: '22px',
      color: '#ffffff'
    }).setOrigin(0.5);

    // Shape display area
    this.shapeDisplay = this.add.container(centerX, centerY - 30);

    // Answer buttons
    this.createAnswerButtons(centerX, centerY + 100);

    // Task switch timer
    this.taskTimer = this.time.addEvent({
      delay: 1000,
      callback: this.updateTaskTimer,
      callbackScope: this,
      loop: true
    });

    // Generate first question
    this.generateQuestion();
  }

  updateTaskTimer() {
    this.timeInCurrentTask++;
    
    if (this.timeInCurrentTask >= this.taskSwitchInterval) {
      this.switchTask();
    }
  }

  switchTask() {
    this.currentTask = this.currentTask === 'shape' ? 'color' : 'shape';
    this.timeInCurrentTask = 0;
    this.updateTaskDisplay();
    this.generateQuestion();
    
    // Flash to indicate switch
    this.taskText.setScale(1.3);
    this.tweens.add({
      targets: this.taskText,
      scale: 1,
      duration: 300,
      ease: 'Back.out'
    });
  }

  updateTaskDisplay() {
    if (this.currentTask === 'shape') {
      this.taskText.setText('当前任务: 按形状分类');
      this.taskText.setColor('#ff6b6b');
    } else {
      this.taskText.setText('当前任务: 按颜色分类');
      this.taskText.setColor('#4ecdc4');
    }
  }

  generateQuestion() {
    const shape = Phaser.Utils.Array.GetRandom(this.shapes);
    const colorIndex = Phaser.Math.Between(0, 2);
    const color = this.colors[colorIndex];
    const colorName = this.colorNames[colorIndex];

    this.currentShape = shape;
    this.currentColor = colorName;

    // Display shape
    this.shapeDisplay.removeAll(true);
    
    const size = 100;
    let graphic;

    if (shape === 'circle') {
      graphic = this.add.circle(0, 0, size / 2, color);
      graphic.setStrokeStyle(4, 0xffffff);
    } else if (shape === 'square') {
      graphic = this.add.rectangle(0, 0, size, size, color);
      graphic.setStrokeStyle(4, 0xffffff);
    } else { // triangle
      graphic = this.add.triangle(0, 0, 0, size / 2, -size / 2, -size / 2, size / 2, -size / 2, color);
      graphic.setStrokeStyle(4, 0xffffff);
    }

    this.shapeDisplay.add(graphic);

    // Update target
    if (this.currentTask === 'shape') {
      this.targetText.setText('选择形状类型');
    } else {
      this.targetText.setText('选择颜色类型');
    }

    this.updateTaskDisplay();
  }

  createAnswerButtons(centerX, startY) {
    this.answerButtons = [];
    const buttonWidth = 140;
    const buttonHeight = 60;
    const gap = 20;
    const totalButtons = 3;
    const totalWidth = totalButtons * buttonWidth + (totalButtons - 1) * gap;
    const startX = centerX - totalWidth / 2 + buttonWidth / 2;

    const labels = {
      shape: ['圆形', '方形', '三角形'],
      color: ['红色', '蓝色', '黄色']
    };

    for (let i = 0; i < 3; i++) {
      const x = startX + i * (buttonWidth + gap);
      
      const button = this.add.rectangle(x, startY, buttonWidth, buttonHeight, 0x6366f1);
      button.setStrokeStyle(3, 0x4f46e5);
      button.setInteractive({ useHandCursor: true });

      // Create both text labels
      const shapeText = this.add.text(x, startY, labels.shape[i], {
        fontSize: '20px',
        color: '#ffffff',
        fontWeight: 'bold'
      }).setOrigin(0.5);

      const colorText = this.add.text(x, startY, labels.color[i], {
        fontSize: '20px',
        color: '#ffffff',
        fontWeight: 'bold'
      }).setOrigin(0.5);

      button.on('pointerdown', () => this.checkAnswer(i));
      button.on('pointerover', () => {
        button.setScale(1.05);
        shapeText.setScale(1.05);
        colorText.setScale(1.05);
      });
      button.on('pointerout', () => {
        button.setScale(1);
        shapeText.setScale(1);
        colorText.setScale(1);
      });

      this.answerButtons.push({ 
        rect: button, 
        shapeText: shapeText,
        colorText: colorText,
        shapeType: this.shapes[i],
        colorType: this.colorNames[i]
      });
    }

    this.updateButtonLabels();
  }

  updateButtonLabels() {
    this.answerButtons.forEach(button => {
      if (this.currentTask === 'shape') {
        button.shapeText.setVisible(true);
        button.colorText.setVisible(false);
      } else {
        button.shapeText.setVisible(false);
        button.colorText.setVisible(true);
      }
    });
  }

  checkAnswer(index) {
    const button = this.answerButtons[index];
    let correct = false;

    if (this.currentTask === 'shape') {
      correct = button.shapeType === this.currentShape;
    } else {
      correct = button.colorType === this.currentColor;
    }

    if (correct) {
      button.rect.setFillStyle(0x10b981);
      this.score += 10;
      this.scoreText.setText(`得分: ${this.score}`);

      this.time.delayedCall(300, () => {
        button.rect.setFillStyle(0x6366f1);
        this.generateQuestion();
        this.updateButtonLabels();
      });
    } else {
      button.rect.setFillStyle(0xef4444);
      this.time.delayedCall(500, () => {
        this.gameOver();
      });
    }
  }

  gameOver() {
    this.taskTimer.remove();
    this.answerButtons.forEach(btn => btn.rect.disableInteractive());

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
}

