'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Palette, Code, DollarSign, TrendingUp, CheckCircle } from 'lucide-react'

interface Agent {
  id: string
  name: string
  icon: any
  color: string
  task: string
  status: 'waiting' | 'active' | 'complete'
  progress: number
}

interface AgentVisualizerProps {
  isActive: boolean
}

export default function AgentVisualizer({ isActive }: AgentVisualizerProps) {
  const [agents, setAgents] = useState<Agent[]>([
    {
      id: 'product',
      name: 'Product Agent',
      icon: <Brain className="w-6 h-6" />,
      color: 'neon-blue',
      task: 'Analyzing market fit and defining core features',
      status: 'waiting',
      progress: 0
    },
    {
      id: 'design',
      name: 'Design Agent',
      icon: <Palette className="w-6 h-6" />,
      color: 'neon-purple',
      task: 'Creating UI wireframes and user experience',
      status: 'waiting',
      progress: 0
    },
    {
      id: 'tech',
      name: 'Tech Agent',
      icon: <Code className="w-6 h-6" />,
      color: 'neon-pink',
      task: 'Generating API design and tech architecture',
      status: 'waiting',
      progress: 0
    },
    {
      id: 'finance',
      name: 'Finance Agent',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'neon-green',
      task: 'Building business model and revenue streams',
      status: 'waiting',
      progress: 0
    },
    {
      id: 'marketing',
      name: 'Marketing Agent',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'neon-blue',
      task: 'Crafting brand identity and go-to-market strategy',
      status: 'waiting',
      progress: 0
    }
  ])

  const [currentAgentIndex, setCurrentAgentIndex] = useState(0)

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setAgents((prev: Agent[]) => {
        const updated = [...prev]
        const currentAgent = updated[currentAgentIndex]
        
        if (currentAgent.status === 'waiting') {
          currentAgent.status = 'active'
          currentAgent.progress = 0
        } else if (currentAgent.status === 'active') {
          currentAgent.progress += 20
          
          if (currentAgent.progress >= 100) {
            currentAgent.status = 'complete'
            currentAgent.progress = 100
            
            if (currentAgentIndex < updated.length - 1) {
              setCurrentAgentIndex((prev: number) => prev + 1)
            }
          }
        }
        
        return updated
      })
    }, 300)

    return () => clearInterval(interval)
  }, [isActive, currentAgentIndex])

  const getAgentColor = (color: string, status: string) => {
    const colors = {
      'neon-blue': status === 'active' ? 'border-neon-blue bg-neon-blue/10' : 
                   status === 'complete' ? 'border-neon-green bg-neon-green/10' : 'border-gray-600 bg-gray-800/50',
      'neon-purple': status === 'active' ? 'border-neon-purple bg-neon-purple/10' : 
                     status === 'complete' ? 'border-neon-green bg-neon-green/10' : 'border-gray-600 bg-gray-800/50',
      'neon-pink': status === 'active' ? 'border-neon-pink bg-neon-pink/10' : 
                   status === 'complete' ? 'border-neon-green bg-neon-green/10' : 'border-gray-600 bg-gray-800/50',
      'neon-green': status === 'active' ? 'border-neon-green bg-neon-green/10' : 
                    status === 'complete' ? 'border-neon-green bg-neon-green/10' : 'border-gray-600 bg-gray-800/50'
    }
    return colors[color as keyof typeof colors] || colors['neon-blue']
  }

  return (
    <div className="glass-effect rounded-2xl p-8 neon-border">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold gradient-text mb-2">
          AI Agent Collaboration
        </h2>
        <p className="text-gray-400">
          Watch as our specialized agents work together to build your startup
        </p>
      </div>

      {/* Agent Flow Visualization */}
      <div className="relative">
        {/* Connection Lines */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-full h-32" viewBox="0 0 800 120">
            {agents.map((_: Agent, index: number) => {
              if (index === agents.length - 1) return null
              const x1 = (index + 1) * (800 / (agents.length + 1))
              const x2 = (index + 2) * (800 / (agents.length + 1))
              const isActive = index < currentAgentIndex || (index === currentAgentIndex && agents[currentAgentIndex].status === 'complete')
              
              return (
                <motion.line
                  key={index}
                  x1={x1}
                  y1={60}
                  x2={x2}
                  y2={60}
                  stroke={isActive ? '#00f5ff' : '#374151'}
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: isActive ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                />
              )
            })}
          </svg>
        </div>

        {/* Agent Nodes */}
        <div className="relative flex justify-between items-center">
          {agents.map((agent: Agent, index: number) => (
            <motion.div
              key={agent.id}
              className="flex flex-col items-center space-y-4"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Agent Circle */}
              <div className={`relative w-20 h-20 rounded-full border-2 flex items-center justify-center ${getAgentColor(agent.color, agent.status)}`}>
                {agent.status === 'complete' ? (
                  <CheckCircle className="w-8 h-8 text-neon-green" />
                ) : (
                  <div className={`${agent.status === 'active' ? 'text-white' : 'text-gray-400'}`}>
                    {agent.icon}
                  </div>
                )}
                
                {/* Progress Ring */}
                {agent.status === 'active' && (
                  <svg className="absolute inset-0 w-20 h-20 transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      className="text-gray-600"
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="36"
                      stroke="#00f5ff"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: agent.progress / 100 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        strokeDasharray: 226.2,
                        strokeDashoffset: 226.2 * (1 - agent.progress / 100)
                      }}
                    />
                  </svg>
                )}

                {/* Pulse Effect for Active Agent */}
                {agent.status === 'active' && (
                  <div className="absolute inset-0 rounded-full border-2 border-neon-blue animate-ping opacity-75"></div>
                )}
              </div>

              {/* Agent Info */}
              <div className="text-center max-w-32">
                <h3 className={`font-semibold text-sm ${agent.status === 'active' ? 'text-neon-blue' : agent.status === 'complete' ? 'text-neon-green' : 'text-gray-400'}`}>
                  {agent.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {agent.task}
                </p>
                {agent.status === 'active' && (
                  <div className="mt-2 text-xs text-neon-blue">
                    {agent.progress}% Complete
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Status Messages */}
      <div className="mt-8 space-y-2">
        <AnimatePresence mode="wait">
          {agents.map((agent: Agent, _index: number) => {
            if (agent.status === 'active') {
              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center gap-3 p-3 bg-neon-blue/10 border border-neon-blue/30 rounded-lg"
                >
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-neon-blue"></div>
                  <span className="text-neon-blue font-medium">{agent.name} is working...</span>
                  <span className="text-gray-400 text-sm">{agent.task}</span>
                </motion.div>
              )
            }
            if (agent.status === 'complete') {
              return (
                <motion.div
                  key={`${agent.id}-complete`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-3 p-3 bg-neon-green/10 border border-neon-green/30 rounded-lg"
                >
                  <CheckCircle className="w-4 h-4 text-neon-green" />
                  <span className="text-neon-green font-medium">{agent.name} completed</span>
                  <span className="text-gray-400 text-sm">✓ {agent.task}</span>
                </motion.div>
              )
            }
            return null
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}