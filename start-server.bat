@echo off
echo ========================================
echo    MicroCourses LMS - Startup Script
echo ========================================
echo.

echo [1/4] Checking if MongoDB is running...
mongosh --eval "db.runCommand('ping')" >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ MongoDB is not running. Please start MongoDB first.
    echo    Run: mongod
    echo    Or start MongoDB Compass
    pause
    exit /b 1
)
echo ✅ MongoDB is running

echo.
echo [2/4] Setting up database and test users...
cd server
node setup-database.js
if %errorlevel% neq 0 (
    echo ❌ Database setup failed
    pause
    exit /b 1
)

echo.
echo [3/4] Installing server dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ npm install failed
    pause
    exit /b 1
)

echo.
echo [4/4] Starting server...
echo ✅ Server starting on http://localhost:5000
echo.
echo 📋 Test Credentials:
echo    Admin: admin@microcourses.com / admin123
echo    Student: akasharya@example.com / student123
echo    Student: student@microcourses.com / test123
echo.
echo 🌐 Open your browser to: http://localhost:5000
echo    Or open: client/index.html
echo.
echo Press Ctrl+C to stop the server
echo ========================================

node server.js
