// Focus Track Game - Track moving objects

import BaseScene from '../scenes/BaseScene.js';

export default class FocusTrackScene extends BaseScene {
  constructor() {
    super('FocusTrackScene');
    this.score = 0;
    this.round = 1;
    this.trackedObjects = [];
    this.allObjects = [];
  }

  create() {
    super.create();

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    // Title
    this.createText(centerX, 30, '专注追踪', {
      fontSize: '36px',
      fontWeight: 'bold'
    }).setOrigin(0.5);

    // Score and round
    this.scoreText = this.createText(centerX - 150, 80, `得分: ${this.score}`, {
      fontSize: '24px',
      color: '#10b981'
    }).setOrigin(0.5);

    this.roundText = this.createText(centerX + 150, 80, `回合: ${this.round}`, {
      fontSize: '24px',
      color: '#f59e0b'
    }).setOrigin(0.5);

    // Instruction
    this.instructionText = this.createText(centerX, 130, '', {
      fontSize: '20px',
      color: '#ffffff'
    }).setOrigin(0.5);

    this.playArea = {
      x: 50,
      y: 170,
      width: this.cameras.main.width - 100,
      height: this.cameras.main.height - 220
    };

    // Draw play area
    const playAreaRect = this.add.rectangle(
      this.playArea.x + this.playArea.width / 2,
      this.playArea.y + this.playArea.height / 2,
      this.playArea.width,
      this.playArea.height,
      0x2d2d44,
      0.5
    );
    playAreaRect.setStrokeStyle(2, 0x4f46e5);

    this.startRound();
  }

  startRound() {
    this.clearObjects();
    
    const numObjects = Math.min(6 + this.round, 12);
    const numTracked = Math.min(2 + Math.floor(this.round / 3), 4);

    this.instructionText.setText(`记住 ${numTracked} 个红色圆圈...`);

    // Create objects
    for (let i = 0; i < numObjects; i++) {
      const x = this.playArea.x + Phaser.Math.Between(40, this.playArea.width - 40);
      const y = this.playArea.y + Phaser.Math.Between(40, this.playArea.height - 40);
      
      const isTracked = i < numTracked;
      const color = isTracked ? 0xff6b6b : 0x6366f1;
      
      const circle = this.add.circle(x, y, 20, color);
      circle.setStrokeStyle(2, 0xffffff);
      circle.setData('tracked', isTracked);
      
      this.allObjects.push(circle);
      
      if (isTracked) {
        this.trackedObjects.push(circle);
      }
    }

    // After 3 seconds, make all objects the same color and start moving
    this.time.delayedCall(3000, () => {
      this.startMoving();
    });
  }

  startMoving() {
    this.instructionText.setText('追踪那些圆圈！然后点击它们');

    // Make all objects the same color
    this.allObjects.forEach(obj => {
      obj.setFillStyle(0x6366f1);
    });

    // Move objects
    this.allObjects.forEach(obj => {
      const vx = Phaser.Math.Between(-100, 100);
      const vy = Phaser.Math.Between(-100, 100);
      obj.setData('vx', vx);
      obj.setData('vy', vy);
    });

    // After 5 seconds, stop and let user select
    this.movementTimer = this.time.addEvent({
      delay: 50,
      callback: this.updateObjects,
      callbackScope: this,
      loop: true
    });

    this.time.delayedCall(5000, () => {
      this.stopMoving();
    });
  }

  updateObjects() {
    this.allObjects.forEach(obj => {
      let x = obj.x + obj.getData('vx') * 0.05;
      let y = obj.y + obj.getData('vy') * 0.05;

      // Bounce off walls
      if (x < this.playArea.x + 20 || x > this.playArea.x + this.playArea.width - 20) {
        obj.setData('vx', -obj.getData('vx'));
        x = Phaser.Math.Clamp(x, this.playArea.x + 20, this.playArea.x + this.playArea.width - 20);
      }
      if (y < this.playArea.y + 20 || y > this.playArea.y + this.playArea.height - 20) {
        obj.setData('vy', -obj.getData('vy'));
        y = Phaser.Math.Clamp(y, this.playArea.y + 20, this.playArea.y + this.playArea.height - 20);
      }

      obj.setPosition(x, y);
    });
  }

  stopMoving() {
    if (this.movementTimer) {
      this.movementTimer.remove();
    }

    this.instructionText.setText('点击你追踪的圆圈！');

    // Make objects clickable
    this.allObjects.forEach(obj => {
      obj.setInteractive({ useHandCursor: true });
      obj.on('pointerdown', () => this.selectObject(obj));
    });

    this.selectedCount = 0;
    this.correctCount = 0;
  }

  selectObject(obj) {
    obj.disableInteractive();
    
    const wasTracked = obj.getData('tracked');
    
    if (wasTracked) {
      obj.setFillStyle(0x10b981);
      this.correctCount++;
    } else {
      obj.setFillStyle(0xef4444);
    }

    this.selectedCount++;

    // Check if round complete
    if (this.selectedCount >= this.trackedObjects.length) {
      this.time.delayedCall(1000, () => {
        this.endRound();
      });
    }
  }

  endRound() {
    const accuracy = this.correctCount / this.trackedObjects.length;
    const points = Math.floor(accuracy * 20 * this.round);
    
    this.score += points;
    this.scoreText.setText(`得分: ${this.score}`);

    if (accuracy >= 0.5) {
      // Pass to next round
      this.round++;
      this.roundText.setText(`回合: ${this.round}`);
      this.startRound();
    } else {
      // Game over
      this.gameOver();
    }
  }

  clearObjects() {
    this.allObjects.forEach(obj => obj.destroy());
    this.allObjects = [];
    this.trackedObjects = [];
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

    this.add.text(centerX, centerY + 20, `到达回合: ${this.round}`, {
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

