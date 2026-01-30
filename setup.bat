@echo off
REM Filesystem Viewer - Setup Script para Windows
REM Este script instala todas las dependencias necesarias

echo.
echo 🚀 Iniciando setup de Filesystem Viewer...
echo.

REM Verificar Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js no está instalado. Por favor instala Node.js v18 o superior.
    pause
    exit /b 1
)

echo ✓ Node.js detectado
node -v
echo.

REM Instalar dependencias del backend
echo 📦 Instalando dependencias del backend...
cd backend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Error instalando dependencias del backend
    pause
    exit /b 1
)
echo ✓ Dependencias del backend instaladas
cd ..
echo.

REM Instalar dependencias del frontend
echo 📦 Instalando dependencias del frontend...
cd frontend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Error instalando dependencias del frontend
    pause
    exit /b 1
)
echo ✓ Dependencias del frontend instaladas
cd ..
echo.

echo ✅ Setup completado exitosamente!
echo.
echo Para iniciar la aplicación:
echo.
echo   1. En una terminal, ejecuta:
echo      cd backend ^&^& npm run start:dev
echo.
echo   2. En otra terminal, ejecuta:
echo      cd frontend ^&^& npm run dev
echo.
echo   3. Abre tu navegador en:
echo      http://localhost:5173
echo.
echo 📖 Para más información, consulta el README.md
echo.
pause
