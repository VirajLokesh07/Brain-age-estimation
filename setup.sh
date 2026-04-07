#!/bin/bash

# NEUROSCAN Setup Script for Linux/macOS
# Usage: chmod +x setup.sh && ./setup.sh

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

echo
echo "========================================"
echo "   NEUROSCAN Setup System v4.2"
echo "========================================"
echo

# Check Python installation
print_status "Checking Python installation..."
if ! command -v python3 &> /dev/null; then
    if ! command -v python &> /dev/null; then
        print_error "Python is not installed"
        echo "Please install Python 3.7+ from https://python.org"
        echo "On macOS: brew install python3"
        echo "On Ubuntu/Debian: sudo apt-get install python3 python3-pip python3-venv"
        exit 1
    else
        PYTHON_CMD="python"
    fi
else
    PYTHON_CMD="python3"
fi

# Get Python version
PYTHON_VERSION=$($PYTHON_CMD --version 2>&1)
print_success "Python found: $PYTHON_VERSION"

# Check Python version compatibility
print_status "Checking Python version compatibility..."
$PYTHON_CMD -c "import sys; exit(0 if sys.version_info >= (3, 7) else 1)" || {
    print_error "Python 3.7+ is required"
    echo "Current version: $PYTHON_VERSION"
    echo "Please upgrade Python to version 3.7 or higher"
    exit 1
}
print_success "Python version is compatible"

# Check if pip is available
print_status "Checking pip availability..."
if ! $PYTHON_CMD -m pip --version &> /dev/null; then
    print_error "pip is not available"
    echo "Please ensure pip is installed for Python $PYTHON_VERSION"
    exit 1
fi
print_success "pip is available"

# Create virtual environment
print_status "Creating virtual environment..."
if [ -d "venv" ]; then
    print_warning "Virtual environment already exists, removing old one..."
    rm -rf venv
fi

$PYTHON_CMD -m venv venv || {
    print_error "Failed to create virtual environment"
    exit 1
}
print_success "Virtual environment created"

# Activate virtual environment and install requirements
print_status "Installing requirements..."
source venv/bin/activate

# Upgrade pip
pip install --upgrade pip > /dev/null 2>&1

# Install requirements if file exists
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt || {
        print_error "Failed to install requirements"
        exit 1
    }
    print_success "Requirements installed"
else
    print_error "requirements.txt not found"
    exit 1
fi

# Test the application
print_status "Testing NEUROSCAN application..."
$PYTHON_CMD -c "import flask; print('Flask imported successfully')" > /dev/null 2>&1 || {
    print_error "Application test failed"
    exit 1
}
print_success "Application test passed"

echo
echo "========================================"
echo "   SETUP COMPLETED SUCCESSFULLY!"
echo "========================================"
echo
echo "NEUROSCAN is ready to use!"
echo
echo "To start the application:"
echo "  1. Run: source venv/bin/activate"
echo "  2. Run: python app.py"
echo "  3. Open: http://localhost:5000"
echo
echo "Or use the quick start script:"
echo "  ./run_neuroscan.sh"
echo
echo "Press Enter to start NEUROSCAN now..."
read -r

source venv/bin/activate
python app.py
