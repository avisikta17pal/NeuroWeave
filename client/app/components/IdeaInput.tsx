'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Lightbulb } from 'lucide-react'

interface IdeaInputProps {
  onSubmit: (idea: string) => void
}

export default function IdeaInput({ onSubmit }: IdeaInputProps) {
  const [idea, setIdea] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const sampleIdeas = [
    "AI-powered mental health companion",
    "Sustainable fashion marketplace",
    "Remote team productivity tool",
    "Smart home energy optimizer"
  ]

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    if (!idea.trim()) return
    
    setIsLoading(true)
    onSubmit(idea)
    setIsLoading(false)
  }

  const handleSampleClick = (sampleIdea: string) => {
    setIdea(sampleIdea)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        className="glass-effect rounded-2xl p-8 neon-border"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-8">
          <Lightbulb className="w-16 h-16 text-neon-blue mx-auto mb-4 animate-pulse-neon" />
          <h2 className="text-3xl font-bold gradient-text mb-2">
            Describe Your Startup Idea
          </h2>
          <p className="text-gray-400">
            Our AI agents will transform it into a complete business concept
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <textarea
              value={idea}
              onChange={(e: any) => setIdea(e.target.value)}
              placeholder="Enter your startup idea... (e.g., 'An AI app that helps people manage their mental health through personalized therapy sessions')"
              className="w-full h-32 bg-dark-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 resize-none"
              disabled={isLoading}
            />
            <div className="absolute bottom-4 right-4 text-sm text-gray-500">
              {idea.length}/500
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={!idea.trim() || isLoading}
            className="w-full bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-3"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Weaving Your Startup...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Weave My Startup
              </>
            )}
          </motion.button>
        </form>

        {/* Sample Ideas */}
        <div className="mt-8">
          <p className="text-sm text-gray-400 mb-4 text-center">
            Or try one of these sample ideas:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sampleIdeas.map((sampleIdea, index) => (
              <motion.button
                key={index}
                onClick={() => handleSampleClick(sampleIdea)}
                className="text-left p-3 bg-dark-700/50 hover:bg-dark-600/50 border border-gray-600 hover:border-neon-blue/50 rounded-lg transition-all duration-200 text-sm"
                whileHover={{ scale: 1.02 }}
                disabled={isLoading}
              >
                {sampleIdea}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}