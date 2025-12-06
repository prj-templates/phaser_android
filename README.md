# Gem Crush - Phaser.js 消除游戏

使用 Phaser.js 开发的炫酷竖屏三消游戏，支持手动打包为 Android APK（**无需 Gradle**）。

## 特性

- 🎮 **三消消除玩法** - 经典的宝石消除机制
- 📱 **竖屏设计** - 专为移动设备优化
- ✨ **炫酷特效** - 粒子爆炸、光晕、动画
- 🎵 **音效系统** - 程序化音效（无需音频文件）
- 🏆 **分数系统** - 支持连击和分数倍增
- 🔧 **完全手动打包** - 直接使用 Android SDK 工具（javac, d8, aapt, zipalign, apksigner）
- 💎 **模块化设计** - 使用 ES6 Class 组织代码
- ⚡ 使用 Vite 进行快速开发
- 🚫 **不使用 Gradle 或 Capacitor**


## 环境要求

### 开发
- Node.js 16+
- pnpm / npm / yarn

### Android 打包
- **Java JDK 8+** (需要 `javac` 命令)
- **Android SDK** (需要设置 `ANDROID_HOME` 环境变量)
  - Build Tools 34.0.0+
  - Android Platform 35 (API Level 35)

### 设置 ANDROID_HOME

**Windows:**
```cmd
set ANDROID_HOME=C:\Users\你的用户名\AppData\Local\Android\Sdk
```

**Linux/macOS:**
```bash
export ANDROID_HOME=~/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/build-tools/34.0.0
```

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 开发模式

```bash
pnpm run dev
# 打开 http://localhost:3000
```

### 3. 构建 Web 版本

```bash
pnpm run build
```

输出到 `dist/` 目录。

### 4. 创建签名密钥（首次打包）

```bash
pnpm run create-keystore
```

会创建 `my-release-key.keystore` 文件：
- 别名: `my-key-alias`
- 密码: `android123`

**⚠️ 重要：请妥善保管密钥文件！发布应用必须使用相同密钥签名。**

### 5. 打包 Android APK

```bash
pnpm run build:android
```

完整流程自动执行：
1. ✅ Vite 构建 Web 资源
2. ✅ javac 编译 Java 代码
3. ✅ d8 转换为 DEX 格式
4. ✅ aapt 打包资源
5. ✅ zipalign 优化 APK
6. ✅ apksigner 签名

输出: `build-output/GemCrush-v1.0.0.apk`

### 6. 安装到设备

```bash
adb install build-output/GemCrush-v1.0.0.apk
```

或直接将 APK 文件传输到手机安装。

## 项目结构

```
.
├── src/
│   ├── main.js              # 游戏入口
│   ├── scenes/              # 游戏场景
│   │   ├── MenuScene.js     # 菜单场景
│   │   └── GameScene.js     # 游戏主场景
│   └── game/                # 游戏逻辑模块
│       ├── Grid.js          # 网格管理
│       ├── Gem.js           # 宝石类
│       ├── AudioManager.js  # 音效管理
│       ├── ScoreManager.js  # 分数管理
│       └── ParticleManager.js # 粒子特效
├── android-template/         # Android 模板
│   ├── AndroidManifest.xml  # 应用清单
│   ├── java/                # Java WebView 容器
│   └── res/                 # Android 资源
├── scripts/                 # 构建脚本
│   ├── build-android.cjs    # APK 打包脚本
│   └── create-keystore.cjs  # 密钥创建脚本
├── dist/                    # Vite 构建输出
├── build-output/            # APK 输出目录
├── index.html               # 游戏入口
├── vite.config.js           # Vite 配置
├── package.json
└── README.md
```

## 配置

### 修改应用信息

编辑 `scripts/build-android.cjs`:

```javascript
const CONFIG = {
  packageName: 'com.example.gemcrush',    // 包名
  appName: 'GemCrush',                     // 应用名称
  versionCode: '1',                        // 版本号
  versionName: '1.0.0',                    // 版本名称
  minSdkVersion: '22',                     // 最低 Android 5.1
  targetSdkVersion: '35',                  // 目标 Android 15
  buildToolsVersion: '34.0.0',            // Build Tools 版本
};
```

### 修改应用名称和资源

- `android-template/res/values/strings.xml` - 应用显示名称
- `android-template/res/values/styles.xml` - 应用主题
- `android-template/AndroidManifest.xml` - 权限和配置

## 游戏说明

**Gem Crush** 是一款经典的三消消除游戏：

### 玩法
- 🎯 **目标**: 点击交换相邻的宝石，形成 3 个或更多相同颜色的连线
- 💎 **宝石类型**: 6 种颜色 - 红、绿、蓝、黄、紫、青
- 🎮 **操作**: 
  - 点击第一个宝石
  - 再点击相邻的宝石进行交换
  - 形成 3 个以上相同颜色即可消除
- 🔥 **连击系统**: 连续消除可获得分数倍增（最高 5 倍）
- 📊 **限制**: 30 步移动机会
- ⭐ **得分**: 每次消除获得分数，连击获得额外奖励

### 游戏特效
- ✨ 宝石闪烁光晕效果
- 💥 消除时的粒子爆炸
- 🌟 星芒扩散特效
- 🎨 彩色冲击波
- 📈 浮动分数显示
- 🎭 平滑的动画过渡

## 手动打包原理

### 构建流程

```
Web 资源 (Vite) → assets/
       ↓
Java 源码 → javac → .class 文件
       ↓
    d8 → classes.dex
       ↓
AndroidManifest + res/ → aapt → resources.ap_
       ↓
resources.ap_ + classes.dex + assets/ → APK
       ↓
    zipalign → 优化对齐
       ↓
   apksigner → 签名
       ↓
  ✅ 可安装的 APK
```

### 使用的工具

1. **javac** - 编译 Java 代码为字节码
2. **d8** - 将字节码转换为 Android DEX 格式
3. **aapt** - 编译 XML 资源并打包
4. **zipalign** - 优化 APK 内存对齐
5. **apksigner** - 数字签名

所有工具都来自 Android SDK，位于：
```
$ANDROID_HOME/build-tools/34.0.0/
```

## 常见问题

### 1. 找不到 ANDROID_HOME

**错误**: `请设置 ANDROID_HOME 环境变量`

**解决**: 
```bash
# 找到 Android SDK 位置（通常在）
# Windows: C:\Users\用户名\AppData\Local\Android\Sdk
# macOS: ~/Library/Android/sdk
# Linux: ~/Android/Sdk

# 然后设置环境变量
set ANDROID_HOME=你的SDK路径  # Windows
export ANDROID_HOME=你的SDK路径  # Linux/Mac
```

### 2. Build Tools 版本不匹配

**错误**: `未找到工具: aapt`

**解决**: 
- 使用 Android Studio 的 SDK Manager 安装 Build Tools 34.0.0
- 或修改 `scripts/build-android.cjs` 中的 `buildToolsVersion`

### 3. Java 版本问题

**错误**: `class file major version 65`

**解决**: 已在 `scripts/build-android.cjs` 中使用 `--release 8` 参数强制生成 Java 8 字节码

### 4. APK 安装后黑屏

**原因**: WebView 加载失败或资源路径错误

**调试**:
```bash
# 查看日志
adb logcat | grep -E "chromium|WebView"

# 使用 Chrome 远程调试
# 1. 打开应用
# 2. Chrome 访问 chrome://inspect
# 3. 找到设备点击 inspect
```

**检查**:
- ✅ `pnpm run build` 成功完成
- ✅ `dist/` 目录包含 index.html 和 assets/
- ✅ vite.config.js 中 `base: './'` (使用相对路径)

### 5. 签名失败

**错误**: `未找到签名文件`

**解决**: 先运行 `pnpm run create-keystore`

## 调试技巧

### 查看 APK 内容

```bash
# 列出 APK 内容
unzip -l build-output/GemCrush-v1.0.0.apk

# 检查 assets
unzip -l build-output/GemCrush-v1.0.0.apk | grep assets
```

### 验证 APK

```bash
# 检查对齐
zipalign -c -v 4 build-output/GemCrush-v1.0.0.apk

# 检查签名
apksigner verify -v build-output/GemCrush-v1.0.0.apk
```

### 实时查看日志

```bash
adb logcat -c  # 清空日志
adb logcat | grep -i "gemcrush\|chromium"  # 过滤应用日志
```

## 性能优化

### 减小 APK 体积

1. 优化图片资源
2. 移除未使用的 Phaser 功能
3. 启用代码压缩（已在 vite.config.js 中配置）

### 提升运行性能

1. 减少游戏对象数量
2. 使用对象池
3. 优化碰撞检测

## 发布到 Google Play

1. **使用生产密钥**
   - 不要使用测试密钥 `my-release-key.keystore`
   - 创建安全的发布密钥并妥善保管

2. **修改签名配置**
   - 编辑 `scripts/create-keystore.cjs`
   - 使用强密码
   - 记录密钥信息

3. **更新版本**
   - 修改 `scripts/build-android.cjs` 中的 `versionCode` 和 `versionName`

4. **构建发布版本**
   ```bash
   pnpm run build:android
   ```

5. **上传到 Google Play Console**

## 代码架构

### 模块化设计

游戏使用 ES6 Class 进行模块化组织：

**场景 (Scenes)**
- `MenuScene` - 主菜单，包含标题和开始按钮
- `GameScene` - 游戏主场景，协调各个管理器

**游戏逻辑 (Game Logic)**
- `Grid` - 网格管理类，处理宝石网格、匹配检测、掉落逻辑
- `Gem` - 宝石类，管理单个宝石的外观、动画和交互
- `AudioManager` - 音效管理器，使用 Web Audio API 生成程序化音效
- `ScoreManager` - 分数管理器，处理计分、连击、步数
- `ParticleManager` - 粒子特效管理器，创建爆炸和视觉效果

### 核心算法

**匹配检测**
```javascript
// Grid.js 中的匹配算法
getMatches(row, col) {
  // 检测横向和纵向的连续相同宝石
  // 返回匹配的宝石数组
}
```

**掉落与填充**
```javascript
// 消除后的掉落逻辑
async dropGems() {
  // 从下往上扫描，填充空位
}

async fillEmpty() {
  // 从顶部生成新宝石
}
```

## 许可证

MIT License

## 资源链接

- [Phaser 官方文档](https://photonstorm.github.io/phaser3-docs/)
- [Android 开发者文档](https://developer.android.com/)
- [Android Build Tools](https://developer.android.com/studio/command-line)

---

**祝你开发愉快！** 🎉

如果遇到问题，请检查：
1. ANDROID_HOME 是否正确设置
2. Build Tools 34.0.0 是否已安装
3. Java JDK 是否在 PATH 中
4. 是否已运行 `pnpm run create-keystore`
