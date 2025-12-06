# Android APK 手动打包详细说明

## 📚 手动打包流程详解

本项目实现了完全不使用 Gradle 的 Android APK 打包流程，直接使用 Android SDK 命令行工具。

## 🔧 工具链说明

### 1. javac - Java 编译器

**作用**: 将 `.java` 源代码编译为 `.class` 字节码文件

**命令示例**:
\`\`\`bash
javac -encoding UTF-8 \
      -source 1.8 -target 1.8 \
      -d build/classes \
      -classpath android.jar \
      MainActivity.java
\`\`\`

**输入**: `.java` 文件  
**输出**: `.class` 文件

---

### 2. d8 - DEX 编译器

**作用**: 将 Java 字节码 (`.class`) 转换为 Android DEX 格式 (`.dex`)

DEX (Dalvik Executable) 是 Android 虚拟机使用的字节码格式，比标准 Java 字节码更紧凑。

**命令示例**:
\`\`\`bash
d8 --lib android.jar \
   --output build/ \
   --min-api 22 \
   build/classes/**/*.class
\`\`\`

**输入**: `.class` 文件  
**输出**: `classes.dex` 文件

**参数说明**:
- `--lib`: 指定 Android SDK JAR 库
- `--output`: 输出目录
- `--min-api`: 最低 API 级别（Android 5.1 = API 22）

---

### 3. aapt - Android Asset Packaging Tool

**作用**: 编译 Android 资源文件（XML、图片等）并生成资源包

**步骤 A - 编译资源**:
\`\`\`bash
aapt package -f -m \
     -J gen/ \
     -M AndroidManifest.xml \
     -S res/ \
     -I android.jar \
     -F bin/resources.ap_
\`\`\`

**参数说明**:
- `-f`: 强制覆盖已存在的文件
- `-m`: 生成资源的 Java 代码（R.java）
- `-J`: 生成的 R.java 输出目录
- `-M`: AndroidManifest.xml 路径
- `-S`: 资源目录 (res/)
- `-I`: 引用的 android.jar
- `-F`: 输出的资源包文件

**输出**:
- `gen/R.java` - 资源 ID 常量
- `bin/resources.ap_` - 编译后的资源包

**步骤 B - 添加 DEX 到 APK**:
\`\`\`bash
aapt add app.apk classes.dex
\`\`\`

**步骤 C - 添加 Assets**:
\`\`\`bash
aapt add app.apk assets/index.html
aapt add app.apk assets/main.js
\`\`\`

---

### 4. zipalign - APK 对齐工具

**作用**: 优化 APK 文件，使未压缩的数据在内存中对齐，减少运行时内存占用

Android 系统可以通过内存映射直接访问对齐的数据，提高性能。

**命令示例**:
\`\`\`bash
zipalign -f -p 4 app-unsigned.apk app-unsigned-aligned.apk
\`\`\`

**参数说明**:
- `-f`: 强制覆盖
- `-p`: 确保共享对象文件页对齐
- `4`: 4 字节对齐

**为什么需要对齐?**
- 减少运行时内存占用
- 提高应用启动速度
- Google Play 要求 APK 必须对齐

---

### 5. apksigner - APK 签名工具

**作用**: 使用密钥对 APK 进行数字签名，证明应用来源和完整性

**命令示例**:
\`\`\`bash
apksigner sign \
    --ks my-release-key.keystore \
    --ks-key-alias my-key-alias \
    --ks-pass pass:android123 \
    --key-pass pass:android123 \
    --out app-signed.apk \
    app-unsigned-aligned.apk
\`\`\`

**参数说明**:
- `--ks`: 密钥库文件路径
- `--ks-key-alias`: 密钥别名
- `--ks-pass`: 密钥库密码
- `--key-pass`: 密钥密码
- `--out`: 输出的签名 APK

**验证签名**:
\`\`\`bash
apksigner verify -v app-signed.apk
\`\`\`

**为什么需要签名?**
- Android 系统要求所有 APK 必须签名
- 证明应用来源（防止篡改）
- 更新应用时必须使用相同密钥

---

## 📦 完整构建流程

### 流程图

\`\`\`
┌─────────────────┐
│  Web 资源构建   │  (Vite)
│  index.html     │
│  main.js        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Java 源代码    │
│  MainActivity   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  javac 编译     │  ──→  .class 文件
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  d8 转换 DEX    │  ──→  classes.dex
└────────┬────────┘
         │
         ▼
┌─────────────────┐      ┌─────────────────┐
│  aapt 编译资源  │ ←──  │  AndroidManifest│
│                 │      │  res/           │
└────────┬────────┘      └─────────────────┘
         │
         ▼
┌─────────────────┐
│  aapt 打包 APK  │  ──→  app-unsigned.apk
│  (资源+DEX+     │
│   Assets)       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  zipalign 优化  │  ──→  app-unsigned-aligned.apk
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  apksigner 签名 │  ──→  app-signed.apk
└─────────────────┘
         │
         ▼
    ✅ 完成！可以安装的 APK
\`\`\`

---

## 🗂️ 文件结构说明

### APK 文件结构

一个 APK 实际上是一个 ZIP 压缩包，包含以下内容：

\`\`\`
app.apk
├── AndroidManifest.xml    (编译后的二进制格式)
├── classes.dex             (DEX 字节码)
├── resources.arsc          (资源索引表)
├── assets/                 (应用资源 - 我们的游戏文件)
│   ├── index.html
│   ├── main.js
│   └── ...
├── res/                    (Android 资源)
│   ├── drawable/
│   ├── mipmap/
│   └── values/
├── META-INF/               (签名信息)
│   ├── CERT.RSA
│   ├── CERT.SF
│   └── MANIFEST.MF
└── lib/                    (原生库 - 我们不需要)
\`\`\`

---

## 🔑 签名密钥说明

### 生成密钥

使用 `keytool` (JDK 自带):

\`\`\`bash
keytool -genkeypair \
    -keystore my-release-key.keystore \
    -alias my-key-alias \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -storepass android123 \
    -keypass android123 \
    -dname "CN=PhaserGame, OU=Dev, O=MyCompany, L=City, ST=State, C=CN"
\`\`\`

### 密钥类型

**Debug Key**:
- 用于开发测试
- 系统自动生成
- 不能用于 Google Play 发布

**Release Key**:
- 用于正式发布
- 必须自己生成和管理
- ⚠️ **丢失无法找回，应用无法更新！**

### 密钥管理最佳实践

1. **备份密钥文件** - 保存多个副本
2. **不要提交到 Git** - 添加到 `.gitignore`
3. **使用强密码** - 生产环境不要用 `android123`
4. **记录密钥信息** - 密码、别名、有效期
5. **定期备份** - 云存储 + 本地存储

---

## 🆚 与 Gradle 的对比

### Gradle 方式

\`\`\`groovy
// build.gradle
android {
    compileSdkVersion 33
    ...
}

dependencies {
    implementation 'androidx.appcompat:appcompat:1.6.0'
    ...
}
\`\`\`

**优点**:
- ✅ 自动化程度高
- ✅ 依赖管理方便
- ✅ 插件生态丰富

**缺点**:
- ❌ 构建过程不透明
- ❌ 配置复杂
- ❌ 构建速度慢
- ❌ 需要下载大量依赖

### 手动打包方式（本项目）

**优点**:
- ✅ 完全透明的构建过程
- ✅ 可以精确控制每一步
- ✅ 不需要下载额外依赖
- ✅ 学习 Android 打包机制的好方法
- ✅ 构建速度快（对于简单项目）

**缺点**:
- ❌ 需要手动管理所有步骤
- ❌ 不适合大型项目
- ❌ 没有依赖管理
- ❌ 需要了解底层工具

---

## 💡 高级技巧

### 1. 多 DEX 支持

如果应用超过 65536 个方法限制：

\`\`\`bash
d8 --multi-dex \
   --output build/ \
   classes/**/*.class
\`\`\`

会生成 `classes.dex`, `classes2.dex`, ...

### 2. 代码混淆

使用 R8 (d8 的升级版) 可以混淆和压缩代码：

\`\`\`bash
r8 --lib android.jar \
   --output build/ \
   --pg-conf proguard-rules.pro \
   classes/**/*.class
\`\`\`

### 3. 资源压缩

使用 `aapt2` 可以更好地压缩资源：

\`\`\`bash
# 编译资源
aapt2 compile --dir res -o compiled.zip

# 链接资源
aapt2 link -o resources.ap_ \
     --manifest AndroidManifest.xml \
     -I android.jar \
     compiled.zip
\`\`\`

### 4. 原生库支持

如果需要包含 `.so` 文件：

\`\`\`bash
# 添加到 APK
aapt add app.apk lib/armeabi-v7a/libnative.so
aapt add app.apk lib/arm64-v8a/libnative.so
\`\`\`

---

## 🐛 调试技巧

### 查看 APK 内容

\`\`\`bash
# 解压 APK
unzip app.apk -d apk-contents/

# 或使用 aapt 查看
aapt dump badging app.apk
aapt list -v app.apk
\`\`\`

### 反编译 DEX

\`\`\`bash
# 使用 d8 反编译
d8 --dex --output classes/ classes.dex
\`\`\`

### 验证 APK

\`\`\`bash
# 检查对齐
zipalign -c -v 4 app.apk

# 检查签名
apksigner verify -v app.apk

# 查看签名证书
keytool -printcert -jarfile app.apk
\`\`\`

### 查看 Android 日志

\`\`\`bash
# 实时日志
adb logcat

# 过滤应用日志
adb logcat | grep "com.example.phasergame"

# WebView 调试
adb logcat | grep "chromium"
\`\`\`

---

## 📚 参考资源

### 官方文档

- [Android Build Process](https://developer.android.com/studio/build)
- [AAPT2](https://developer.android.com/studio/command-line/aapt2)
- [D8 & R8](https://developer.android.com/studio/command-line/d8)
- [apksigner](https://developer.android.com/studio/command-line/apksigner)

### 工具位置

所有工具都在 Android SDK 中：

\`\`\`
$ANDROID_HOME/
├── build-tools/
│   └── 34.0.0/
│       ├── aapt.exe
│       ├── aapt2.exe
│       ├── d8.bat
│       ├── zipalign.exe
│       └── apksigner.bat
├── platforms/
│   └── android-33/
│       └── android.jar
└── platform-tools/
    └── adb.exe
\`\`\`

---

## ❓ 常见问题解答

### Q: 为什么不用 Gradle？

A: Gradle 很强大但也很复杂。手动打包可以：
- 更好地理解 Android 构建过程
- 完全控制构建流程
- 避免 Gradle 配置问题
- 对于简单项目更快速

### Q: 这种方式适合生产环境吗？

A: 对于简单的 WebView 应用可以，但复杂应用建议使用 Gradle：
- 依赖管理更方便
- 支持第三方库
- CI/CD 集成更好
- 团队协作更容易

### Q: 如何添加第三方 JAR 库？

A: 在编译时添加到 classpath：

\`\`\`bash
javac -classpath "android.jar;lib1.jar;lib2.jar" \
      -d build/classes \
      *.java
\`\`\`

### Q: 能构建 AAB (Android App Bundle) 吗？

A: AAB 格式更复杂，建议使用 bundletool：

\`\`\`bash
bundletool build-bundle \
    --modules base.zip \
    --output app.aab
\`\`\`

但手动构建 AAB 比 APK 复杂得多，一般仍使用 Gradle。

---

## 🎯 总结

手动打包 Android APK 的核心流程：

1. **javac** → 编译 Java 代码为字节码
2. **d8** → 转换为 Android DEX 格式
3. **aapt** → 编译资源并打包
4. **zipalign** → 优化内存对齐
5. **apksigner** → 数字签名

这个过程虽然繁琐，但让我们完全理解 APK 的构建过程，对于学习 Android 开发和调试构建问题非常有帮助！

🎉 Happy Coding!

