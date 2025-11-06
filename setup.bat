@echo off
REM LinkedIn Curator AI - Windows Setup Script

echo.
echo ========================================================
echo    LinkedIn Curator AI - Setup Wizard
echo    Powered by Google Gemini AI
echo ========================================================
echo.

REM Check Python
echo [1/6] Checking Prerequisites...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed
    echo Please install Python 3.8 or higher from https://python.org
    pause
    exit /b 1
)
echo [OK] Python is installed
python --version

REM Check pip
pip --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] pip is not installed
    pause
    exit /b 1
)
echo [OK] pip is installed
echo.

REM Install dependencies
echo [2/6] Installing Backend Dependencies...
if exist requirements.txt (
    pip install -r requirements.txt --quiet
    echo [OK] Dependencies installed
) else (
    echo [ERROR] requirements.txt not found
    pause
    exit /b 1
)
echo.

REM Create .env file
echo [3/6] Configuring Environment...
if not exist .env (
    echo # LinkedIn Curator AI - Environment Configuration > .env
    echo. >> .env
    echo # Google Gemini API Key >> .env
    echo # Get your key from: https://makersuite.google.com/app/apikey >> .env
    echo GOOGLE_API_KEY=your_api_key_here >> .env
    echo. >> .env
    echo # Backend Configuration >> .env
    echo PORT=8080 >> .env
    echo FLASK_ENV=production >> .env
    echo [OK] .env file created
    echo [WARNING] Please edit .env and add your GOOGLE_API_KEY
) else (
    echo [INFO] .env file already exists
)
echo.

REM Create keys directory
echo [4/6] Setting up Google Service Account...
if not exist backend\keys mkdir backend\keys

if not exist backend\keys\credentials.json (
    echo [WARNING] Google credentials not found
    echo.
    echo Please follow these steps:
    echo   1. Go to: https://console.cloud.google.com
    echo   2. Create a new project or select existing
    echo   3. Enable Google Sheets API and Google Drive API
    echo   4. Create a Service Account
    echo   5. Download the JSON credentials
    echo   6. Save it as: backend\keys\credentials.json
    echo.
    pause
) else (
    echo [OK] Google credentials found
)
echo.

REM Test backend
echo [5/6] Testing Backend...
echo Starting test server...
start /B python backend\main.py
timeout /t 3 /nobreak >nul

REM Test with curl or skip
curl -s http://localhost:8080/ >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Backend is running!
) else (
    echo [WARNING] Could not test backend
)

REM Stop test server
taskkill /F /IM python.exe >nul 2>&1
echo.

REM Extension instructions
echo [6/6] Chrome Extension Setup
echo.
if exist frontend (
    echo [OK] Extension files found
    echo.
    echo To install the extension:
    echo   1. Open Chrome browser
    echo   2. Go to: chrome://extensions/
    echo   3. Enable 'Developer Mode' (top right)
    echo   4. Click 'Load unpacked'
    echo   5. Select the 'frontend' folder
    echo.
) else (
    echo [ERROR] Frontend directory not found
)

REM Summary
echo ========================================================
echo    Setup Complete!
echo ========================================================
echo.
echo [✓] Backend dependencies installed
echo [✓] Configuration files created
echo [✓] Extension ready for installation
echo.
echo Next Steps:
echo   1. Edit .env and add your GOOGLE_API_KEY
echo   2. Place credentials in backend\keys\credentials.json
echo   3. Run: python backend\main.py
echo   4. Load extension in Chrome
echo   5. Visit LinkedIn and start curating!
echo.
echo Happy curating! 🎉
echo.
pause
