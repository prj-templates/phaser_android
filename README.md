# Phaser.js + Capacitor Android 游戏

一个使用 Phaser.js 和 Capacitor 构建的简单游戏，支持手动打包 Android APK（无需 Gradle）。

## 功能特性

- 🎮 基于 Phaser.js 3.70 的简单平台游戏
- 📱 支持触摸控制和键盘控制
- 🔧 手动 APK 打包脚本（不使用 Gradle）
- ⚡ 使用 Vite 进行快速开发和构建

## 游戏说明

这是一个简单的平台跳跃游戏：
- **目标**：收集所有黄色星星
- **控制**：
  - PC：方向键控制移动，上键跳跃
  - 移动：点击屏幕左侧向左移动，右侧向右移动，点击屏幕跳跃
- **挑战**：避开红色炸弹！

## 环境要求

### 开发环境
- Node.js 16+ 
- npm 或 yarn

### Android 打包环境
- Java JDK 8+ （需要 `javac` 和 `keytool` 命令）
- Android SDK（设置 `ANDROID_HOME` 环境变量）
- Android Build Tools 34.0.0 或更高版本
- Android Platform 33 (API Level 33)

### Android SDK 设置

在 Windows 上设置环境变量：

\`\`\`bash
# 临时设置（当前会话有效）
set ANDROID_HOME=C:\\Users\\YourName\\AppData\\Local\\Android\\Sdk

# 或永久设置（系统环境变量）
# 在 "系统属性 > 环境变量" 中添加
\`\`\`

在 Linux/macOS 上：

\`\`\`bash
export ANDROID_HOME=/path/to/android/sdk
export PATH=$PATH:$ANDROID_HOME/build-tools/34.0.0
export PATH=$PATH:$ANDROID_HOME/platform-tools
\`\`\`

## 安装步骤

### 1. 安装依赖

\`\`\`bash
npm install
\`\`\`

### 2. 创建签名密钥

第一次构建前需要创建签名密钥：

\`\`\`bash
npm run create-keystore
\`\`\`

这将创建一个 `my-release-key.keystore` 文件。
- 别名：`my-key-alias`
- 密码：`android123`

⚠️ **重要**：请妥善保管密钥文件！发布应用需要使用相同的密钥签名。

### 3. 开发模式运行

\`\`\`bash
npm run dev
\`\`\`

在浏览器中打开 http://localhost:3000 查看游戏。

### 4. 构建 Web 版本

\`\`\`bash
npm run build
\`\`\`

构建后的文件将输出到 `dist/` 目录。

## Android APK 打包

### 手动打包流程

本项目提供了完全不使用 Gradle 的手动打包脚本，直接使用 Android SDK 工具：

\`\`\`bash
npm run build:android
\`\`\`

这个命令会执行以下步骤：

1. **构建 Web 资源** - 使用 Vite 构建游戏
2. **javac 编译 Java 壳** - 编译 MainActivity.java
3. **d8 转换成 DEX** - 将 .class 文件转换为 .dex
4. **aapt 打包资源** - 编译 XML 资源并打包
5. **zipalign 优化** - 对齐 APK 文件
6. **apksigner 签名** - 使用密钥签名 APK

### 构建输出

成功构建后，APK 文件位于：

\`\`\`
build-output/PhaserGame-v1.0.0.apk
\`\`\`

### 安装到设备

使用 ADB 安装：

\`\`\`bash
adb install build-output/PhaserGame-v1.0.0.apk
\`\`\`

或直接将 APK 文件传输到手机安装。

## 手动打包脚本说明

### build-android.cjs

核心打包脚本，实现了完整的 APK 构建流程：

- ✅ 无需 Gradle
- ✅ 直接使用 Android SDK 工具
- ✅ 完全透明的构建过程
- ✅ 易于调试和自定义

### 配置选项

在 `build-android.cjs` 中可以修改以下配置：

\`\`\`javascript
const CONFIG = {
  packageName: 'com.example.phasergame',  // 应用包名
  appName: 'PhaserGame',                   // 应用名称
  versionCode: '1',                        // 版本号（数字）
  versionName: '1.0.0',                    // 版本名称
  minSdkVersion: '22',                     // 最低 Android 版本 (5.1)
  targetSdkVersion: '33',                  // 目标 Android 版本
  buildToolsVersion: '34.0.0',            // Build Tools 版本
  
  // 签名配置
  keystore: 'my-release-key.keystore',
  keystoreAlias: 'my-key-alias',
  keystorePassword: 'android123',
  keyPassword: 'android123'
};
\`\`\`

## 项目结构

\`\`\`
phaserdemo/
├── src/
│   └── main.js              # Phaser 游戏代码
├── android-template/         # Android 项目模板
│   ├── AndroidManifest.xml  # 应用清单
│   ├── java/                # Java 源代码
│   │   └── com/example/phasergame/
│   │       └── MainActivity.java
│   └── res/                 # Android 资源
│       ├── values/
│       │   ├── strings.xml
│       │   ├── styles.xml
│       │   └── colors.xml
│       └── mipmap-*/        # 应用图标
├── dist/                    # 构建输出（Web）
├── build-output/            # APK 构建输出
├── build-android.cjs        # 手动打包脚本
├── create-keystore.cjs      # 密钥创建脚本
├── capacitor.config.json    # Capacitor 配置
├── vite.config.js           # Vite 配置
├── package.json
└── README.md
\`\`\`

## 常见问题

### 1. 找不到 Android SDK 工具

**错误**：`❌ 错误: 请设置 ANDROID_HOME 或 ANDROID_SDK_ROOT 环境变量`

**解决方案**：
- 确保已安装 Android SDK
- 设置 `ANDROID_HOME` 环境变量指向 SDK 目录
- Windows: 通常在 `C:\\Users\\YourName\\AppData\\Local\\Android\\Sdk`

### 2. Build Tools 版本不匹配

**错误**：`❌ 未找到工具: aapt`

**解决方案**：
- 使用 Android Studio SDK Manager 安装对应版本的 Build Tools
- 或修改 `build-android.cjs` 中的 `buildToolsVersion` 配置

### 3. Java 编译失败

**错误**：`javac: command not found`

**解决方案**：
- 安装 Java JDK 8+
- 确保 `javac` 在 PATH 环境变量中
- 测试：运行 `javac -version`

### 4. 签名失败

**错误**：`❌ 未找到签名文件`

**解决方案**：
- 先运行 `npm run create-keystore` 创建密钥
- 确保 `my-release-key.keystore` 文件存在于项目根目录

### 5. APK 安装失败

**错误**：`INSTALL_PARSE_FAILED_NO_CERTIFICATES`

**解决方案**：
- 检查 APK 是否正确签名
- 运行签名验证：`apksigner verify -v build-output/PhaserGame-v1.0.0.apk`

## 调试

### 启用 Android 调试

1. 在设备上启用开发者选项和 USB 调试
2. 连接设备并允许 USB 调试
3. 安装 APK
4. 使用 Chrome 调试：
   - 在 Chrome 中打开 `chrome://inspect`
   - 选择你的设备和 WebView

### 查看日志

\`\`\`bash
adb logcat | grep PhaserGame
\`\`\`

## 自定义和扩展

### 修改游戏

编辑 `src/main.js` 文件来自定义游戏逻辑。

### 修改应用图标

替换 `android-template/res/mipmap-*/` 目录中的图标文件。

### 修改应用信息

编辑以下文件：
- `android-template/res/values/strings.xml` - 应用名称
- `build-android.cjs` 中的 `CONFIG` - 包名、版本等
- `android-template/AndroidManifest.xml` - 权限、Activity 配置

## 性能优化

### 减小 APK 体积

1. 启用代码压缩（已在 `vite.config.js` 中配置）
2. 优化图片资源
3. 移除未使用的 Phaser 插件

### 提升运行性能

1. 减少游戏对象数量
2. 使用对象池复用游戏对象
3. 优化碰撞检测范围

## 发布到 Google Play

1. 使用发布密钥重新签名（不要使用测试密钥）
2. 创建新密钥：修改 `create-keystore.cjs` 中的配置
3. 按照 Google Play 控制台的指示上传 APK
4. 注意：首次发布需要创建 Google Play 开发者账号

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 资源链接

- [Phaser 官方文档](https://photonstorm.github.io/phaser3-docs/)
- [Capacitor 文档](https://capacitorjs.com/docs)
- [Android 开发者文档](https://developer.android.com/docs)
- [Android Build Tools 参考](https://developer.android.com/studio/command-line)

## 致谢

- Phaser.js - HTML5 游戏框架
- Capacitor - 跨平台应用运行时
- Vite - 快速构建工具

