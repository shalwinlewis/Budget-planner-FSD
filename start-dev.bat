@echo off
REM Budget Planner - Development Startup Script for Windows

echo.
echo ========================================
echo   Budget Planner - Development Setup
echo ========================================
echo.

echo [1/3] Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="1" (
    echo [ERROR] MongoDB is not running!
    echo Please start MongoDB first: mongod
    pause
    exit /b 1
)
echo [OK] MongoDB is running
echo.

echo [2/3] Starting Backend Server...
cd backend
start "Budget Planner - Backend" cmd /k "npm run dev"
timeout /t 3 /nobreak >nul
echo [OK] Backend started on http://localhost:5000
echo.

echo [3/3] Starting Frontend Server...
cd ..\frontend
start "Budget Planner - Frontend" cmd /k "npm run dev"
echo [OK] Frontend started on http://localhost:5173
echo.

echo ========================================
echo   Budget Planner is ready!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Press any key to exit this window...
echo (Backend and Frontend will continue running in separate windows)
pause >nul
