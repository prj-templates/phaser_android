@echo off
chcp 65001 >nul
echo ========================================
echo  Phaser Game - 快速构建 APK
echo ========================================
echo.

:: 设置 Android SDK（如果需要）
if "%ANDROID_HOME%"=="" (
    echo ⚠️  ANDROID_HOME 未设置
    echo.
    set /p SDK_PATH="请输入 Android SDK 路径: "
    if "!SDK_PATH!"=="" (
        echo ❌ 未设置 ANDROID_HOME，无法继续
        pause
        exit /b 1
    )
    set ANDROID_HOME=!SDK_PATH!
)

echo ✅ 使用 Android SDK: %ANDROID_HOME%
echo.

:: 检查密钥文件
if not exist "my-release-key.keystore" (
    echo 🔑 创建签名密钥...
    call npm run create-keystore
    if %ERRORLEVEL% NEQ 0 (
        echo ❌ 密钥创建失败
        pause
        exit /b 1
    )
    echo.
)

:: 构建 APK
echo 🚀 开始构建 APK...
echo.
call pnpm run build:android

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo  🎉 构建成功！
    echo ========================================
    echo.
    echo 📱 APK 文件: build-output\PhaserGame-v1.0.0.apk
    echo.
    echo 安装到设备:
    echo   adb install build-output\PhaserGame-v1.0.0.apk
    echo.
) else (
    echo.
    echo ========================================
    echo  ❌ 构建失败
    echo ========================================
    echo.
    echo 请检查错误信息并确保:
    echo   1. ANDROID_HOME 设置正确
    echo   2. 已安装 Build Tools 34.0.0
    echo   3. 已安装 Android Platform 33
    echo.
)

pause

