# Android 构建指南

## 避开 Gradle 陷阱的方法

### 方案 1：使用配置好的 Gradle（推荐）

已经为你配置好了：
- ✅ 使用阿里云镜像（加速下载）
- ✅ 增加超时时间
- ✅ 启用缓存和并行构建
- ✅ 优化内存设置

**直接构建：**

```bash
cd android
./gradlew assembleDebug
```

APK 输出位置：`android/app/build/outputs/apk/debug/app-debug.apk`

### 方案 2：使用 Android Studio（最简单）

```bash
pnpm run cap:open
```

然后点击绿色 ▶️ 按钮，Android Studio 会处理一切。

### 方案 3：命令行快速构建

```bash
# 一键构建并安装到手机
cd android && ./gradlew installDebug && cd ..
```

## 常见 Gradle 问题解决

### 问题 1：下载依赖慢

**已解决** - 使用阿里云镜像，已配置在 `android/build.gradle`

### 问题 2：内存不足

**已解决** - 增加到 2GB，配置在 `android/gradle.properties`

### 问题 3：版本冲突

确保 JDK 17+：
```bash
java -version  # 应该显示 17 或更高
```

### 问题 4：首次构建太慢

这是正常的，Gradle 需要下载很多依赖。配置好镜像后：
- 首次：5-10 分钟
- 之后：30 秒内

## 完全避开 Gradle？

**不可能** - Capacitor 插件需要 Gradle 编译原生代码。

但可以：
1. 构建一次后复用
2. 只修改 Web 代码时不需要重新构建
3. 使用 Android Studio 让它后台处理

## 快速开发流程

```bash
# 1. Web 开发（不需要 Gradle）
pnpm run dev

# 2. 同步到 Android（快速）
pnpm run cap:sync

# 3. 只在首次或改了原生代码时重新构建
cd android && ./gradlew assembleDebug
```

## 构建失败怎么办？

```bash
# 清理缓存重新构建
cd android
./gradlew clean
./gradlew assembleDebug
```

## 极速构建技巧

在 `android/gradle.properties` 添加：
```properties
# 跳过不必要的任务
org.gradle.configureondemand=true

# 使用构建缓存
org.gradle.caching=true
```

## 总结

Gradle 虽然麻烦，但配置好后就能用了。关键是：
- ✅ 使用国内镜像
- ✅ 增加超时时间  
- ✅ 缓存构建结果
- ✅ Web 开发不需要重新构建

第一次慢是正常的，忍一次就好了！

