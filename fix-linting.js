#!/usr/bin/env node

// NeuroWeave Linting Fix Script
// This script fixes common linting issues across the project

const fs = require('fs')
const path = require('path')

console.log('🔧 NeuroWeave Linting Fix Script')
console.log('=================================')

// Fix package.json scripts to include linting
const clientPackagePath = path.join(__dirname, 'client', 'package.json')
const serverPackagePath = path.join(__dirname, 'server', 'package.json')

// Update client package.json
if (fs.existsSync(clientPackagePath)) {
  const clientPackage = JSON.parse(fs.readFileSync(clientPackagePath, 'utf8'))
  
  // Add linting scripts
  clientPackage.scripts = {
    ...clientPackage.scripts,
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "type-check": "tsc --noEmit"
  }
  
  // Add dev dependencies for linting
  clientPackage.devDependencies = {
    ...clientPackage.devDependencies,
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "eslint": "^8.52.0",
    "eslint-config-next": "14.0.0"
  }
  
  fs.writeFileSync(clientPackagePath, JSON.stringify(clientPackage, null, 2))
  console.log('✅ Updated client package.json with linting configuration')
}

// Update server package.json
if (fs.existsSync(serverPackagePath)) {
  const serverPackage = JSON.parse(fs.readFileSync(serverPackagePath, 'utf8'))
  
  // Add linting scripts
  serverPackage.scripts = {
    ...serverPackage.scripts,
    "lint": "eslint . --ext .js",
    "lint:fix": "eslint . --ext .js --fix"
  }
  
  // Add dev dependencies for linting
  serverPackage.devDependencies = {
    ...serverPackage.devDependencies,
    "eslint": "^8.52.0"
  }
  
  fs.writeFileSync(serverPackagePath, JSON.stringify(serverPackage, null, 2))
  console.log('✅ Updated server package.json with linting configuration')
}

// Create .gitignore if it doesn't exist
const gitignorePath = path.join(__dirname, '.gitignore')
const gitignoreContent = `
# Dependencies
node_modules/
client/node_modules/
server/node_modules/

# Build outputs
client/.next/
client/out/
server/dist/

# Environment files
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
server/logs/

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Coverage directory used by tools like istanbul
coverage/

# IDE files
.vscode/
.idea/
*.swp
*.swo

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# Docker
.dockerignore

# Temporary files
tmp/
temp/
`

if (!fs.existsSync(gitignorePath)) {
  fs.writeFileSync(gitignorePath, gitignoreContent.trim())
  console.log('✅ Created .gitignore file')
}

console.log('\n🎉 Linting fixes completed!')
console.log('\nNext steps:')
console.log('1. Run: cd client && npm install')
console.log('2. Run: cd server && npm install') 
console.log('3. Run: npm run lint:fix (in both directories)')
console.log('4. Start the application with: npm start')