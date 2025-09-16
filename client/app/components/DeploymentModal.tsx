'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Rocket, CheckCircle, ExternalLink, Copy, Server, Globe, Database } from 'lucide-react'

interface DeploymentModalProps {
    startupName: string
    onClose: () => void
}

export default function DeploymentModal({ startupName, onClose }: DeploymentModalProps) {
    const [deploymentStep, setDeploymentStep] = useState(0)
    const [isDeploying, setIsDeploying] = useState(false)
    const [deploymentUrl, setDeploymentUrl] = useState('')

    const deploymentSteps = [
        { name: 'Building Docker Container', icon: <Server className="w-5 h-5" />, duration: 2000 },
        { name: 'Setting up Database', icon: <Database className="w-5 h-5" />, duration: 1500 },
        { name: 'Deploying to Cloud', icon: <Globe className="w-5 h-5" />, duration: 2500 },
        { name: 'Configuring Domain', icon: <ExternalLink className="w-5 h-5" />, duration: 1000 },
    ]

    useEffect(() => {
        if (isDeploying && deploymentStep < deploymentSteps.length) {
            const timer = setTimeout(() => {
                setDeploymentStep((prev: number) => prev + 1)
            }, deploymentSteps[deploymentStep].duration)

            return () => clearTimeout(timer)
        } else if (deploymentStep >= deploymentSteps.length && isDeploying) {
            // Generate mock URL
            const mockUrl = `https://${startupName.toLowerCase().replace(/\s+/g, '-')}-demo.neuroweave.app`
            setDeploymentUrl(mockUrl)
            setIsDeploying(false)
        }
    }, [deploymentStep, isDeploying, startupName])

    const handleDeploy = () => {
        setIsDeploying(true)
        setDeploymentStep(0)
    }

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
    }

    const isComplete = deploymentStep >= deploymentSteps.length && !isDeploying

    return (
        <AnimatePresence>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <motion.div
                    className="bg-dark-800 rounded-2xl border border-gray-600 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ duration: 0.3 }}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-600">
                        <div className="flex items-center gap-3">
                            <Rocket className="w-6 h-6 text-neon-blue" />
                            <h2 className="text-2xl font-bold text-white">Deploy {startupName}</h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        {!isDeploying && !isComplete && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-center space-y-6"
                            >
                                <div className="w-24 h-24 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full mx-auto flex items-center justify-center">
                                    <Rocket className="w-12 h-12 text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Ready to Launch!</h3>
                                    <p className="text-gray-400">
                                        Your startup prototype is ready for deployment. We'll create a live demo with:
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                                    <div className="bg-dark-700/50 rounded-lg p-4">
                                        <Server className="w-6 h-6 text-neon-blue mb-2" />
                                        <h4 className="font-semibold text-white mb-1">Containerized App</h4>
                                        <p className="text-sm text-gray-400">Docker container with your full stack</p>
                                    </div>
                                    <div className="bg-dark-700/50 rounded-lg p-4">
                                        <Database className="w-6 h-6 text-neon-purple mb-2" />
                                        <h4 className="font-semibold text-white mb-1">Database Setup</h4>
                                        <p className="text-sm text-gray-400">MongoDB with sample data</p>
                                    </div>
                                    <div className="bg-dark-700/50 rounded-lg p-4">
                                        <Globe className="w-6 h-6 text-neon-pink mb-2" />
                                        <h4 className="font-semibold text-white mb-1">Cloud Hosting</h4>
                                        <p className="text-sm text-gray-400">Deployed on global CDN</p>
                                    </div>
                                    <div className="bg-dark-700/50 rounded-lg p-4">
                                        <ExternalLink className="w-6 h-6 text-neon-green mb-2" />
                                        <h4 className="font-semibold text-white mb-1">Custom Domain</h4>
                                        <p className="text-sm text-gray-400">Professional URL for demos</p>
                                    </div>
                                </div>

                                <motion.button
                                    onClick={handleDeploy}
                                    className="w-full bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-3"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Rocket className="w-5 h-5" />
                                    Deploy Now
                                </motion.button>
                            </motion.div>
                        )}

                        {isDeploying && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-6"
                            >
                                <div className="text-center">
                                    <h3 className="text-2xl font-bold text-white mb-2">Deploying Your Startup</h3>
                                    <p className="text-gray-400">Please wait while we set up your live demo...</p>
                                </div>

                                <div className="space-y-4">
                                    {deploymentSteps.map((step, index) => {
                                        const isActive = index === deploymentStep
                                        const isCompleted = index < deploymentStep

                                        return (
                                            <motion.div
                                                key={index}
                                                className={`flex items-center gap-4 p-4 rounded-lg border ${isActive ? 'border-neon-blue bg-neon-blue/10' :
                                                    isCompleted ? 'border-neon-green bg-neon-green/10' :
                                                        'border-gray-600 bg-gray-800/50'
                                                    }`}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                            >
                                                <div className={`flex-shrink-0 ${isActive ? 'text-neon-blue' :
                                                    isCompleted ? 'text-neon-green' :
                                                        'text-gray-400'
                                                    }`}>
                                                    {isCompleted ? <CheckCircle className="w-5 h-5" /> : step.icon}
                                                </div>

                                                <div className="flex-1">
                                                    <span className={`font-medium ${isActive ? 'text-neon-blue' :
                                                        isCompleted ? 'text-neon-green' :
                                                            'text-gray-400'
                                                        }`}>
                                                        {step.name}
                                                    </span>
                                                </div>

                                                {isActive && (
                                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-neon-blue"></div>
                                                )}

                                                {isCompleted && (
                                                    <CheckCircle className="w-5 h-5 text-neon-green" />
                                                )}
                                            </motion.div>
                                        )
                                    })}
                                </div>

                                <div className="bg-dark-700/50 rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm text-gray-400">Overall Progress</span>
                                        <span className="text-sm text-neon-blue">{Math.round((deploymentStep / deploymentSteps.length) * 100)}%</span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2">
                                        <motion.div
                                            className="bg-gradient-to-r from-neon-blue to-neon-purple h-2 rounded-full"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(deploymentStep / deploymentSteps.length) * 100}%` }}
                                            transition={{ duration: 0.5 }}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {isComplete && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center space-y-6"
                            >
                                <div className="w-24 h-24 bg-gradient-to-br from-neon-green to-neon-blue rounded-full mx-auto flex items-center justify-center">
                                    <CheckCircle className="w-12 h-12 text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">🎉 Deployment Successful!</h3>
                                    <p className="text-gray-400">
                                        Your startup is now live and ready for the world to see!
                                    </p>
                                </div>

                                <div className="bg-dark-700/50 rounded-lg p-6 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-400">Live URL:</span>
                                        <button
                                            onClick={() => copyToClipboard(deploymentUrl)}
                                            className="text-neon-blue hover:text-neon-purple transition-colors"
                                        >
                                            <Copy className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div className="bg-dark-800 rounded p-3 font-mono text-sm">
                                        <a
                                            href={deploymentUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-neon-blue hover:text-neon-purple transition-colors flex items-center gap-2"
                                        >
                                            {deploymentUrl}
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <motion.button
                                        onClick={() => window.open(deploymentUrl, '_blank')}
                                        className="bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        Visit Site
                                    </motion.button>

                                    <motion.button
                                        onClick={onClose}
                                        className="bg-dark-700 hover:bg-dark-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        Close
                                    </motion.button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    )
}