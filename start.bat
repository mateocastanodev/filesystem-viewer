@echo off
REM Filesystem Viewer - Start Script para Windows
REM Este script inicia tanto el backend como el frontend en ventanas separadas

echo.
echo 🚀 Iniciando Filesystem Viewer...
echo.

REM Verificar si las dependencias están instaladas
if not exist "backend\node_modules\" (
    echo ❌ Dependencias del backend no instaladas. Ejecuta setup.bat primero.
    pause
    exit /b 1
)

if not exist "frontend\node_modules\" (
    echo ❌ Dependencias del frontend no instaladas. Ejecuta setup.bat primero.
    pause
    exit /b 1
)

REM Iniciar backend en una nueva ventana
echo 📡 Iniciando backend en http://localhost:3000...
start "Filesystem Viewer - Backend" cmd /k "cd backend && npm run start:dev"

REM Esperar un momento
timeout /t 2 /nobreak >nul

REM Iniciar frontend en una nueva ventana
echo 🌐 Iniciando frontend en http://localhost:5173...
start "Filesystem Viewer - Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ✅ Aplicación iniciada!
echo.
echo    Backend:  http://localhost:3000
echo    Frontend: http://localhost:5173
echo.
echo Se han abierto dos ventanas de terminal.
echo Cierra cada ventana para detener los servidores.
echo.
pause
