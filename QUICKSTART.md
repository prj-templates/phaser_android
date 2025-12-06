# 快速开始指南

## 🚀 5 分钟构建你的第一个 Android APK

### 步骤 1: 安装依赖

\`\`\`bash
npm install
\`\`\`

### 步骤 2: 设置 Android SDK（如果还没有）

在命令行中设置：

\`\`\`cmd
# Windows
set ANDROID_HOME=C:\\Users\\YourName\\AppData\\Local\\Android\\Sdk

# 或者在系统环境变量中永久设置
\`\`\`

### 步骤 3: 创建签名密钥

\`\`\`bash
npm run create-keystore
\`\`\`

### 步骤 4: 构建 APK

\`\`\`bash
npm run build:android
\`\`\`

### 步骤 5: 安装到手机

\`\`\`bash
adb install build-output/PhaserGame-v1.0.0.apk
\`\`\`

## 🎮 开发模式

在浏览器中测试游戏：

\`\`\`bash
npm run dev
# 打开 http://localhost:3000
\`\`\`

## 📦 构建流程说明

`npm run build:android` 会自动执行：

1. ✅ **npm run build** - 构建 Web 资源
2. ✅ **javac** - 编译 Java 代码
3. ✅ **d8** - 转换为 DEX 格式
4. ✅ **aapt** - 打包资源文件
5. ✅ **zipalign** - 优化 APK
6. ✅ **apksigner** - 签名 APK

## ⚠️ 常见问题

### 找不到 ANDROID_HOME

确保 Android SDK 已安装并设置环境变量。

通常位置：
- Windows: `C:\\Users\\YourName\\AppData\\Local\\Android\\Sdk`
- Linux: `~/Android/Sdk`
- macOS: `~/Library/Android/sdk`

### 找不到 Build Tools

使用 Android Studio 的 SDK Manager 安装：
- Android SDK Platform 33
- Android SDK Build-Tools 34.0.0

### javac 命令不存在

安装 Java JDK 并添加到 PATH：
- 下载：https://adoptium.net/
- 安装后测试：`javac -version`

## 📝 自定义配置

修改 `build-android.cjs` 中的 CONFIG：

\`\`\`javascript
const CONFIG = {
  packageName: 'com.example.phasergame',  // 修改包名
  appName: 'PhaserGame',                   // 修改应用名
  versionCode: '1',                        // 版本号
  versionName: '1.0.0',                    // 版本名称
  // ...
};
\`\`\`

## 🎯 下一步

- 查看 `README.md` 了解完整文档
- 编辑 `src/main.js` 自定义游戏
- 修改 `build-android.cjs` 配置应用信息
- 修改 `android-template/` 定制 Android 应用

## 💡 提示

- 首次构建可能需要 1-2 分钟
- 确保有足够的磁盘空间（至少 500MB）
- 使用 `--verbose` 查看详细日志（需要修改脚本）
- 保管好 `my-release-key.keystore` 密钥文件！

祝你玩得开心！🎉

