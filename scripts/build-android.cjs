#!/usr/bin/env node

/**
 * 手动打包 Android APK 脚本
 * 不使用 Gradle，直接使用 Android SDK 工具
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 配置
const CONFIG = {
  packageName: 'com.example.gemcrush',
  appName: 'GemCrush',
  versionCode: '1',
  versionName: '1.0.0',
  minSdkVersion: '22',
  targetSdkVersion: '35',
  
  // 路径配置（需要用户设置 ANDROID_HOME 环境变量）
  androidHome: process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT,
  buildToolsVersion: '34.0.0', // 可根据实际安装调整
  
  // 项目路径
  projectRoot: path.join(__dirname, '..'),
  distDir: path.join(__dirname, '..', 'dist'),
  templateDir: path.join(__dirname, '..', 'android-template'),
  buildDir: path.join(__dirname, '..', 'build-output'),
  
  // 签名配置
  keystore: path.join(__dirname, '..', 'my-release-key.keystore'),
  keystoreAlias: 'my-key-alias',
  keystorePassword: 'android123',
  keyPassword: 'android123'
};

// 工具路径
let TOOLS = {};

function initTools() {
  if (!CONFIG.androidHome) {
    console.error('❌ 错误: 请设置 ANDROID_HOME 或 ANDROID_SDK_ROOT 环境变量');
    console.error('   例如: set ANDROID_HOME=C:\\Users\\YourName\\AppData\\Local\\Android\\Sdk');
    process.exit(1);
  }
  
  const buildToolsDir = path.join(CONFIG.androidHome, 'build-tools', CONFIG.buildToolsVersion);
  const platformTools = path.join(CONFIG.androidHome, 'platform-tools');
  
  TOOLS = {
    aapt: path.join(buildToolsDir, 'aapt.exe'),
    aapt2: path.join(buildToolsDir, 'aapt2.exe'),
    d8: path.join(buildToolsDir, 'd8.bat'),
    zipalign: path.join(buildToolsDir, 'zipalign.exe'),
    apksigner: path.join(buildToolsDir, 'apksigner.bat'),
    javac: 'javac', // 假设 JDK 在 PATH 中
    jar: 'jar'
  };
  
  // 检查工具是否存在
  console.log('🔍 检查工具...');
  const requiredTools = ['aapt', 'd8', 'zipalign', 'apksigner'];
  for (const tool of requiredTools) {
    if (!fs.existsSync(TOOLS[tool])) {
      console.error(`❌ 未找到工具: ${tool}`);
      console.error(`   路径: ${TOOLS[tool]}`);
      console.error(`   请检查 build-tools 版本是否为 ${CONFIG.buildToolsVersion}`);
      process.exit(1);
    }
  }
  console.log('✅ 工具检查完成\n');
}

function exec(cmd, options = {}) {
  console.log(`$ ${cmd}`);
  try {
    // Windows 下设置控制台代码页为 UTF-8
    const isWindows = process.platform === 'win32';
    const fullCmd = isWindows ? `chcp 65001 >nul && ${cmd}` : cmd;
    
    return execSync(fullCmd, { 
      stdio: options.silent ? 'pipe' : 'inherit',
      encoding: 'utf8',
      ...options 
    });
  } catch (error) {
    console.error(`❌ 命令执行失败: ${cmd}`);
    if (error.stdout) console.error(error.stdout);
    if (error.stderr) console.error(error.stderr);
    throw error;
  }
}

function cleanBuildDir() {
  console.log('🧹 清理构建目录...');
  if (fs.existsSync(CONFIG.buildDir)) {
    fs.rmSync(CONFIG.buildDir, { recursive: true, force: true });
  }
  
  const dirs = [
    CONFIG.buildDir,
    path.join(CONFIG.buildDir, 'gen'),
    path.join(CONFIG.buildDir, 'obj'),
    path.join(CONFIG.buildDir, 'bin'),
    path.join(CONFIG.buildDir, 'assets'),
    path.join(CONFIG.buildDir, 'res'),
    path.join(CONFIG.buildDir, 'classes'),
  ];
  
  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
  console.log('✅ 清理完成\n');
}

function copyAssets() {
  console.log('📦 复制资源文件...');
  
  // 复制 dist 目录到 assets
  const assetsDir = path.join(CONFIG.buildDir, 'assets');
  if (fs.existsSync(CONFIG.distDir)) {
    copyDir(CONFIG.distDir, assetsDir);
    
    // 复制测试页面（用于调试）
    const testHtml = path.join(CONFIG.templateDir, 'test.html');
    if (fs.existsSync(testHtml)) {
      fs.copyFileSync(testHtml, path.join(assetsDir, 'test.html'));
    }
    
    console.log('✅ 资源文件复制完成\n');
  } else {
    console.error('❌ dist 目录不存在，请先运行: npm run build');
    process.exit(1);
  }
}

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function prepareResources() {
  console.log('📋 准备资源文件...');
  
  // 复制资源文件
  const resDir = path.join(CONFIG.buildDir, 'res');
  const templateResDir = path.join(CONFIG.templateDir, 'res');
  
  if (fs.existsSync(templateResDir)) {
    copyDir(templateResDir, resDir);
  }
  
  // 创建简单的图标（如果不存在）
  const mipmapDirs = ['mipmap-mdpi', 'mipmap-hdpi', 'mipmap-xhdpi', 'mipmap-xxhdpi', 'mipmap-xxxhdpi'];
  for (const mipmapDir of mipmapDirs) {
    const dir = path.join(resDir, mipmapDir);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // 创建 ic_launcher.xml (主图标)
    const iconXml = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="48dp"
    android:height="48dp"
    android:viewportWidth="48"
    android:viewportHeight="48">
    <path
        android:fillColor="#2d2d2d"
        android:pathData="M0,0h48v48h-48z"/>
    <path
        android:fillColor="#ffffff"
        android:pathData="M24,12c-6.6,0 -12,5.4 -12,12s5.4,12 12,12 12,-5.4 12,-12 -5.4,-12 -12,-12z"/>
</vector>`;
    fs.writeFileSync(path.join(dir, 'ic_launcher.xml'), iconXml);
  }
  
  console.log('✅ 资源准备完成\n');
}

function compileResources() {
  console.log('🔨 编译资源文件 (aapt)...');
  
  const androidJar = path.join(CONFIG.androidHome, 'platforms', `android-${CONFIG.targetSdkVersion}`, 'android.jar');
  const manifestPath = path.join(CONFIG.templateDir, 'AndroidManifest.xml');
  const resDir = path.join(CONFIG.buildDir, 'res');
  const genDir = path.join(CONFIG.buildDir, 'gen');
  const outputApk = path.join(CONFIG.buildDir, 'bin', 'resources.ap_');
  
  if (!fs.existsSync(androidJar)) {
    console.error(`❌ 未找到 android.jar: ${androidJar}`);
    console.error(`   请安装 Android SDK Platform ${CONFIG.targetSdkVersion}`);
    process.exit(1);
  }
  
  const aaptCmd = `"${TOOLS.aapt}" package -f -m ` +
    `-J "${genDir}" ` +
    `-M "${manifestPath}" ` +
    `-S "${resDir}" ` +
    `-I "${androidJar}" ` +
    `-F "${outputApk}"`;
  
  exec(aaptCmd);
  console.log('✅ 资源编译完成\n');
}

function compileJava() {
  console.log('☕ 编译 Java 代码 (javac)...');
  
  const androidJar = path.join(CONFIG.androidHome, 'platforms', `android-${CONFIG.targetSdkVersion}`, 'android.jar');
  const javaDir = path.join(CONFIG.templateDir, 'java');
  const genDir = path.join(CONFIG.buildDir, 'gen');
  const classesDir = path.join(CONFIG.buildDir, 'classes');
  
  // 查找所有 Java 文件
  const javaFiles = findFiles(javaDir, '.java').concat(findFiles(genDir, '.java'));
  
  if (javaFiles.length === 0) {
    console.error('❌ 未找到 Java 源文件');
    process.exit(1);
  }
  
  // 创建临时文件列表
  const fileListPath = path.join(CONFIG.buildDir, 'java-files.txt');
  fs.writeFileSync(fileListPath, javaFiles.join('\n'), 'utf8');
  
  const javacCmd = `"${TOOLS.javac}" -encoding UTF-8 ` +
    `--release 17 ` +
    `-Xlint:-deprecation ` +
    `-d "${classesDir}" ` +
    `-classpath "${androidJar}" ` +
    `@"${fileListPath}"`;
  
  exec(javacCmd);
  console.log('✅ Java 编译完成\n');
}

function convertToDex() {
  console.log('🔄 转换为 DEX (d8)...');
  
  const classesDir = path.join(CONFIG.buildDir, 'classes');
  const dexOutput = path.join(CONFIG.buildDir, 'classes.dex');
  
  // 查找所有 class 文件
  const classFiles = findFiles(classesDir, '.class');
  
  if (classFiles.length === 0) {
    console.error('❌ 未找到编译后的 class 文件');
    process.exit(1);
  }
  
  const androidJar = path.join(CONFIG.androidHome, 'platforms', `android-${CONFIG.targetSdkVersion}`, 'android.jar');
  
  const d8Cmd = `"${TOOLS.d8}" ` +
    `--lib "${androidJar}" ` +
    `--output "${CONFIG.buildDir}" ` +
    `--min-api ${CONFIG.minSdkVersion} ` +
    classFiles.map(f => `"${f}"`).join(' ');
  
  exec(d8Cmd);
  console.log('✅ DEX 转换完成\n');
}

function packageApk() {
  console.log('📦 打包 APK...');
  
  const resourcesApk = path.join(CONFIG.buildDir, 'bin', 'resources.ap_');
  const unsignedApk = path.join(CONFIG.buildDir, 'app-unsigned.apk');
  const assetsDir = path.join(CONFIG.buildDir, 'assets');
  const classesDex = path.join(CONFIG.buildDir, 'classes.dex');
  
  // 复制 resources.ap_ 作为基础
  fs.copyFileSync(resourcesApk, unsignedApk);
  
  // 使用 aapt 添加 dex 和 assets
  const addDexCmd = `"${TOOLS.aapt}" add "${unsignedApk}" classes.dex`;
  exec(addDexCmd, { cwd: CONFIG.buildDir });
  
  // 添加 assets
  if (fs.existsSync(assetsDir)) {
    const assetFiles = findAllFiles(assetsDir);
    for (const file of assetFiles) {
      const relativePath = path.relative(CONFIG.buildDir, file).replace(/\\/g, '/');
      const addAssetCmd = `"${TOOLS.aapt}" add "${unsignedApk}" "${relativePath}"`;
      exec(addAssetCmd, { cwd: CONFIG.buildDir });
    }
  }
  
  console.log('✅ APK 打包完成\n');
}

function zipAlign() {
  console.log('⚡ 优化 APK (zipalign)...');
  
  const unsignedApk = path.join(CONFIG.buildDir, 'app-unsigned.apk');
  const alignedApk = path.join(CONFIG.buildDir, 'app-unsigned-aligned.apk');
  
  const zipalignCmd = `"${TOOLS.zipalign}" -f -p 4 "${unsignedApk}" "${alignedApk}"`;
  exec(zipalignCmd);
  
  // 删除未对齐的 APK
  fs.unlinkSync(unsignedApk);
  
  console.log('✅ APK 优化完成\n');
}

function signApk() {
  console.log('🔐 签名 APK (apksigner)...');
  
  const alignedApk = path.join(CONFIG.buildDir, 'app-unsigned-aligned.apk');
  const signedApk = path.join(CONFIG.buildDir, `${CONFIG.appName}-v${CONFIG.versionName}.apk`);
  
  if (!fs.existsSync(CONFIG.keystore)) {
    console.error(`❌ 未找到签名文件: ${CONFIG.keystore}`);
    console.error('   请先运行: npm run create-keystore');
    process.exit(1);
  }
  
  const signCmd = `"${TOOLS.apksigner}" sign ` +
    `--ks "${CONFIG.keystore}" ` +
    `--ks-key-alias ${CONFIG.keystoreAlias} ` +
    `--ks-pass pass:${CONFIG.keystorePassword} ` +
    `--key-pass pass:${CONFIG.keyPassword} ` +
    `--out "${signedApk}" ` +
    `"${alignedApk}"`;
  
  exec(signCmd);
  
  // 验证签名
  console.log('\n🔍 验证签名...');
  const verifyCmd = `"${TOOLS.apksigner}" verify -v "${signedApk}"`;
  exec(verifyCmd);
  
  console.log(`\n✅ APK 签名完成: ${signedApk}\n`);
}

function findFiles(dir, ext) {
  const files = [];
  
  if (!fs.existsSync(dir)) {
    return files;
  }
  
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...findFiles(fullPath, ext));
    } else if (entry.name.endsWith(ext)) {
      files.push(fullPath);
    }
  }
  
  return files;
}

function findAllFiles(dir) {
  const files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...findAllFiles(fullPath));
    } else {
      files.push(fullPath);
    }
  }
  
  return files;
}

// 主流程
async function main() {
  console.log('🚀 开始构建 Android APK\n');
  console.log('=' .repeat(50));
  
  try {
    initTools();
    cleanBuildDir();
    copyAssets();
    prepareResources();
    compileResources();
    compileJava();
    convertToDex();
    packageApk();
    zipAlign();
    signApk();
    
    console.log('=' .repeat(50));
    console.log('🎉 构建成功!');
    console.log(`📱 APK 位置: ${path.join(CONFIG.buildDir, `${CONFIG.appName}-v${CONFIG.versionName}.apk`)}`);
    console.log('\n安装命令:');
    console.log(`  adb install "${path.join(CONFIG.buildDir, `${CONFIG.appName}-v${CONFIG.versionName}.apk`)}"`);
    
  } catch (error) {
    console.error('\n❌ 构建失败:', error.message);
    process.exit(1);
  }
}

// 运行
if (require.main === module) {
  main();
}

module.exports = { CONFIG, main };

