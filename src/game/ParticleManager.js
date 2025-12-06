export default class ParticleManager {
  constructor(scene) {
    this.scene = scene;
  }

  explode(x, y, gemType) {
    // Get gem color - matches emoji colors
    const colors = [0x00ffff, 0xffff00, 0xff0000, 0xff4500, 0x00ff00, 0x9370db];
    const color = colors[gemType];
    
    // Create explosion particles
    for (let i = 0; i < 15; i++) {
      const angle = (Math.PI * 2 * i) / 15;
      const speed = Phaser.Math.Between(100, 300);
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;
      
      const particle = this.scene.add.circle(x, y, Phaser.Math.Between(3, 8), color);
      
      // Animate particle
      this.scene.tweens.add({
        targets: particle,
        x: x + vx * 0.3,
        y: y + vy * 0.3,
        alpha: 0,
        scale: 0,
        duration: 500,
        ease: 'Cubic.easeOut',
        onComplete: () => particle.destroy()
      });
    }
    
    // Create shockwave
    const shockwave = this.scene.add.circle(x, y, 10, color, 0.5);
    shockwave.setStrokeStyle(3, color);
    
    this.scene.tweens.add({
      targets: shockwave,
      scale: 4,
      alpha: 0,
      duration: 400,
      ease: 'Cubic.easeOut',
      onComplete: () => shockwave.destroy()
    });
    
    // Create star burst
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8;
      const length = 40;
      const endX = x + Math.cos(angle) * length;
      const endY = y + Math.sin(angle) * length;
      
      const line = this.scene.add.line(0, 0, x, y, x, y, color, 0.8);
      line.setLineWidth(3);
      
      this.scene.tweens.add({
        targets: line,
        x2: endX,
        y2: endY,
        alpha: 0,
        duration: 300,
        ease: 'Cubic.easeOut',
        onComplete: () => line.destroy()
      });
    }
    
    // Play explosion sound
    this.scene.audioManager.playSound('explosion');
  }

  createTrail(x, y, targetX, targetY, color) {
    const trail = this.scene.add.circle(x, y, 5, color, 0.6);
    
    this.scene.tweens.add({
      targets: trail,
      x: targetX,
      y: targetY,
      alpha: 0,
      scale: 0,
      duration: 300,
      onComplete: () => trail.destroy()
    });
  }

  screenFlash(color = 0xffffff, intensity = 0.3) {
    const flash = this.scene.add.rectangle(
      360,
      640,
      720,
      1280,
      color,
      intensity
    );
    
    this.scene.tweens.add({
      targets: flash,
      alpha: 0,
      duration: 200,
      onComplete: () => flash.destroy()
    });
  }
}

