@echo off
echo.
echo 🚀 EcoMorce E-Commerce Platform - Quick Start
echo =============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js v14 or higher.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✅ Node.js is installed: %NODE_VERSION%
echo ✅ npm is installed: %NPM_VERSION%
echo.

REM Setup Backend
echo 📦 Setting up Backend...
cd backend
call npm install
echo ✅ Backend dependencies installed
echo.

REM Setup Frontend
echo 📦 Setting up Frontend...
cd ..\frontend
call npm install
echo ✅ Frontend dependencies installed
echo.

echo =============================================
echo ✨ Setup Complete!
echo =============================================
echo.
echo To start the project:
echo.
echo 1️⃣  Start Backend (in backend directory):
echo    npm run dev
echo.
echo 2️⃣  Start Frontend (in frontend directory):
echo    npm start
echo.
echo Backend will run on: http://localhost:5000
echo Frontend will run on: http://localhost:3000
echo.
echo 📖 For more details, see SETUP.md
echo.
pause
