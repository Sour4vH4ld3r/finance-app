#!/bin/bash

# Finance Manager - Startup Script
# This script starts both the backend server and frontend dev server

echo "🚀 Starting Finance Manager Application..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Get the script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Kill any existing node processes on our ports
echo -e "${YELLOW}Cleaning up existing processes...${NC}"
lsof -ti:5001 | xargs kill -9 2>/dev/null
lsof -ti:5173 | xargs kill -9 2>/dev/null
sleep 1

# Start the backend server
echo -e "${BLUE}Starting backend server on port 5001...${NC}"
cd "$SCRIPT_DIR/server"
node server.cjs > /tmp/server.log 2>&1 &
SERVER_PID=$!
echo -e "${GREEN}✓ Server started (PID: $SERVER_PID)${NC}"

# Wait for server to be ready
echo "Waiting for server to initialize..."
sleep 3

# Check if server is running
if curl -s http://localhost:5001/health > /dev/null; then
    echo -e "${GREEN}✓ Server health check passed${NC}"
else
    echo -e "${RED}✗ Server health check failed${NC}"
    echo "Check logs: tail -f /tmp/server.log"
    exit 1
fi

# Start the frontend
echo -e "${BLUE}Starting frontend dev server on port 5173...${NC}"
cd "$SCRIPT_DIR"
npm run dev > /tmp/dev.log 2>&1 &
FRONTEND_PID=$!
echo -e "${GREEN}✓ Frontend started (PID: $FRONTEND_PID)${NC}"

# Wait a bit and show status
sleep 3

echo ""
echo "========================================="
echo -e "${GREEN}✓ Application Started Successfully!${NC}"
echo "========================================="
echo ""
echo "📍 Backend API:    http://localhost:5001"
echo "📍 Frontend:       http://localhost:5173"
echo "📚 API Docs:       http://localhost:5001/api-docs"
echo "💚 Health Check:   http://localhost:5001/health"
echo ""
echo "📋 Logs:"
echo "   Server:  tail -f /tmp/server.log"
echo "   Frontend: tail -f /tmp/dev.log"
echo ""
echo "🛑 To stop all services:"
echo "   killall node"
echo ""
echo "✨ Happy coding!"
