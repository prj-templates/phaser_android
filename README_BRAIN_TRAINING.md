# 头脑大师 (Brain Master)

一个类似灵活脑学校(Lumosity)的益智游戏集合，使用 Phaser 3 和原生 JavaScript 开发。

## 游戏特点

- 🎮 **9款益智游戏** - 涵盖5个认知类别
- 📱 **横屏优化** - 专为横屏游戏设计
- 🎨 **色彩丰富** - 明亮活泼的视觉设计
- 🧩 **三级导航** - 类别 → 游戏列表 → 游戏界面

## 游戏分类

### 记忆 (Memory) 🧠
1. **记忆配对** - 4x4宫格翻牌配对游戏
2. **序列记忆** - 记住并重复颜色序列

### 数学 (Math) 🔢
3. **快速算术** - 限时内完成算术题
4. **数字配对** - 找到加起来等于目标的数字对

### 注意力 (Attention) 👁️
5. **颜色匹配** - Stroop效应测试，判断文字与颜色是否一致
6. **专注追踪** - 追踪移动的物体

### 直觉 (Intuition) 💡
7. **模式识别** - 找出数字序列中的规律

### 灵活性 (Flexibility) 🔄
8. **任务切换** - 在形状和颜色分类间快速切换
9. **规则反转** - 适应突然改变的游戏规则

## 项目结构

```
src/
├── data/
│   └── gameConfig.js       # 游戏和类别配置
├── games/                  # 游戏场景实现
│   ├── MemoryMatchingScene.js
│   ├── SequenceMemoryScene.js
│   ├── QuickMathScene.js
│   ├── NumberBondsScene.js
│   ├── ColorMatchScene.js
│   ├── FocusTrackScene.js
│   ├── PatternRecognitionScene.js
│   ├── TaskSwitchScene.js
│   └── RuleReversalScene.js
├── scenes/
│   └── BaseScene.js        # 基础场景类
├── ui/                     # 导航界面组件
│   ├── NavigationManager.js
│   ├── CategoryScreen.js
│   ├── GamesListScreen.js
│   └── GameScreen.js
├── utils/                  # 工具类
│   ├── SoundManager.js
│   └── TransitionManager.js
├── main.js                 # 应用入口
└── style.css               # 全局样式

index.html                  # HTML入口文件
```

## 技术栈

- **Phaser 3.87.0** - 游戏引擎
- **Vanilla JavaScript (ES6+)** - 核心逻辑
- **CSS3** - 动画和样式
- **Vite** - 构建工具

## 运行项目

### 开发模式
```bash
npm install
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 游戏详细说明

### 1. 记忆配对 (Memory Matching)
- 4x4网格，8对卡片
- 点击翻开卡片，找到配对
- 记录移动次数，越少越好
- ⭐⭐⭐ 12步内完成
- ⭐⭐ 18步内完成
- ⭐ 18步以上完成

### 2. 序列记忆 (Sequence Memory)
- 观看颜色序列
- 按顺序重复序列
- 每轮增加一个颜色
- 错误即结束游戏

### 3. 快速算术 (Quick Math)
- 60秒限时
- 加减乘法题目
- 四选一答案
- 正确+10分，错误-5分

### 4. 数字配对 (Number Bonds)
- 8个数字围成圆圈
- 找到两个数字相加等于目标
- 每关目标递增
- 无限关卡

### 5. 颜色匹配 (Color Match)
- Stroop效应测试
- 判断颜色词与显示颜色是否一致
- 45秒限时
- 测试注意力和抑制能力

### 6. 专注追踪 (Focus Track)
- 记住红色圆圈
- 所有圆圈变同色并移动
- 移动停止后选出之前的红色圆圈
- 难度递增

### 7. 模式识别 (Pattern Recognition)
- 观察数字序列
- 找出规律
- 选择下一个数字
- 递增、递减、翻倍、交替等模式

### 8. 任务切换 (Task Switch)
- 每5秒切换任务
- 形状分类 ↔ 颜色分类
- 测试认知灵活性
- 错误即结束

### 9. 规则反转 (Rule Reversal)
- 初始规则：选择较大数字
- 5题后规则反转：选择较小数字
- 测试快速适应能力
- 错误即结束

## 设计特色

- **渐变背景** - 每个类别独特的渐变配色
- **卡片动画** - 悬停和点击的流畅反馈
- **淡入效果** - 页面切换的平滑过渡
- **响应式设计** - 支持横屏和竖屏（横屏最佳）
- **触摸友好** - 适配触摸屏设备

## 浏览器支持

- Chrome/Edge (推荐)
- Firefox
- Safari
- 移动浏览器

## 未来扩展

- [ ] 添加音效和背景音乐
- [ ] 记录和显示历史最佳成绩
- [ ] 添加更多游戏变体
- [ ] 实现成就系统
- [ ] 添加难度选择
- [ ] 数据统计和进度追踪
- [ ] 多语言支持

## 许可证

MIT License

## 作者

开发于 2025 年 12 月

