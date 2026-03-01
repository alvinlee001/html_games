#!/bin/bash

# Squid Game Multiplayer - Quick Start Script

echo "🦑 SQUID GAME MULTIPLAYER - Starting..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Kill any existing process on port 3000
echo "🔧 Clearing port 3000..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || true

echo "🚀 Starting server..."
echo ""

# Start the server
node server.js

