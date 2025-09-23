@echo off
echo ================================================
echo    SHL Marketing Dashboard - Quick Setup
echo ================================================
echo.

echo [1/4] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found! Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
) else (
    echo ✅ Node.js found
)

echo [2/4] Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
) else (
    echo ✅ Dependencies installed successfully
)

echo [3/4] Building the project...
npm run build
if %errorlevel% neq 0 (
    echo ❌ Build failed
    pause
    exit /b 1
) else (
    echo ✅ Project built successfully
)

echo [4/4] Starting development server...
echo.
echo ================================================
echo    🚀 Setup Complete! 
echo ================================================
echo.
echo ✅ Dashboard URL: http://localhost:3000
echo ✅ Demo Email: demo@marketing.com
echo ✅ Demo Password: demo123
echo.
echo Press Ctrl+C to stop the server
echo.

npm run dev
