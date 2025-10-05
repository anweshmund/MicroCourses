@echo off
echo ========================================
echo    MicroCourses LMS - Simple Setup
echo ========================================
echo.

echo [1/3] Setting up database and test users...
cd server
node simple-setup.js
if %errorlevel% neq 0 (
    echo ❌ Database setup failed
    pause
    exit /b 1
)

echo.
echo [2/3] Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ npm install failed
    pause
    exit /b 1
)

echo.
echo [3/3] Starting simple server...
echo ✅ Server starting on http://localhost:5000
echo.
echo 📋 Test Credentials:
echo    Admin: admin@microcourses.com / admin123
echo    Student: akasharya@example.com / student123
echo.
echo 🌐 Open your browser to: client/index.html
echo.
echo Press Ctrl+C to stop the server
echo ========================================

node test-server.js
