@echo off
title NEUROSCAN Setup System
color 0A
echo.
echo ========================================
echo    NEUROSCAN Setup System v4.2
echo ========================================
echo.

REM Check Python installation
echo [1/6] Checking Python installation...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Python not found, attempting to install...
    echo.
    echo [2/6] Downloading Python installer...
    
    REM Create temp directory for download
    if not exist temp mkdir temp
    
    REM Download Python using PowerShell (more reliable)
    powershell -Command "& {Invoke-WebRequest -Uri 'https://www.python.org/ftp/python/3.11.9/python-3.11.9-amd64.exe' -OutFile 'temp\python-installer.exe'}"
    
    if not exist temp\python-installer.exe (
        echo ERROR: Failed to download Python installer
        echo Please check your internet connection and try again
        echo Alternative: Download Python manually from https://python.org
        pause
        exit /b 1
    )
    
    echo [3/6] Installing Python (this may take a few minutes)...
    echo Please wait while Python is being installed...
    echo.
    
    REM Install Python silently with all required options
    temp\python-installer.exe /quiet InstallAllUsers=1 PrependPath=1 Include_test=0
    
    REM Wait for installation to complete
    timeout /t 30 /nobreak >nul
    
    REM Refresh PATH to recognize newly installed Python
    set "PATH=%PATH%;%LocalAppData%\Programs\Python\Python311\Scripts;%LocalAppData%\Programs\Python\Python311"
    
    echo [4/6] Verifying Python installation...
    python --version >nul 2>&1
    if %errorlevel% neq 0 (
        echo ERROR: Python installation failed
        echo Please try manual installation from https://python.org
        echo Make sure to check "Add Python to PATH" during installation
        pause
        exit /b 1
    )
    
    echo Python successfully installed ✓
    
    REM Cleanup
    rmdir /s /q temp
) else (
    echo Python already installed, skipping installation ✓
)

for /f "tokens=2" %%i in ('python --version 2^>^&1') do set PYTHON_VERSION=%%i
echo Python %PYTHON_VERSION% found ✓

REM Check if Python version is adequate
echo [5/6] Checking Python version compatibility...
python -c "import sys; exit(0 if sys.version_info >= (3, 7) else 1)" >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Python 3.7+ is required
    echo Current version: %PYTHON_VERSION%
    echo Please upgrade Python to version 3.7 or higher
    pause
    exit /b 1
)
echo Python version is compatible ✓

REM Create virtual environment
echo [6/6] Creating virtual environment...
if exist venv (
    echo Virtual environment already exists, removing old one...
    rmdir /s /q venv
)

python -m venv venv
if %errorlevel% neq 0 (
    echo ERROR: Failed to create virtual environment
    pause
    exit /b 1
)
echo Virtual environment created ✓

REM Activate virtual environment and install requirements
echo [4/5] Installing requirements...
call venv\Scripts\activate.bat
pip install --upgrade pip >nul 2>&1

if exist requirements.txt (
    pip install -r requirements.txt
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install requirements
        pause
        exit /b 1
    )
    echo Requirements installed ✓
) else (
    echo ERROR: requirements.txt not found
    pause
    exit /b 1
)

REM Test the application
echo Testing NEUROSCAN application...
python -c "import flask; print('Flask imported successfully')" >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Application test failed
    pause
    exit /b 1
)
echo Application test passed ✓

echo.
echo ========================================
echo    SETUP COMPLETED SUCCESSFULLY!
echo ========================================
echo.
echo NEUROSCAN is ready to use!
echo.
echo To start the application:
echo   1. Double-click RUN_NEUROSCAN.bat
echo   2. Or run: venv\Scripts\activate && python app.py
echo.
echo The application will be available at: http://localhost:5000
echo.
echo Press any key to start NEUROSCAN now...
pause >nul

call venv\Scripts\activate.bat
python app.py
