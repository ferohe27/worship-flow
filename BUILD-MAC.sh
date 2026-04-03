#!/bin/bash
echo "🎹 WorshipFlow — Build para Mac"
echo "================================"

# Verificar Node.js
if ! command -v node &>/dev/null; then
  echo "❌ Node.js no instalado. Descárgalo en: https://nodejs.org"
  exit 1
fi
echo "✅ Node.js $(node -v)"

# Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

# Construir Vite
echo "🔧 Compilando app..."
npm run build:electron

# Construir DMG para Mac
echo "📦 Creando instalador .dmg..."
npx electron-builder --mac

echo ""
echo "✅ Listo! Busca el archivo .dmg en la carpeta: release/"
echo "   Haz doble clic en el .dmg para instalar WorshipFlow"
