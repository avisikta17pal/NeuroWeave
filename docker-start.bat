@echo off
echo 🚀 Starting NeuroWeave with Docker
echo.

echo 🐳 Building and starting containers...
docker-compose -f deploy/docker-compose.yml up --build

echo.
echo ✅ NeuroWeave is running!
echo 🌐 Visit http://localhost:3000
echo 📊 API available at http://localhost:3001
echo.
pause