import Phaser from 'phaser';

export default class ScoreManager extends Phaser.Events.EventEmitter {
  constructor(scene) {
    super();
    this.scene = scene;
    this.score = 0;
    this.moves = 30;
    this.combo = 0;
  }

  addScore(points) {
    this.combo++;
    const comboMultiplier = Math.min(this.combo, 5);
    const finalPoints = points * comboMultiplier;
    
    this.score += finalPoints;
    this.emit('scoreUpdate', this.score);
    
    // Show floating text
    this.showFloatingText('+' + finalPoints, comboMultiplier > 1);
  }

  decrementMoves() {
    this.moves--;
    this.emit('movesUpdate', this.moves);
    
    if (this.moves <= 0) {
      this.emit('gameOver');
    }
    
    // Reset combo when making a move
    this.combo = 0;
  }

  getScore() {
    return this.score;
  }

  getMoves() {
    return this.moves;
  }

  showFloatingText(text, isCombo) {
    const x = 360;
    const y = 600;
    
    const floatingText = this.scene.add.text(x, y, text, {
      fontSize: isCombo ? '48px' : '32px',
      fontFamily: 'Arial Black',
      color: isCombo ? '#ffff00' : '#ffffff',
      stroke: isCombo ? '#ff0000' : '#000000',
      strokeThickness: 4
    });
    floatingText.setOrigin(0.5);
    
    if (isCombo) {
      const comboText = this.scene.add.text(x, y + 50, `COMBO x${this.combo}!`, {
        fontSize: '24px',
        fontFamily: 'Arial Black',
        color: '#ff00ff'
      });
      comboText.setOrigin(0.5);
      
      this.scene.tweens.add({
        targets: comboText,
        y: y + 30,
        alpha: 0,
        duration: 1000,
        onComplete: () => comboText.destroy()
      });
    }
    
    this.scene.tweens.add({
      targets: floatingText,
      y: y - 100,
      alpha: 0,
      scale: 1.5,
      duration: 1000,
      ease: 'Cubic.easeOut',
      onComplete: () => floatingText.destroy()
    });
  }
}

