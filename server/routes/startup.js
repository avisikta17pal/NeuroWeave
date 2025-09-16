const express = require('express')
const router = express.Router()
const { generateStartup } = require('../services/startupGenerator')
const { processWithAgents } = require('../services/agentOrchestrator')
const { generatePitchDeck, generateMarkdown } = require('../services/pitchDeckGenerator')

// Generate startup from idea
router.post('/generate-startup', async (req, res) => {
  try {
    const { idea } = req.body
    
    if (!idea || idea.trim().length === 0) {
      return res.status(400).json({ error: 'Idea is required' })
    }

    console.log(`🧠 Processing startup idea: "${idea}"`)
    
    // Process through agent chain
    const agentResults = await processWithAgents(idea)
    
    // Generate comprehensive startup data
    const startupData = await generateStartup(idea, agentResults)
    
    console.log(`✅ Generated startup: ${startupData.name}`)
    
    res.json(startupData)
  } catch (error) {
    console.error('Error generating startup:', error)
    res.status(500).json({ 
      error: 'Failed to generate startup',
      message: error.message 
    })
  }
})

// Get sample startup data (for demo purposes)
router.get('/sample-startup', (_req, res) => {
  const sampleData = {
    name: "MindfulAI",
    tagline: "Your AI-powered mental wellness companion",
    businessModel: {
      problem: "Mental health support is expensive, inaccessible, and often unavailable when needed most",
      solution: "AI-driven personalized therapy sessions, mood tracking, and 24/7 crisis support",
      market: "Global mental health app market valued at $5.6B by 2026, growing at 23.6% CAGR",
      monetization: "Freemium model: Free basic features, $9.99/month premium with unlimited AI sessions"
    },
    techStack: ["React Native", "Node.js", "TensorFlow.js", "MongoDB", "WebRTC", "AWS"],
    features: [
      "AI-powered mood tracking",
      "Personalized therapy chat",
      "Guided meditation library",
      "Crisis intervention system",
      "Progress analytics",
      "Community support groups"
    ],
    apiEndpoints: [
      { method: "GET", path: "/api/user/mood", description: "Get user mood history" },
      { method: "POST", path: "/api/chat/session", description: "Start AI therapy session" },
      { method: "GET", path: "/api/meditations", description: "Get meditation library" },
      { method: "POST", path: "/api/crisis/alert", description: "Trigger crisis support" }
    ],
    marketAnalysis: {
      targetAudience: "Adults 18-45 seeking accessible mental health support",
      competitors: ["Headspace", "Calm", "BetterHelp", "Talkspace"],
      uniqueValue: "AI-powered personalization with real-time crisis intervention"
    }
  }
  
  res.json(sampleData)
})

// Generate pitch deck for startup
router.post('/generate-pitch-deck', (req, res) => {
  try {
    const { startupData } = req.body
    
    if (!startupData) {
      return res.status(400).json({ error: 'Startup data is required' })
    }

    const pitchDeck = generatePitchDeck(startupData)
    const markdown = generateMarkdown(pitchDeck)
    
    res.json({
      pitchDeck,
      markdown,
      downloadUrl: `/api/download-pitch-deck/${startupData.name}`
    })
  } catch (error) {
    console.error('Error generating pitch deck:', error)
    res.status(500).json({ 
      error: 'Failed to generate pitch deck',
      message: error.message 
    })
  }
})

module.exports = router