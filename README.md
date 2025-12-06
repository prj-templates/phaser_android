# Phaser.js Android 游戏 - 手动打包

使用 Phaser.js 开发的简单平台跳跃游戏，支持手动打包为 Android APK（**无需 Gradle**）。

## 特性

- 🎮 基于 Phaser.js 3.70 的平台跳跃游戏
- 📱 支持触摸和键盘控制
- 🔧 **完全手动打包** - 直接使用 Android SDK 工具（javac, d8, aapt, zipalign, apksigner）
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

输出: `build-output/PhaserGame-v1.0.0.apk`

### 6. 安装到设备

```bash
adb install build-output/PhaserGame-v1.0.0.apk
```

或直接将 APK 文件传输到手机安装。

## 项目结构

```
.
├── src/
│   └── main.js              # Phaser 游戏代码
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
  packageName: 'com.example.phasergame',  // 包名
  appName: 'PhaserGame',                   // 应用名称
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

简单的平台跳跃游戏：
- **目标**: 收集黄色星星
- **控制**: 
  - PC: 方向键移动，上键跳跃
  - 手机: 点击左侧向左，右侧向右，点击跳跃
- **挑战**: 避开红色炸弹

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

**解决**: 已使用 `--release 8` 参数强制生成 Java 8 字节码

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
unzip -l build-output/PhaserGame-v1.0.0.apk

# 检查 assets
unzip -l build-output/PhaserGame-v1.0.0.apk | grep assets
```

### 验证 APK

```bash
# 检查对齐
zipalign -c -v 4 build-output/PhaserGame-v1.0.0.apk

# 检查签名
apksigner verify -v build-output/PhaserGame-v1.0.0.apk
```

### 实时查看日志

```bash
adb logcat -c  # 清空日志
adb logcat | grep PhaserGame  # 过滤应用日志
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

## 自定义游戏

编辑 `src/main.js` 来修改游戏逻辑：

```javascript
import Phaser from 'phaser';

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  // 你的游戏配置...
};

const game = new Phaser.Game(config);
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
