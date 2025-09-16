@echo off
echo 🚀 Starting NeuroWeave Services
echo ================================

echo 🔧 Killing any existing processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo 📦 Starting Backend Server...
start "NeuroWeave Backend" cmd /k "cd server && npm start"

echo ⏳ Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo 🎨 Starting Frontend...
start "NeuroWeave Frontend" cmd /k "cd client && npm run dev"

echo ✅ Services starting up!
echo 🌐 Frontend will be available at: http://localhost:3000
echo 🔗 Backend will be available at: http://localhost:3001
echo.
echo Press any key to continue...
pause >nul