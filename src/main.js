import Phaser from 'phaser';
import { CapacitorGame } from '@capacitor/core';

// 游戏配置
const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#2d2d2d',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 300 },
      debug: false
    }
  },
  scene: {
    preload: preload,
    create: create,
    update: update
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

let player;
let cursors;
let stars;
let bombs;
let score = 0;
let scoreText;
let gameOver = false;

// 创建游戏实例
const game = new Phaser.Game(config);

function preload() {
  // 由于没有外部资源，我们将使用图形API创建简单的形状
  this.load.setBaseURL('./');
}

function create() {
  // 创建平台
  const platforms = this.physics.add.staticGroup();
  
  // 绘制地面
  const ground = this.add.rectangle(400, 568, 800, 64, 0x00ff00);
  this.physics.add.existing(ground, true);
  platforms.add(ground);
  
  // 绘制平台
  const platform1 = this.add.rectangle(600, 400, 200, 32, 0x00ff00);
  this.physics.add.existing(platform1, true);
  platforms.add(platform1);
  
  const platform2 = this.add.rectangle(50, 250, 200, 32, 0x00ff00);
  this.physics.add.existing(platform2, true);
  platforms.add(platform2);
  
  const platform3 = this.add.rectangle(750, 220, 200, 32, 0x00ff00);
  this.physics.add.existing(platform3, true);
  platforms.add(platform3);
  
  // 创建玩家（一个圆形）
  player = this.add.circle(100, 450, 16, 0xff0000);
  this.physics.add.existing(player);
  player.body.setBounce(0.2);
  player.body.setCollideWorldBounds(true);
  
  // 玩家与平台碰撞
  this.physics.add.collider(player, platforms);
  
  // 创建星星组
  stars = this.physics.add.group();
  
  for (let i = 0; i < 12; i++) {
    const x = i * 70 + 35;
    const star = this.add.circle(x, 0, 8, 0xffff00);
    stars.add(star);
    this.physics.add.existing(star);
    star.body.setBounce(0.4);
    star.body.setCollideWorldBounds(true);
  }
  
  this.physics.add.collider(stars, platforms);
  
  // 玩家收集星星
  this.physics.add.overlap(player, stars, collectStar, null, this);
  
  // 分数文本
  scoreText = this.add.text(16, 16, '分数: 0', { 
    fontSize: '32px', 
    fill: '#fff',
    fontFamily: 'Arial'
  });
  
  // 创建炸弹组
  bombs = this.physics.add.group();
  this.physics.add.collider(bombs, platforms);
  this.physics.add.collider(player, bombs, hitBomb, null, this);
  
  // 键盘控制
  cursors = this.input.keyboard.createCursorKeys();
  
  // 触摸控制
  this.input.on('pointerdown', function(pointer) {
    if (!gameOver) {
      if (pointer.x < 400) {
        player.body.setVelocityX(-160);
      } else {
        player.body.setVelocityX(160);
      }
    }
  });
  
  this.input.on('pointerup', function() {
    player.body.setVelocityX(0);
  });
}

function update() {
  if (gameOver) {
    return;
  }
  
  // 键盘控制
  if (cursors.left.isDown) {
    player.body.setVelocityX(-160);
  } else if (cursors.right.isDown) {
    player.body.setVelocityX(160);
  } else if (!this.input.activePointer.isDown) {
    player.body.setVelocityX(0);
  }
  
  if (cursors.up.isDown && player.body.touching.down) {
    player.body.setVelocityY(-330);
  }
  
  // 双击屏幕跳跃
  if (this.input.activePointer.isDown && player.body.touching.down) {
    player.body.setVelocityY(-330);
  }
}

function collectStar(player, star) {
  star.disableBody(true, true);
  
  score += 10;
  scoreText.setText('分数: ' + score);
  
  if (stars.countActive(true) === 0) {
    stars.children.iterate(function(child) {
      child.enableBody(true, child.x, 0, true, true);
    });
    
    // 添加炸弹
    const x = (player.x < 400) ? Phaser.Math.Between(400, 800) : Phaser.Math.Between(0, 400);
    const bomb = this.add.circle(x, 16, 10, 0xff0000);
    bombs.add(bomb);
    this.physics.add.existing(bomb);
    bomb.body.setBounce(1);
    bomb.body.setCollideWorldBounds(true);
    bomb.body.setVelocity(Phaser.Math.Between(-200, 200), 20);
  }
}

function hitBomb(player, bomb) {
  this.physics.pause();
  player.setTint(0xff0000);
  gameOver = true;
  
  const gameOverText = this.add.text(400, 300, '游戏结束!\n点击重新开始', {
    fontSize: '48px',
    fill: '#fff',
    align: 'center',
    fontFamily: 'Arial'
  });
  gameOverText.setOrigin(0.5);
  
  this.input.once('pointerdown', () => {
    this.scene.restart();
    score = 0;
    gameOver = false;
  });
}

