# NeuroWeave Setup Guide

🚀 **Complete setup guide for NeuroWeave - The Autonomous Startup Engine**

## 🎯 Quick Start (2 minutes)

### Option 1: Automated Setup (Recommended)
```bash
# Windows
start.bat

# Or for Docker
docker-start.bat
```

### Option 2: Manual Setup
```bash
# Install dependencies
npm run install:all

# Start services
npm start

# Visit http://localhost:3000
```

### Option 3: Docker (Production-like)
```bash
# Development
npm run docker:dev

# Production
npm run docker:prod
```

## 📋 Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** 9+ (comes with Node.js)
- **Docker** (optional, for containerized deployment)
- **Git** (for cloning)

## 🏗️ Project Structure

```
NeuroWeave/
├── 📁 client/              # Next.js frontend
│   ├── app/               # Next.js 14 app directory
│   ├── components/        # React components
│   └── package.json       # Frontend dependencies
├── 📁 server/              # Express.js backend
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── middleware/        # Custom middleware
│   └── package.json       # Backend dependencies
├── 📁 agents/              # AI agent implementations
│   ├── ProductAgent.js    # Market analysis
│   ├── DesignAgent.js     # UI/UX design
│   ├── TechAgent.js       # Technical architecture
│   ├── FinanceAgent.js    # Business model
│   └── MarketingAgent.js  # Go-to-market
├── 📁 data/                # Sample data and templates
├── 📁 deploy/              # Docker and deployment configs
├── 🚀 start.bat           # Windows quick start
├── 🐳 docker-start.bat    # Docker quick start
└── 📋 test-demo.js        # Demo testing script
```

## 🔧 Detailed Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd NeuroWeave
```

### 2. Install Dependencies
```bash
# Install all dependencies
npm run install:all

# Or install separately
npm run install:server
npm run install:client
```

### 3. Environment Configuration
```bash
# Server environment (already configured)
cp server/.env.example server/.env

# Client environment (already configured)  
cp client/.env.local.example client/.env.local
```

### 4. Start Services

#### Development Mode
```bash
# Start both frontend and backend
npm start

# Or start separately
npm run start:server  # Backend on :3001
npm run start:client  # Frontend on :3000
```

#### Docker Mode
```bash
# Development with Docker
npm run docker:dev

# Production with Docker
npm run docker:prod
```

## 🧪 Testing & Validation

### Run Demo Tests
```bash
# Test all functionality
npm run test:demo

# Check health
npm run health
```

### Manual Testing Checklist
- [ ] Frontend loads at http://localhost:3000
- [ ] Backend API responds at http://localhost:3001/health
- [ ] Can enter startup idea and generate results
- [ ] Agent visualization shows progress
- [ ] Deploy button works with progress modal
- [ ] Pitch deck download functions

## 🎮 Demo Instructions

### Demo Workflow
1. **"NeuroWeave transforms ideas into deployable prototypes"** (10s)
2. **Enter idea**: "AI-powered mental health companion" (10s)
3. **Watch agents**: Product → Design → Tech → Finance → Marketing (60s)
4. **Show results**: Complete business model, tech stack, preview (20s)
5. **Deploy**: Click "Deploy My Startup" → Live URL (15s)
6. **Download**: Pitch deck generation (5s)

### Sample Ideas (Pre-loaded)
- AI-powered mental health companion
- Sustainable fashion marketplace
- Remote team productivity tool
- Smart home energy optimizer

## 🔍 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill processes on ports 3000/3001
npx kill-port 3000 3001

# Or use different ports
PORT=3002 npm run start:server
```

#### Docker Issues
```bash
# Clean Docker environment
npm run docker:clean

# Rebuild containers
npm run docker:dev --build
```

#### Dependencies Issues
```bash
# Clean install
rm -rf node_modules client/node_modules server/node_modules
npm run install:all
```

### Service Health Checks
```bash
# Check backend health
curl http://localhost:3001/health

# Check frontend
curl http://localhost:3000

# Check all services
npm run test:demo
```

## 🚀 Deployment Options

### Local Development
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Health: http://localhost:3001/health

### Docker Development
- All services: http://localhost:3000
- Nginx proxy handles routing
- MongoDB: localhost:27017
- Redis: localhost:6379

### Production Deployment
```bash
# Production build
npm run build

# Production Docker
npm run docker:prod

# Custom deployment
bash deploy.sh --environment production
```

## 📊 Monitoring & Logs

### View Logs
```bash
# Docker logs
npm run logs

# Individual service logs
docker-compose -f deploy/docker-compose.yml logs neuroweave-server
docker-compose -f deploy/docker-compose.yml logs neuroweave-client
```

### Performance Monitoring
- Logs stored in `server/logs/`
- Agent activity: `server/logs/agents.log`
- Startup generation: `server/logs/startups.log`
- Performance metrics: `server/logs/metrics.log`

## 🎯 Demo Readiness Checklist

### Before Demo
- [ ] All services running
- [ ] Test with sample ideas
- [ ] Verify agent animations
- [ ] Check deployment flow
- [ ] Test pitch deck generation
- [ ] Prepare backup scenarios

### During Demo
- [ ] Use pre-loaded sample ideas for speed
- [ ] Highlight agent collaboration visualization
- [ ] Show complete business model generation
- [ ] Demonstrate one-click deployment
- [ ] Download and show pitch deck

### Backup Plans
- [ ] Sample data available if API fails
- [ ] Screenshots of key features
- [ ] Pre-generated startup examples
- [ ] Offline demo mode ready

## 🏆 Key Selling Points

### Technical Excellence
- **Real AI Agent Orchestration** (not templates)
- **Production-Ready Architecture** (Docker, security, monitoring)
- **Comprehensive Business Intelligence** (market analysis, pricing)
- **Beautiful Visualizations** (agent collaboration animations)

### Business Value
- **Complete Startup Generation** (idea → deployable prototype)
- **Professional Output** (business model, pitch deck, live demo)
- **Time Savings** (minutes vs. weeks/months)
- **No Technical Expertise Required**

## 📞 Support

### Quick Commands
```bash
npm run demo     # Show demo URLs
npm run health   # Check service health
npm run test     # Run all tests
npm run logs     # View service logs
```

### Emergency Reset
```bash
# Complete reset
npm run docker:clean
npm run install:all
npm run docker:dev
```

---

**🎉 You're ready to run NeuroWeave and transform ideas into startups!**

*For issues or questions, check the logs or run the test suite for diagnostics.*