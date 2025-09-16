'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Zap, Rocket, Brain } from 'lucide-react'
import IdeaInput from './components/IdeaInput'
import AgentVisualizer from './components/AgentVisualizer'
import ResultsPanel from './components/ResultsPanel'

interface StartupData {
  name: string
  tagline: string
  businessModel: {
    problem: string
    solution: string
    market: string
    monetization: string
  }
  techStack: string[]
  features: string[]
}

export default function HomePage() {
  const [currentStep, setCurrentStep] = useState<'input' | 'processing' | 'results'>('input')
  const [startupData, setStartupData] = useState<StartupData | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleIdeaSubmit = async (idea: string) => {
    setIsProcessing(true)
    setCurrentStep('processing')
    
    try {
      const response = await fetch('http://localhost:3001/api/generate-startup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea })
      })
      
      const data = await response.json()
      setStartupData(data)
      
      // Simulate processing time for demo effect
      setTimeout(() => {
        setCurrentStep('results')
        setIsProcessing(false)
      }, 3000)
    } catch (error) {
      console.error('Error generating startup:', error)
      // Use mock data for demo
      setTimeout(() => {
        setStartupData({
          name: "MindfulAI",
          tagline: "Your AI-powered mental wellness companion",
          businessModel: {
            problem: "Mental health support is expensive and inaccessible",
            solution: "AI-driven personalized therapy and wellness tracking",
            market: "Global mental health app market ($5.6B by 2026)",
            monetization: "Freemium model with premium therapy sessions"
          },
          techStack: ["React Native", "Node.js", "TensorFlow", "MongoDB"],
          features: ["Mood tracking", "AI chat therapy", "Meditation guides", "Crisis support"]
        })
        setCurrentStep('results')
        setIsProcessing(false)
      }, 3000)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-neon-blue rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-neon-purple rounded-full mix-blend-multiply filter blur-xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-neon-pink rounded-full mix-blend-multiply filter blur-xl animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.header 
          className="text-center py-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <Brain className="w-12 h-12 text-neon-blue animate-pulse-neon" />
            <h1 className="text-6xl font-bold gradient-text animate-glow">
              NeuroWeave
            </h1>
            <Sparkles className="w-12 h-12 text-neon-pink animate-pulse-neon" />
          </div>
          <p className="text-2xl text-gray-300 mb-4">
            GitHub Copilot for Startups
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Transform your ideas into deployable prototypes in minutes with autonomous AI agents
          </p>
        </motion.header>

        {/* Main Content */}
        <div className="container mx-auto px-6 pb-12">
          {currentStep === 'input' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <IdeaInput onSubmit={handleIdeaSubmit} />
            </motion.div>
          )}

          {currentStep === 'processing' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-6xl mx-auto"
            >
              <AgentVisualizer isActive={isProcessing} />
            </motion.div>
          )}

          {currentStep === 'results' && startupData && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <ResultsPanel 
                data={startupData} 
                onNewIdea={() => setCurrentStep('input')}
              />
            </motion.div>
          )}
        </div>

        {/* Features Preview */}
        {currentStep === 'input' && (
          <motion.div 
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto px-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="glass-effect rounded-xl p-6 hover-lift">
              <Zap className="w-8 h-8 text-neon-blue mb-4" />
              <h3 className="text-xl font-semibold mb-2">Instant Generation</h3>
              <p className="text-gray-400">AI agents collaborate to build your complete startup concept in seconds</p>
            </div>
            <div className="glass-effect rounded-xl p-6 hover-lift">
              <Brain className="w-8 h-8 text-neon-purple mb-4" />
              <h3 className="text-xl font-semibold mb-2">Smart Analysis</h3>
              <p className="text-gray-400">Advanced market analysis and business model generation</p>
            </div>
            <div className="glass-effect rounded-xl p-6 hover-lift">
              <Rocket className="w-8 h-8 text-neon-pink mb-4" />
              <h3 className="text-xl font-semibold mb-2">One-Click Deploy</h3>
              <p className="text-gray-400">Deploy your prototype instantly with our automated pipeline</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}