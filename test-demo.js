#!/usr/bin/env node

// NeuroWeave Demo Test Script
// This script tests all the key functionality for the startup generation demo

const axios = require('axios')
const fs = require('fs')
const path = require('path')

const BASE_URL = 'http://localhost:3001'
const FRONTEND_URL = 'http://localhost:3000'

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
}

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`)
}

function logSuccess(message) {
  log(`✅ ${message}`, 'green')
}

function logError(message) {
  log(`❌ ${message}`, 'red')
}

function logInfo(message) {
  log(`ℹ️  ${message}`, 'blue')
}

function logWarning(message) {
  log(`⚠️  ${message}`, 'yellow')
}

// Test cases
const testCases = [
  {
    name: 'Health Check',
    test: async () => {
      const response = await axios.get(`${BASE_URL}/health`)
      return response.status === 200 && response.data.status === 'healthy'
    }
  },
  {
    name: 'Agent Status',
    test: async () => {
      const response = await axios.get(`${BASE_URL}/api/agents/status`)
      return response.status === 200 && response.data.agents.length === 5
    }
  },
  {
    name: 'Sample Startup Data',
    test: async () => {
      const response = await axios.get(`${BASE_URL}/api/sample-startup`)
      return response.status === 200 && response.data.name === 'MindfulAI'
    }
  },
  {
    name: 'Startup Generation - AI Health App',
    test: async () => {
      const response = await axios.post(`${BASE_URL}/api/generate-startup`, {
        idea: 'AI-powered mental health companion'
      })
      return response.status === 200 && response.data.name && response.data.techStack
    }
  },
  {
    name: 'Startup Generation - Fintech App',
    test: async () => {
      const response = await axios.post(`${BASE_URL}/api/generate-startup`, {
        idea: 'Blockchain-based payment platform for small businesses'
      })
      return response.status === 200 && response.data.name && response.data.businessModel
    }
  },
  {
    name: 'Agent Processing',
    test: async () => {
      const response = await axios.post(`${BASE_URL}/api/agents/process`, {
        idea: 'Smart home automation system',
        agentId: 'product'
      })
      return response.status === 200 && response.data.output
    }
  },
  {
    name: 'Frontend Accessibility',
    test: async () => {
      try {
        const response = await axios.get(FRONTEND_URL, { timeout: 5000 })
        return response.status === 200
      } catch (error) {
        return false
      }
    }
  }
]

// Demo scenarios
const demoScenarios = [
  {
    name: 'Healthcare Startup',
    idea: 'AI-powered mental health companion with personalized therapy sessions',
    expectedFeatures: ['AI therapy', 'mood tracking', 'crisis support']
  },
  {
    name: 'Fintech Startup', 
    idea: 'Blockchain payment platform for cross-border transactions',
    expectedFeatures: ['payment processing', 'blockchain', 'compliance']
  },
  {
    name: 'EdTech Startup',
    idea: 'Virtual reality learning platform for immersive education',
    expectedFeatures: ['VR learning', 'progress tracking', 'certification']
  },
  {
    name: 'E-commerce Startup',
    idea: 'Sustainable fashion marketplace with AI-powered recommendations',
    expectedFeatures: ['marketplace', 'sustainability', 'recommendations']
  }
]

async function runTests() {
  log('\n🚀 NeuroWeave Demo Test Suite', 'cyan')
  log('=' .repeat(50), 'cyan')
  
  let passed = 0
  let failed = 0
  
  for (const testCase of testCases) {
    try {
      logInfo(`Testing: ${testCase.name}`)
      const result = await testCase.test()
      
      if (result) {
        logSuccess(`${testCase.name} - PASSED`)
        passed++
      } else {
        logError(`${testCase.name} - FAILED`)
        failed++
      }
    } catch (error) {
      logError(`${testCase.name} - ERROR: ${error.message}`)
      failed++
    }
  }
  
  log('\n📊 Test Results:', 'cyan')
  log(`✅ Passed: ${passed}`, 'green')
  log(`❌ Failed: ${failed}`, failed > 0 ? 'red' : 'green')
  log(`📈 Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%`, 'blue')
  
  return { passed, failed }
}

async function runDemoScenarios() {
  log('\n🎭 Demo Scenario Testing', 'magenta')
  log('=' .repeat(50), 'magenta')
  
  const results = []
  
  for (const scenario of demoScenarios) {
    try {
      logInfo(`Testing scenario: ${scenario.name}`)
      
      const startTime = Date.now()
      const response = await axios.post(`${BASE_URL}/api/generate-startup`, {
        idea: scenario.idea
      })
      const endTime = Date.now()
      
      const processingTime = endTime - startTime
      const startup = response.data
      
      results.push({
        scenario: scenario.name,
        startup: startup.name,
        processingTime,
        techStack: startup.techStack,
        features: startup.features.length
      })
      
      logSuccess(`Generated "${startup.name}" in ${processingTime}ms`)
      log(`  Tech Stack: ${startup.techStack.slice(0, 3).join(', ')}...`, 'blue')
      log(`  Features: ${startup.features.length} generated`, 'blue')
      
    } catch (error) {
      logError(`Scenario ${scenario.name} failed: ${error.message}`)
    }
  }
  
  return results
}

async function generateDemoReport(testResults, scenarioResults) {
  const report = {
    timestamp: new Date().toISOString(),
    testSuite: {
      passed: testResults.passed,
      failed: testResults.failed,
      successRate: ((testResults.passed / (testResults.passed + testResults.failed)) * 100).toFixed(1)
    },
    demoScenarios: scenarioResults,
    systemInfo: {
      nodeVersion: process.version,
      platform: process.platform,
      arch: process.arch,
      memory: process.memoryUsage()
    },
    recommendations: []
  }
  
  // Add recommendations based on results
  if (testResults.failed > 0) {
    report.recommendations.push('Some tests failed - check service connectivity')
  }
  
  if (scenarioResults.length === demoScenarios.length) {
    report.recommendations.push('All demo scenarios working - ready for presentation!')
  }
  
  const avgProcessingTime = scenarioResults.reduce((sum, r) => sum + r.processingTime, 0) / scenarioResults.length
  if (avgProcessingTime > 5000) {
    report.recommendations.push('Consider optimizing agent processing time for better demo flow')
  }
  
  // Save report
  const reportPath = path.join(__dirname, 'demo-test-report.json')
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2))
  
  log(`\n📋 Demo report saved to: ${reportPath}`, 'cyan')
  return report
}

async function main() {
  try {
    log('🎯 NeuroWeave Demo Readiness Check', 'cyan')
    log('Testing all systems for startup generation demo...', 'blue')
    
    // Wait for services to be ready
    logInfo('Waiting for services to start...')
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Run tests
    const testResults = await runTests()
    
    // Run demo scenarios
    const scenarioResults = await runDemoScenarios()
    
    // Generate report
    const report = await generateDemoReport(testResults, scenarioResults)
    
    // Final assessment
    log('\n🏆 Demo Readiness Assessment:', 'cyan')
    
    if (testResults.failed === 0 && scenarioResults.length === demoScenarios.length) {
      logSuccess('🎉 NeuroWeave is DEMO READY!')
      logSuccess('All systems operational - ready to impress the judges!')
    } else if (testResults.failed <= 2) {
      logWarning('⚠️  NeuroWeave is mostly ready with minor issues')
      logWarning('Demo can proceed but some features may be limited')
    } else {
      logError('❌ NeuroWeave needs attention before demo')
      logError('Please fix critical issues before presenting')
    }
    
    log('\n🚀 Quick Demo Commands:', 'blue')
    log('  Start services: npm run start (or docker-compose up)', 'blue')
    log('  Frontend: http://localhost:3000', 'blue')
    log('  Backend: http://localhost:3001', 'blue')
    log('  Health: http://localhost:3001/health', 'blue')
    
  } catch (error) {
    logError(`Demo test failed: ${error.message}`)
    process.exit(1)
  }
}

// Run if called directly
if (require.main === module) {
  main()
}

module.exports = { runTests, runDemoScenarios }