# 头脑大师 - 快速开始指南

## 🎮 立即运行

1. **安装依赖**
   ```bash
   npm install
   ```

2. **启动开发服务器**
   ```bash
   npm run dev
   ```

3. **打开浏览器**
   - 访问终端显示的本地地址（通常是 http://localhost:5173）
   - 建议使用横屏模式以获得最佳体验

## 📱 游戏导航

### 第一级：选择类别
点击 5 个类别中的任意一个：
- 🧠 记忆
- 🔢 数学
- 💡 直觉
- 👁️ 注意力
- 🔄 灵活性

### 第二级：选择游戏
每个类别下有 1-2 个游戏，点击游戏卡片开始

### 第三级：开始游戏
- 使用返回按钮可以回到游戏列表
- 每个游戏都有独立的得分和完成条件

## 🎯 推荐游戏顺序

1. **记忆配对** - 最简单，适合新手
2. **快速算术** - 测试基本运算能力
3. **颜色匹配** - 挑战Stroop效应
4. **序列记忆** - 进阶记忆训练
5. **任务切换** - 高级认知灵活性

## 🔧 配置选项

### 修改游戏设置
编辑 `src/data/gameConfig.js` 可以：
- 添加新游戏
- 修改游戏图标和描述
- 调整类别配色

### 修改视觉样式
编辑 `src/style.css` 可以：
- 更改主题颜色
- 调整动画效果
- 修改布局

## 📦 构建部署

### 构建生产版本
```bash
npm run build
```

构建后的文件在 `dist/` 目录，可以部署到任何静态网站托管服务：
- Vercel
- Netlify
- GitHub Pages
- 腾讯云/阿里云

### Android 应用构建
项目已集成 Capacitor，可以构建 Android 应用：
```bash
npm run android
```

## 🐛 常见问题

**Q: 页面显示空白？**
A: 检查浏览器控制台是否有错误，确保已运行 `npm install`

**Q: 游戏加载失败？**
A: 确认 Phaser CDN 可以访问，或考虑本地安装 Phaser

**Q: 横屏不生效？**
A: 某些浏览器不支持自动横屏锁定，请手动旋转设备

**Q: 想添加新游戏？**
A: 
1. 在 `src/games/` 创建新的场景文件
2. 在 `src/data/gameConfig.js` 注册游戏
3. 继承 `BaseScene` 类实现游戏逻辑

## 📝 代码示例

### 创建新游戏
```javascript
// src/games/MyNewGame.js
import BaseScene from '../scenes/BaseScene.js';

export default class MyNewGameScene extends BaseScene {
  constructor() {
    super('MyNewGameScene');
  }

  create() {
    super.create();
    // 你的游戏逻辑
  }
}
```

### 注册游戏
```javascript
// src/data/gameConfig.js
export const GAMES = [
  // ... 其他游戏
  {
    id: 'my-new-game',
    categoryId: 'memory',
    name: '我的新游戏',
    description: '游戏描述',
    icon: '🎮',
    scene: 'MyNewGameScene'
  }
];
```

## 🎨 自定义主题

在 `src/data/gameConfig.js` 中修改类别颜色：
```javascript
export const CATEGORIES = {
  memory: {
    // ...
    gradient: 'linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%)'
  }
};
```

## 💡 提示

- 游戏数据不会保存，刷新页面会重置
- 建议在横屏模式下游玩
- 可以按 F12 打开开发者工具查看调试信息
- 每个游戏都有重新开始按钮

## 🚀 下一步

查看 `README_BRAIN_TRAINING.md` 了解：
- 完整的游戏说明
- 项目架构详解
- 未来扩展计划

开始享受脑力训练吧！🧠✨

