@echo off
echo 🚀 Starting NeuroWeave - The Autonomous Data-to-Startup Engine
echo.

echo 📦 Installing dependencies...
cd server
call npm install
cd ../client  
call npm install
cd ..

echo.
echo 🔄 Starting services...
echo Backend will run on http://localhost:3001
echo Frontend will run on http://localhost:3000
echo.

start "NeuroWeave Backend" cmd /k "cd server && npm start"
timeout /t 3 /nobreak > nul
start "NeuroWeave Frontend" cmd /k "cd client && npm run dev"

echo ✅ NeuroWeave is starting up!
echo 🌐 Visit http://localhost:3000 when ready
echo.
pause