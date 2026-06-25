@echo off
REM JACM Excel Processor - Setup Script for Windows

echo.
echo ======================================
echo JACM Excel Processor - Setup Script
echo ======================================
echo.

REM Check Node.js
node -v >nul 2>&1
if errorlevel 1 (
    echo Error: Node.js is not installed
    pause
    exit /b 1
)

echo Node.js is installed

REM Backend setup
echo.
echo Setting up Backend...
cd backend

if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo Created .env - please update it with your settings
)

echo Installing backend dependencies...
call npm install

if errorlevel 1 (
    echo Error: Backend installation failed
    pause
    exit /b 1
)

echo Backend dependencies installed successfully

cd ..

REM Frontend setup
echo.
echo Setting up Frontend...
cd frontend

echo Installing frontend dependencies...
call npm install

if errorlevel 1 (
    echo Error: Frontend installation failed
    pause
    exit /b 1
)

echo Frontend dependencies installed successfully

cd ..

echo.
echo ======================================
echo Setup complete!
echo ======================================
echo.
echo Next steps:
echo 1. Update backend\.env with your database settings
echo 2. Ensure PostgreSQL is running
echo 3. Run the backend: cd backend ^& npm run dev
echo 4. Run the frontend: cd frontend ^& npm run dev
echo.
echo Backend will run on: http://localhost:3001
echo Frontend will run on: http://localhost:5173
echo.
pause
