#!/bin/bash

# LinkedIn Curator AI - Automated Setup Script
# This script helps you set up the backend and extension quickly

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Print colored output
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_header() {
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  $1${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
}

# Check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Main setup function
main() {
    clear
    echo -e "${BLUE}"
    echo "╔═══════════════════════════════════════════════════════════╗"
    echo "║                                                           ║"
    echo "║         LinkedIn Curator AI - Setup Wizard               ║"
    echo "║         Powered by Google Gemini AI                      ║"
    echo "║                                                           ║"
    echo "╚═══════════════════════════════════════════════════════════╝"
    echo -e "${NC}"
    echo ""

    # Step 1: Check prerequisites
    print_header "Step 1: Checking Prerequisites"

    if command_exists python3; then
        PYTHON_VERSION=$(python3 --version)
        print_success "Python 3 installed: $PYTHON_VERSION"
    else
        print_error "Python 3 is not installed"
        print_info "Please install Python 3.8 or higher from https://python.org"
        exit 1
    fi

    if command_exists pip3; then
        print_success "pip3 is installed"
    else
        print_error "pip3 is not installed"
        print_info "Please install pip3"
        exit 1
    fi

    if command_exists git; then
        print_success "Git is installed"
    else
        print_warning "Git is not installed (optional for updates)"
    fi

    # Step 2: Install backend dependencies
    print_header "Step 2: Installing Backend Dependencies"

    if [ -f "requirements.txt" ]; then
        print_info "Installing Python packages from requirements.txt..."
        pip3 install -r requirements.txt --quiet
        print_success "Backend dependencies installed successfully"
    else
        print_error "requirements.txt not found"
        exit 1
    fi

    # Step 3: Configure environment
    print_header "Step 3: Configuring Environment"

    if [ ! -f ".env" ]; then
        print_info "Creating .env file..."
        echo "# LinkedIn Curator AI - Environment Configuration" > .env
        echo "" >> .env
        echo "# Google Gemini API Key" >> .env
        echo "# Get your key from: https://makersuite.google.com/app/apikey" >> .env
        echo "GOOGLE_API_KEY=your_api_key_here" >> .env
        echo "" >> .env
        echo "# Backend Configuration" >> .env
        echo "PORT=8080" >> .env
        echo "FLASK_ENV=production" >> .env

        print_success ".env file created"
        print_warning "Please edit .env and add your GOOGLE_API_KEY"
    else
        print_info ".env file already exists"
    fi

    # Step 4: Set up Google credentials
    print_header "Step 4: Google Service Account Setup"

    mkdir -p backend/keys

    if [ ! -f "backend/keys/credentials.json" ]; then
        print_warning "Google Service Account credentials not found"
        print_info "Please follow these steps:"
        echo ""
        echo "  1. Go to: https://console.cloud.google.com"
        echo "  2. Create a new project or select existing"
        echo "  3. Enable Google Sheets API and Google Drive API"
        echo "  4. Create a Service Account"
        echo "  5. Download the JSON credentials"
        echo "  6. Save it as: backend/keys/credentials.json"
        echo ""
        read -p "Press Enter when you've placed credentials.json in backend/keys/ (or skip for now)..."
    else
        print_success "Google credentials found"
    fi

    # Step 5: Test backend
    print_header "Step 5: Testing Backend Setup"

    print_info "Starting backend server for testing..."

    # Start backend in background
    cd backend
    python3 main.py &
    BACKEND_PID=$!
    cd ..

    # Wait for server to start
    sleep 3

    # Test health endpoint
    if command_exists curl; then
        RESPONSE=$(curl -s http://localhost:8080/ || echo "failed")
        if [[ $RESPONSE == *"running"* ]]; then
            print_success "Backend is running correctly!"
        else
            print_warning "Backend may not be responding properly"
        fi
    fi

    # Stop test server
    kill $BACKEND_PID 2>/dev/null || true

    # Step 6: Extension setup
    print_header "Step 6: Chrome Extension Setup"

    if [ -d "frontend" ]; then
        print_success "Extension files found in frontend/"
        print_info "To install the extension:"
        echo ""
        echo "  1. Open Chrome/Edge browser"
        echo "  2. Go to: chrome://extensions/"
        echo "  3. Enable 'Developer Mode' (top right toggle)"
        echo "  4. Click 'Load unpacked'"
        echo "  5. Select the 'frontend' folder from this directory"
        echo ""
        print_success "Extension will be ready to use!"
    else
        print_error "Frontend directory not found"
    fi

    # Final summary
    print_header "Setup Complete!"

    echo -e "${GREEN}✓ Backend dependencies installed${NC}"
    echo -e "${GREEN}✓ Configuration files created${NC}"
    echo -e "${GREEN}✓ Extension ready for installation${NC}"
    echo ""

    print_info "Next Steps:"
    echo ""
    echo "  1. Edit .env and add your GOOGLE_API_KEY"
    echo "  2. Place Google Service Account credentials in backend/keys/credentials.json"
    echo "  3. Run backend: python3 backend/main.py"
    echo "  4. Load extension in Chrome (see instructions above)"
    echo "  5. Visit LinkedIn and start curating!"
    echo ""

    print_warning "Optional: Deploy to Google Cloud Run"
    echo "  - See DEPLOYMENT.md for cloud deployment instructions"
    echo ""

    print_success "Happy curating! 🎉"
}

# Run main function
main
