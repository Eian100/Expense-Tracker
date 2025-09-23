#!/bin/bash

# Expense Tracker Quick Start Script
echo "🚀 Starting Expense Tracker..."

# Check if we're in the right directory
if [ ! -d "expense-backend" ] || [ ! -d "expense-frontend" ]; then
    echo "❌ Please run this script from the Expense-Tracker root directory"
    exit 1
fi

# Function to check if a port is in use
check_port() {
    lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null 2>&1
}

# Start backend
echo "📦 Starting backend server..."
cd expense-backend

if [ ! -d ".venv" ]; then
    echo "🔧 Creating virtual environment..."
    python -m venv .venv
fi

echo "📥 Activating virtual environment and installing dependencies..."
source .venv/bin/activate
pip install -q -r requirements.txt

# Check if backend is already running
if check_port 8000; then
    echo "⚠️  Backend already running on port 8000"
else
    echo "🎯 Starting FastAPI backend on port 8000..."
    uvicorn main:app --reload --port 8000 &
    BACKEND_PID=$!
    echo "Backend PID: $BACKEND_PID"
fi

cd ..

# Start frontend
echo "🌐 Starting frontend server..."
cd expense-frontend

if [ ! -d "node_modules" ]; then
    echo "📦 Installing npm dependencies..."
    npm install
fi

# Find available port for frontend
FRONTEND_PORT=5173
while check_port $FRONTEND_PORT; do
    ((FRONTEND_PORT++))
done

echo "🚀 Starting React frontend on port $FRONTEND_PORT..."
npm run dev -- --port $FRONTEND_PORT &
FRONTEND_PID=$!

cd ..

echo ""
echo "✅ Expense Tracker is starting up!"
echo "🔗 Frontend: http://localhost:$FRONTEND_PORT"
echo "🔗 Backend API: http://localhost:8000"
echo "📚 API docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for Ctrl+C
trap 'echo ""; echo "🛑 Shutting down servers..."; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit' INT

# Keep script running
wait