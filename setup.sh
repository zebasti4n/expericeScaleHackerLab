#!/bin/bash

echo "================================================"
echo "    SHL Marketing Dashboard - Quick Setup"
echo "================================================"
echo

echo "[1/4] Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found! Please install Node.js 18+ from https://nodejs.org/"
    exit 1
else
    echo "✅ Node.js found: $(node --version)"
fi

echo "[2/4] Installing dependencies..."
if ! npm install; then
    echo "❌ Failed to install dependencies"
    exit 1
else
    echo "✅ Dependencies installed successfully"
fi

echo "[3/4] Building the project..."
if ! npm run build; then
    echo "❌ Build failed"
    exit 1
else
    echo "✅ Project built successfully"
fi

echo "[4/4] Starting development server..."
echo
echo "================================================"
echo "    🚀 Setup Complete!"
echo "================================================"
echo
echo "✅ Dashboard URL: http://localhost:3000"
echo "✅ Demo Email: demo@marketing.com"
echo "✅ Demo Password: demo123"
echo
echo "Press Ctrl+C to stop the server"
echo

npm run dev
