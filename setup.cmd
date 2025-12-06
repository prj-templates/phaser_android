@echo off
chcp 65001 >nul
echo ========================================
echo  Phaser Game - 环境设置
echo ========================================
echo.

:: 检查 Node.js
echo [1/4] 检查 Node.js...
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ 未找到 Node.js，请先安装 Node.js
    echo    下载地址: https://nodejs.org/
    pause
    exit /b 1
)
node --version
echo ✅ Node.js 已安装
echo.

:: 检查 Java
echo [2/4] 检查 Java JDK...
where javac >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ 未找到 Java JDK，请先安装 JDK
    echo    下载地址: https://adoptium.net/
    pause
    exit /b 1
)
javac -version
echo ✅ Java JDK 已安装
echo.

:: 检查 Android SDK
echo [3/4] 检查 Android SDK...
if "%ANDROID_HOME%"=="" (
    echo ⚠️  未设置 ANDROID_HOME 环境变量
    echo.
    echo    常见位置:
    echo    C:\Users\%USERNAME%\AppData\Local\Android\Sdk
    echo.
    set /p SDK_PATH="请输入 Android SDK 路径 (或按 Enter 跳过): "
    if not "!SDK_PATH!"=="" (
        set ANDROID_HOME=!SDK_PATH!
        echo    已临时设置 ANDROID_HOME=!SDK_PATH!
    )
) else (
    echo ✅ ANDROID_HOME: %ANDROID_HOME%
)
echo.

:: 安装依赖
echo [4/4] 安装项目依赖...
call pnpm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ 依赖安装失败
    pause
    exit /b 1
)
echo ✅ 依赖安装完成
echo.

echo ========================================
echo  设置完成！
echo ========================================
echo.
echo 下一步:
echo   1. 创建签名密钥: pnpm run create-keystore
echo   2. 构建 APK:     pnpm run build:android
echo   3. 开发模式:     pnpm run dev
echo.
pause

