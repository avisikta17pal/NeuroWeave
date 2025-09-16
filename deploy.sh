#!/bin/bash

# NeuroWeave Deployment Script
echo "🚀 NeuroWeave Deployment Script"
echo "================================"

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

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    print_error "Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Parse command line arguments
ENVIRONMENT="development"
BUILD_FRESH=false

while [[ $# -gt 0 ]]; do
    case $1 in
        -e|--environment)
            ENVIRONMENT="$2"
            shift 2
            ;;
        -f|--fresh)
            BUILD_FRESH=true
            shift
            ;;
        -h|--help)
            echo "Usage: $0 [OPTIONS]"
            echo "Options:"
            echo "  -e, --environment    Set environment (development|production) [default: development]"
            echo "  -f, --fresh         Force fresh build (remove existing containers and volumes)"
            echo "  -h, --help          Show this help message"
            exit 0
            ;;
        *)
            print_error "Unknown option: $1"
            exit 1
            ;;
    esac
done

print_status "Starting NeuroWeave deployment in $ENVIRONMENT mode..."

# Change to deploy directory
cd "$(dirname "$0")/deploy" || exit 1

# Select appropriate docker-compose file
if [ "$ENVIRONMENT" = "production" ]; then
    COMPOSE_FILE="docker-compose.prod.yml"
else
    COMPOSE_FILE="docker-compose.yml"
fi

print_status "Using compose file: $COMPOSE_FILE"

# Fresh build if requested
if [ "$BUILD_FRESH" = true ]; then
    print_warning "Performing fresh build - removing existing containers and volumes..."
    docker-compose -f "$COMPOSE_FILE" down -v --remove-orphans
    docker system prune -f
fi

# Create necessary directories
print_status "Creating necessary directories..."
mkdir -p ../data/uploads
mkdir -p ../data/exports
mkdir -p ./ssl

# Generate SSL certificates for production (self-signed for demo)
if [ "$ENVIRONMENT" = "production" ] && [ ! -f "./ssl/cert.pem" ]; then
    print_status "Generating self-signed SSL certificates for demo..."
    openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
        -keyout ./ssl/key.pem \
        -out ./ssl/cert.pem \
        -subj "/C=US/ST=CA/L=San Francisco/O=NeuroWeave/CN=neuroweave.app"
fi

# Build and start services
print_status "Building and starting NeuroWeave services..."
if docker-compose -f "$COMPOSE_FILE" up --build -d; then
    print_success "NeuroWeave services started successfully!"
else
    print_error "Failed to start NeuroWeave services"
    exit 1
fi

# Wait for services to be ready
print_status "Waiting for services to be ready..."
sleep 10

# Health check
print_status "Performing health checks..."

# Check backend health
if curl -f http://localhost:3001/health > /dev/null 2>&1; then
    print_success "Backend service is healthy"
else
    print_warning "Backend service health check failed"
fi

# Check frontend
if curl -f http://localhost:3000 > /dev/null 2>&1; then
    print_success "Frontend service is healthy"
else
    print_warning "Frontend service health check failed"
fi

# Show running services
print_status "Running services:"
docker-compose -f "$COMPOSE_FILE" ps

echo ""
print_success "🎉 NeuroWeave deployment completed!"
echo ""
echo "📊 Access URLs:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:3001"
echo "   Health Check: http://localhost:3001/health"
echo ""
echo "🔧 Management Commands:"
echo "   View logs: docker-compose -f $COMPOSE_FILE logs -f"
echo "   Stop services: docker-compose -f $COMPOSE_FILE down"
echo "   Restart: docker-compose -f $COMPOSE_FILE restart"
echo ""
echo "🚀 Ready for demo! Visit http://localhost:3000 to start generating startups!"