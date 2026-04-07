#!/bin/bash

# NEUROSCAN Quick Start Script for Linux/macOS
# Usage: chmod +x run_neuroscan.sh && ./run_neuroscan.sh

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo
echo "========================================"
echo "   NEUROSCAN v4.2 - Brain Age System"
echo "========================================"
echo

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    print_error() { echo -e "${RED}[ERROR]${NC} $1"; }
    print_error "Virtual environment not found!"
    echo "Please run ./setup.sh first to install NEUROSCAN."
    echo
    exit 1
fi

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

# Activate virtual environment
print_status "Activating virtual environment..."
source venv/bin/activate || {
    echo -e "${RED}[ERROR]${NC} Failed to activate virtual environment"
    exit 1
}
print_success "Virtual environment activated"

# Start the application
print_status "Starting NEUROSCAN application..."
echo
echo "========================================"
echo "   NEUROSCAN is starting..."
echo "   Open: http://localhost:5000"
echo "   Press CTRL+C to stop the server"
echo "========================================"
echo

python app.py

echo
echo "NEUROSCAN stopped."
echo "Press Enter to exit..."
read -r
