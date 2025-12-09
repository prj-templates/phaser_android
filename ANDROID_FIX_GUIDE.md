# Android 修复指南

## 已完成的修改

### 1. 应用名称更新
- ✅ `android/app/src/main/res/values/strings.xml` - 改为"头脑大师"
- ✅ `android/app/build.gradle` - 包名改为 `com.example.brainmaster`
- ✅ `capacitor.config.ts` - appId 和 appName 更新
- ✅ `MainActivity.java` - 移动到新包路径并更新包名

### 2. 横屏锁定
- ✅ `AndroidManifest.xml` - 添加 `android:screenOrientation="landscape"`
- ✅ `src/main.js` - 改进横屏锁定逻辑，支持 Capacitor API

### 3. 状态栏适配
- ✅ `index.html` - 添加状态栏元标签
- ✅ `src/style.css` - 添加 `safe-area-inset` 适配
- ✅ `.game-header` - 顶部安全区域适配
- ✅ `body` - 添加顶部和底部安全区域内边距

### 4. 返回按钮修复
- ✅ 添加 `z-index: 100` 确保按钮在最上层
- ✅ 添加 `touch-action: manipulation` 改善触摸响应
- ✅ 同时监听 `click` 和 `touchend` 事件
- ✅ 添加 `preventDefault()` 和 `stopPropagation()`

### 5. 竖屏适配优化
- ✅ 改进响应式布局
- ✅ 竖屏时使用2列网格（类别）和1列网格（游戏）
- ✅ 小屏幕优化字体和间距

### 6. 背景音乐开关
- ✅ 首页添加音乐开关按钮
- ✅ 使用 localStorage 保存音乐开关状态
- ✅ 音乐占位符（待添加实际音频文件）

### 7. ProGuard 规则
- ✅ 添加 Capacitor 和 WebView 混淆保护规则

## 在 Android Studio 中构建

1. **打开项目**
   ```bash
   npx cap open android
   ```

2. **等待 Gradle 同步完成**
   - Android Studio 会自动同步依赖

3. **选择设备或模拟器**
   - 连接真机或启动模拟器

4. **点击运行按钮（绿色三角）**
   - 或按 Shift+F10

## 如果仍然闪退，检查以下内容

### 1. 查看 Logcat 日志
在 Android Studio 底部打开 Logcat，过滤：
```
package:com.example.brainmaster
```

### 2. 常见闪退原因

**包名不匹配**
确保以下文件中的包名一致：
- `android/app/build.gradle`: `com.example.brainmaster`
- `MainActivity.java`: `package com.example.brainmaster;`
- `strings.xml`: `com.example.brainmaster`
- `capacitor.config.ts`: `com.example.brainmaster`

**WebView 加载失败**
检查 `dist/` 目录是否有构建产物：
```bash
npm run build
npx cap sync android
```

**权限问题**
确认 `AndroidManifest.xml` 中有必要的权限

### 3. 清理重建
```bash
cd android
./gradlew clean
cd ..
npm run build
npx cap sync android
```

然后在 Android Studio 中：
- Build → Clean Project
- Build → Rebuild Project

### 4. 检查 JavaScript 错误
在 Chrome 中打开：
```
chrome://inspect
```
选择你的设备，可以看到 WebView 的控制台输出

## 调试技巧

### 查看应用启动日志
```bash
adb logcat | grep -i "capacitor\|chromium\|console"
```

### 重新安装应用
```bash
adb uninstall com.example.brainmaster
```
然后重新运行

### 检查 Capacitor 初始化
在 `MainActivity.java` 中添加日志：
```java
@Override
public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    android.util.Log.d("MainActivity", "Activity Created");
}
```

## 已知问题和解决方案

### Phaser CDN 加载
确保设备/模拟器有网络连接，因为使用了 CDN：
```html
<script src="https://cdn.jsdelivr.net/npm/phaser@3.87.0/dist/phaser.min.js"></script>
```

可以考虑改为本地引入：
```bash
npm install phaser
```

### 状态栏重叠
如果状态栏仍然重叠内容，在 Android Studio 中：
1. 检查 `values/styles.xml`
2. 确保使用 `AppTheme.NoActionBarLaunch`

## 构建发布版本

```bash
cd android
./gradlew assembleRelease
```

APK 输出路径：
```
android/app/build/outputs/apk/release/app-release-unsigned.apk
```

## 需要签名发布版本

1. 生成密钥库（如果没有）：
```bash
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

2. 在 `android/app/build.gradle` 中配置签名

3. 构建签名版本：
```bash
./gradlew assembleRelease
```

