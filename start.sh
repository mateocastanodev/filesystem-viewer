#!/bin/bash

# Filesystem Viewer - Start Script
# Este script inicia tanto el backend como el frontend en terminales separadas

echo "🚀 Iniciando Filesystem Viewer..."
echo ""

# Verificar si las dependencias están instaladas
if [ ! -d "backend/node_modules" ]; then
    echo "❌ Dependencias del backend no instaladas. Ejecuta ./setup.sh primero."
    exit 1
fi

if [ ! -d "frontend/node_modules" ]; then
    echo "❌ Dependencias del frontend no instaladas. Ejecuta ./setup.sh primero."
    exit 1
fi

# Función para manejar el cierre
cleanup() {
    echo ""
    echo "🛑 Deteniendo servidores..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

trap cleanup SIGINT SIGTERM

# Iniciar backend
echo "📡 Iniciando backend en http://localhost:3000..."
cd backend
npm run start:dev &
BACKEND_PID=$!
cd ..

# Esperar un momento para que el backend inicie
sleep 2

# Iniciar frontend
echo "🌐 Iniciando frontend en http://localhost:5173..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "✅ Aplicación iniciada!"
echo ""
echo "   Backend:  http://localhost:3000"
echo "   Frontend: http://localhost:5173"
echo ""
echo "Presiona Ctrl+C para detener ambos servidores"
echo ""

# Esperar indefinidamente
wait
