@echo off
title NEUROSCAN Brain Age Estimation System
color 0B
echo.
echo ========================================
echo    NEUROSCAN v4.2 - Brain Age System
echo ========================================
echo.

REM Check if virtual environment exists
if not exist venv (
    echo ERROR: Virtual environment not found!
    echo Please run SETUP.bat first to install NEUROSCAN.
    echo.
    pause
    exit /b 1
)

REM Activate virtual environment
echo [1/2] Activating virtual environment...
call venv\Scripts\activate.bat
if %errorlevel% neq 0 (
    echo ERROR: Failed to activate virtual environment
    pause
    exit /b 1
)
echo Virtual environment activated ✓

REM Start the application
echo [2/2] Starting NEUROSCAN application...
echo.
echo ========================================
echo    NEUROSCAN is starting...
echo    Open: http://localhost:5000
echo    Press CTRL+C to stop the server
echo ========================================
echo.

python app.py

echo.
echo NEUROSCAN stopped.
pause
