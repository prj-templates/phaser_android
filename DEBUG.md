# Android APK 调试指南

## 黑屏问题排查

如果 APK 安装后打开显示黑屏，按照以下步骤排查：

### 1. 查看日志

连接设备并查看 logcat 日志：

\`\`\`bash
adb logcat | grep -E "PhaserGame|chromium|Console"
\`\`\`

或者只看我们的应用：

\`\`\`bash
adb logcat | grep PhaserGame
\`\`\`

### 2. 测试 WebView 是否工作

临时修改 MainActivity.java 加载测试页面：

\`\`\`java
// 将这行：
webView.loadUrl("file:///android_asset/index.html");

// 改为：
webView.loadUrl("file:///android_asset/test.html");
\`\`\`

然后重新构建和安装。如果看到彩色页面和时钟，说明 WebView 正常工作。

### 3. 检查资源文件

查看 APK 内容：

\`\`\`bash
# 解压 APK
unzip -l build-output/PhaserGame-v1.0.0.apk

# 检查 assets 目录
unzip -l build-output/PhaserGame-v1.0.0.apk | grep assets
\`\`\`

确保包含：
- `assets/index.html`
- `assets/assets/` (Vite 构建的资源)
- `assets/*.js` (主要的 JavaScript 文件)

### 4. 常见问题和解决方案

#### 问题 1: 页面加载但游戏不显示

**可能原因**: Phaser 初始化失败

**解决方案**: 检查 Phaser 配置中的 parent 元素是否存在

在 `src/main.js` 中检查：
\`\`\`javascript
const config = {
  parent: 'game-container',  // 确保 HTML 中有这个 ID
  // ...
};
\`\`\`

#### 问题 2: JavaScript 错误

**可能原因**: 模块加载失败

**解决方案**: 确保 Vite 构建正确，检查 `vite.config.js`：
\`\`\`javascript
export default defineConfig({
  base: './',  // 重要！使用相对路径
  // ...
});
\`\`\`

#### 问题 3: 白屏或闪退

**可能原因**: WebView 权限不足

**解决方案**: 已在 MainActivity.java 中添加：
\`\`\`java
webSettings.setAllowFileAccessFromFileURLs(true);
webSettings.setAllowUniversalAccessFromFileURLs(true);
\`\`\`

### 5. 启用远程调试

使用 Chrome DevTools 调试 WebView：

1. 在手机上打开应用
2. 在电脑上打开 Chrome，访问 `chrome://inspect`
3. 找到你的设备和应用
4. 点击 "inspect" 开始调试

### 6. 简化测试

创建最简单的测试页面 `android-template/simple.html`：

\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Simple Test</title>
</head>
<body style="background: red; color: white; padding: 20px;">
    <h1>如果你看到这个，WebView 工作正常！</h1>
    <p id="test">JavaScript 测试...</p>
    <script>
        document.getElementById('test').textContent = 'JavaScript 正常工作！';
        console.log('Simple test loaded');
    </script>
</body>
</html>
\`\`\`

然后修改 MainActivity.java 加载它：
\`\`\`java
webView.loadUrl("file:///android_asset/simple.html");
\`\`\`

### 7. 检查 Vite 构建输出

确保 Web 版本正常工作：

\`\`\`bash
pnpm run build
pnpm run preview
\`\`\`

在浏览器中测试 http://localhost:4173

如果浏览器能正常运行，但 Android 不行，问题在于资源路径或 WebView 配置。

### 8. 最终检查清单

- [ ] `pnpm run build` 成功完成
- [ ] `dist/` 目录包含 `index.html` 和 `assets/`
- [ ] WebView 权限已正确配置
- [ ] 硬件加速已启用
- [ ] AndroidManifest.xml 中的权限已添加
- [ ] 没有 logcat 错误信息
- [ ] Chrome inspect 可以连接到 WebView

### 9. 快速修复命令

\`\`\`bash
# 完整的重新构建流程
pnpm run build
pnpm run build:android

# 卸载旧版本
adb uninstall com.example.phasergame

# 安装新版本
adb install build-output/PhaserGame-v1.0.0.apk

# 实时查看日志
adb logcat -c && adb logcat | grep PhaserGame
\`\`\`

## 成功的标志

当一切正常时，你应该在 logcat 中看到：

\`\`\`
D/PhaserGame: Loading game...
D/PhaserGame: Page loaded: file:///android_asset/index.html
D/PhaserGame: Console: Phaser initialized
\`\`\`

## 需要更多帮助？

如果问题仍然存在，请提供：
1. 完整的 logcat 输出
2. `adb logcat | grep -E "PhaserGame|chromium" > debug.log`
3. APK 内的 assets 列表
4. 浏览器中的游戏是否正常工作

