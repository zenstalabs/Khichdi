#!/bin/bash

# Khichdi App Startup Script
# This script helps you get started with the Khichdi app

echo "🍲 Welcome to Khichdi - AI-Powered Cooking Assistant"
echo "=================================================="
echo ""

# Check if node is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    echo "This may take a few minutes..."
    echo ""
    npm install
    
    if [ $? -ne 0 ]; then
        echo ""
        echo "❌ Installation failed!"
        echo "Please check your internet connection and try again."
        exit 1
    fi
    
    echo ""
    echo "✅ Dependencies installed successfully!"
    echo ""
else
    echo "✅ Dependencies already installed"
    echo ""
fi

echo "🚀 Starting Expo development server..."
echo ""
echo "📱 Next steps:"
echo "  1. Install 'Expo Go' on your mobile device"
echo "  2. Scan the QR code that appears"
echo "  3. Start developing!"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm start

