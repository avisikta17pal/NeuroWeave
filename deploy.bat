@echo off
setlocal enabledelayedexpansion

echo 🚀 NeuroWeave Deployment Script
echo ================================
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Docker is not installed. Please install Docker Desktop first.
    pause
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Docker Compose is not installed. Please install Docker Compose first.
    pause
    exit /b 1
)

REM Parse command line arguments
set ENVIRONMENT=development
set BUILD_FRESH=false

:parse_args
if "%~1"=="" goto start_deployment
if "%~1"=="-e" (
    set ENVIRONMENT=%~2
    shift
    shift
    goto parse_args
)
if "%~1"=="--environment" (
    set ENVIRONMENT=%~2
    shift
    shift
    goto parse_args
)
if "%~1"=="-f" (
    set BUILD_FRESH=true
    shift
    goto parse_args
)
if "%~1"=="--fresh" (
    set BUILD_FRESH=true
    shift
    goto parse_args
)
if "%~1"=="-h" goto show_help
if "%~1"=="--help" goto show_help

echo [ERROR] Unknown option: %~1
goto show_help

:show_help
echo Usage: %0 [OPTIONS]
echo Options:
echo   -e, --environment    Set environment (development^|production) [default: development]
echo   -f, --fresh         Force fresh build (remove existing containers and volumes)
echo   -h, --help          Show this help message
pause
exit /b 0

:start_deployment
echo [INFO] Starting NeuroWeave deployment in %ENVIRONMENT% mode...

REM Change to deploy directory
cd /d "%~dp0deploy"

REM Select appropriate docker-compose file
if "%ENVIRONMENT%"=="production" (
    set COMPOSE_FILE=docker-compose.prod.yml
) else (
    set COMPOSE_FILE=docker-compose.yml
)

echo [INFO] Using compose file: %COMPOSE_FILE%

REM Fresh build if requested
if "%BUILD_FRESH%"=="true" (
    echo [WARNING] Performing fresh build - removing existing containers and volumes...
    docker-compose -f %COMPOSE_FILE% down -v --remove-orphans
    docker system prune -f
)

REM Create necessary directories
echo [INFO] Creating necessary directories...
if not exist "..\data\uploads" mkdir "..\data\uploads"
if not exist "..\data\exports" mkdir "..\data\exports"
if not exist "ssl" mkdir "ssl"

REM Build and start services
echo [INFO] Building and starting NeuroWeave services...
docker-compose -f %COMPOSE_FILE% up --build -d
if errorlevel 1 (
    echo [ERROR] Failed to start NeuroWeave services
    pause
    exit /b 1
)

echo [SUCCESS] NeuroWeave services started successfully!

REM Wait for services to be ready
echo [INFO] Waiting for services to be ready...
timeout /t 10 /nobreak >nul

REM Health check
echo [INFO] Performing health checks...

REM Check backend health
curl -f http://localhost:3001/health >nul 2>&1
if errorlevel 1 (
    echo [WARNING] Backend service health check failed
) else (
    echo [SUCCESS] Backend service is healthy
)

REM Check frontend
curl -f http://localhost:3000 >nul 2>&1
if errorlevel 1 (
    echo [WARNING] Frontend service health check failed
) else (
    echo [SUCCESS] Frontend service is healthy
)

REM Show running services
echo [INFO] Running services:
docker-compose -f %COMPOSE_FILE% ps

echo.
echo [SUCCESS] 🎉 NeuroWeave deployment completed!
echo.
echo 📊 Access URLs:
echo    Frontend: http://localhost:3000
echo    Backend API: http://localhost:3001
echo    Health Check: http://localhost:3001/health
echo.
echo 🔧 Management Commands:
echo    View logs: docker-compose -f %COMPOSE_FILE% logs -f
echo    Stop services: docker-compose -f %COMPOSE_FILE% down
echo    Restart: docker-compose -f %COMPOSE_FILE% restart
echo.
echo 🚀 Ready for demo! Visit http://localhost:3000 to start generating startups!
echo.
pause