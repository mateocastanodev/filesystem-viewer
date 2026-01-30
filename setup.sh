#!/bin/bash

# Filesystem Viewer - Setup Script
# Este script instala todas las dependencias necesarias

echo "🚀 Iniciando setup de Filesystem Viewer..."
echo ""

# Colores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor instala Node.js v18 o superior."
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js v18 o superior es requerido. Versión actual: $(node -v)"
    exit 1
fi

echo -e "${GREEN}✓${NC} Node.js $(node -v) detectado"
echo ""

# Instalar dependencias del backend
echo -e "${BLUE}📦 Instalando dependencias del backend...${NC}"
cd backend
if npm install; then
    echo -e "${GREEN}✓${NC} Dependencias del backend instaladas"
else
    echo "❌ Error instalando dependencias del backend"
    exit 1
fi
cd ..
echo ""

# Instalar dependencias del frontend
echo -e "${BLUE}📦 Instalando dependencias del frontend...${NC}"
cd frontend
if npm install; then
    echo -e "${GREEN}✓${NC} Dependencias del frontend instaladas"
else
    echo "❌ Error instalando dependencias del frontend"
    exit 1
fi
cd ..
echo ""

echo -e "${GREEN}✅ Setup completado exitosamente!${NC}"
echo ""
echo "Para iniciar la aplicación:"
echo ""
echo "  1. En una terminal, ejecuta:"
echo -e "     ${BLUE}cd backend && npm run start:dev${NC}"
echo ""
echo "  2. En otra terminal, ejecuta:"
echo -e "     ${BLUE}cd frontend && npm run dev${NC}"
echo ""
echo "  3. Abre tu navegador en:"
echo -e "     ${BLUE}http://localhost:5173${NC}"
echo ""
echo "📖 Para más información, consulta el README.md"
