// Startup generation service with AI-like intelligence
class StartupGenerator {
  constructor() {
    this.techStacks = {
      'web': ['React', 'Node.js', 'MongoDB', 'Express', 'AWS'],
      'mobile': ['React Native', 'Firebase', 'Node.js', 'MongoDB', 'Expo'],
      'ai': ['Python', 'TensorFlow', 'FastAPI', 'PostgreSQL', 'Docker'],
      'blockchain': ['Solidity', 'Web3.js', 'Node.js', 'IPFS', 'Ethereum'],
      'iot': ['Arduino', 'Raspberry Pi', 'MQTT', 'InfluxDB', 'Grafana']
    }
    
    this.businessModels = {
      'saas': 'Subscription-based software service',
      'marketplace': 'Commission-based platform connecting buyers and sellers',
      'freemium': 'Free basic features with premium paid tiers',
      'advertising': 'Free service monetized through targeted advertising',
      'transaction': 'Fee per transaction or usage-based pricing'
    }
  }

  async generateStartup(idea, _agentResults = {}) {
    console.log('🔄 Generating startup from idea:', idea)
    
    // Analyze idea to determine category and approach
    const category = this.categorizeIdea(idea)
    const name = this.generateName(idea)
    const tagline = this.generateTagline(idea, name)
    
    // Generate business model
    const businessModel = this.generateBusinessModel(idea, category)
    
    // Select appropriate tech stack
    const techStack = this.selectTechStack(category, idea)
    
    // Generate features
    const features = this.generateFeatures(idea, category)
    
    // Generate API endpoints
    const apiEndpoints = this.generateApiEndpoints(features)
    
    const startup = {
      name,
      tagline,
      businessModel,
      techStack,
      features,
      apiEndpoints,
      category,
      marketAnalysis: this.generateMarketAnalysis(idea, category),
      generatedAt: new Date().toISOString()
    }
    
    console.log('✅ Startup generated successfully:', name)
    return startup
  }

  categorizeIdea(idea) {
    const keywords = idea.toLowerCase()
    
    if (keywords.includes('ai') || keywords.includes('machine learning') || keywords.includes('neural')) {
      return 'ai'
    } else if (keywords.includes('mobile') || keywords.includes('app')) {
      return 'mobile'
    } else if (keywords.includes('blockchain') || keywords.includes('crypto') || keywords.includes('nft')) {
      return 'blockchain'
    } else if (keywords.includes('iot') || keywords.includes('sensor') || keywords.includes('smart home')) {
      return 'iot'
    } else {
      return 'web'
    }
  }

  generateName(idea) {
    const keywords = idea.toLowerCase().split(' ')
    const prefixes = ['Smart', 'AI', 'Neo', 'Quantum', 'Digital', 'Cloud', 'Sync', 'Flow', 'Pulse', 'Wave']
    const suffixes = ['Hub', 'Lab', 'Pro', 'AI', 'Tech', 'Sync', 'Flow', 'Wise', 'Boost', 'Link']
    
    // Extract key concept from idea
    const keyConcepts = keywords.filter(word => 
      !['the', 'a', 'an', 'for', 'to', 'with', 'app', 'platform', 'system'].includes(word)
    )
    
    if (keyConcepts.length > 0) {
      const concept = keyConcepts[0].charAt(0).toUpperCase() + keyConcepts[0].slice(1)
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)]
      const suffix = suffixes[Math.floor(Math.random() * suffixes.length)]
      
      // Choose naming strategy
      const strategies = [
        concept + suffix,
        prefix + concept,
        concept.slice(0, 4) + suffix.slice(0, 3)
      ]
      
      return strategies[Math.floor(Math.random() * strategies.length)]
    }
    
    return 'InnovatePro'
  }

  generateTagline(idea, _name) {
    const templates = [
      `Your AI-powered ${this.extractDomain(idea)} companion`,
      `Revolutionizing ${this.extractDomain(idea)} with smart technology`,
      `The future of ${this.extractDomain(idea)} is here`,
      `Empowering ${this.extractDomain(idea)} through innovation`,
      `Smart solutions for modern ${this.extractDomain(idea)}`
    ]
    
    return templates[Math.floor(Math.random() * templates.length)]
  }

  extractDomain(idea) {
    const domains = {
      'health': 'healthcare',
      'mental': 'wellness',
      'fitness': 'fitness',
      'education': 'learning',
      'finance': 'finance',
      'shopping': 'commerce',
      'food': 'dining',
      'travel': 'travel',
      'music': 'entertainment',
      'productivity': 'productivity'
    }
    
    for (const [key, value] of Object.entries(domains)) {
      if (idea.toLowerCase().includes(key)) {
        return value
      }
    }
    
    return 'business'
  }

  generateBusinessModel(idea, _category) {
    const problems = [
      `Current ${this.extractDomain(idea)} solutions are expensive and inaccessible`,
      `Users struggle with fragmented ${this.extractDomain(idea)} experiences`,
      `Traditional ${this.extractDomain(idea)} methods are outdated and inefficient`,
      `There's a lack of personalized ${this.extractDomain(idea)} solutions`
    ]
    
    const solutions = [
      `AI-driven personalized ${this.extractDomain(idea)} platform with real-time insights`,
      `Comprehensive ${this.extractDomain(idea)} ecosystem with seamless integration`,
      `Smart automation for ${this.extractDomain(idea)} with predictive analytics`,
      `Community-driven ${this.extractDomain(idea)} platform with expert guidance`
    ]
    
    const markets = [
      `Global ${this.extractDomain(idea)} market valued at $${(Math.random() * 50 + 10).toFixed(1)}B by 2026`,
      `Rapidly growing ${this.extractDomain(idea)} sector with ${(Math.random() * 30 + 15).toFixed(1)}% CAGR`,
      `Emerging ${this.extractDomain(idea)} market with significant untapped potential`,
      `Established ${this.extractDomain(idea)} industry ready for digital transformation`
    ]
    
    const monetizations = [
      `Freemium model: Free basic features, $${(Math.random() * 20 + 5).toFixed(2)}/month premium`,
      `Subscription tiers: Basic ($9.99), Pro ($19.99), Enterprise ($49.99)`,
      `Transaction-based: ${(Math.random() * 5 + 2).toFixed(1)}% commission on platform transactions`,
      `Advertising + Premium: Free ad-supported version with ad-free premium option`
    ]
    
    return {
      problem: problems[Math.floor(Math.random() * problems.length)],
      solution: solutions[Math.floor(Math.random() * solutions.length)],
      market: markets[Math.floor(Math.random() * markets.length)],
      monetization: monetizations[Math.floor(Math.random() * monetizations.length)]
    }
  }

  selectTechStack(category, idea) {
    const baseTech = this.techStacks[category] || this.techStacks['web']
    
    // Add specialized technologies based on idea content
    const specialTech = []
    
    if (idea.toLowerCase().includes('real-time') || idea.toLowerCase().includes('chat')) {
      specialTech.push('Socket.io', 'WebRTC')
    }
    
    if (idea.toLowerCase().includes('payment') || idea.toLowerCase().includes('transaction')) {
      specialTech.push('Stripe', 'PayPal API')
    }
    
    if (idea.toLowerCase().includes('map') || idea.toLowerCase().includes('location')) {
      specialTech.push('Google Maps API', 'Mapbox')
    }
    
    return [...baseTech, ...specialTech].slice(0, 6)
  }

  generateFeatures(idea, category) {
    const coreFeatures = [
      'User authentication and profiles',
      'Dashboard with analytics',
      'Real-time notifications',
      'Search and filtering',
      'Data export and reporting'
    ]
    
    const domainFeatures = {
      'ai': [
        'Machine learning recommendations',
        'Natural language processing',
        'Predictive analytics',
        'Automated insights'
      ],
      'mobile': [
        'Offline functionality',
        'Push notifications',
        'Camera integration',
        'GPS tracking'
      ],
      'web': [
        'Responsive design',
        'Progressive web app',
        'Social sharing',
        'Multi-language support'
      ]
    }
    
    const specificFeatures = domainFeatures[category] || domainFeatures['web']
    
    // Generate idea-specific features
    const ideaFeatures = this.generateIdeaSpecificFeatures(idea)
    
    return [...coreFeatures.slice(0, 3), ...specificFeatures.slice(0, 2), ...ideaFeatures]
  }

  generateIdeaSpecificFeatures(idea) {
    const keywords = idea.toLowerCase()
    const features = []
    
    if (keywords.includes('health') || keywords.includes('medical')) {
      features.push('Health data tracking', 'Symptom monitoring', 'Doctor consultation booking')
    }
    
    if (keywords.includes('education') || keywords.includes('learning')) {
      features.push('Progress tracking', 'Interactive lessons', 'Certification system')
    }
    
    if (keywords.includes('social') || keywords.includes('community')) {
      features.push('User profiles', 'Social feeds', 'Group messaging')
    }
    
    if (keywords.includes('ecommerce') || keywords.includes('shopping')) {
      features.push('Product catalog', 'Shopping cart', 'Order tracking')
    }
    
    return features.slice(0, 3)
  }

  generateApiEndpoints(_features) {
    const endpoints = [
      { method: 'GET', path: '/api/users', description: 'Get user profiles' },
      { method: 'POST', path: '/api/auth/login', description: 'User authentication' },
      { method: 'GET', path: '/api/dashboard', description: 'Get dashboard data' },
      { method: 'POST', path: '/api/data', description: 'Create new data entry' },
      { method: 'PUT', path: '/api/profile', description: 'Update user profile' },
      { method: 'DELETE', path: '/api/data/:id', description: 'Delete data entry' }
    ]
    
    return endpoints
  }

  generateMarketAnalysis(idea, category) {
    const audiences = {
      'ai': 'Tech-savvy professionals and businesses seeking automation',
      'mobile': 'Mobile-first users aged 18-45 across demographics',
      'web': 'Digital natives and professionals requiring web solutions',
      'blockchain': 'Crypto enthusiasts and decentralization advocates',
      'iot': 'Smart home users and industrial automation companies'
    }
    
    const competitors = {
      'ai': ['OpenAI', 'Anthropic', 'Google AI', 'Microsoft Copilot'],
      'mobile': ['Native apps', 'Hybrid solutions', 'PWAs', 'Cross-platform tools'],
      'web': ['Existing SaaS', 'Custom solutions', 'Open source alternatives'],
      'blockchain': ['Ethereum dApps', 'Solana projects', 'Polygon solutions'],
      'iot': ['Amazon Alexa', 'Google Home', 'Samsung SmartThings']
    }
    
    return {
      targetAudience: audiences[category] || audiences['web'],
      competitors: competitors[category] || competitors['web'],
      uniqueValue: `AI-powered innovation with seamless user experience and scalable architecture`
    }
  }
}

const generator = new StartupGenerator()

module.exports = {
  generateStartup: (idea, agentResults) => generator.generateStartup(idea, agentResults)
}