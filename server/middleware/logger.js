const morgan = require('morgan')
const fs = require('fs')
const path = require('path')

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, '../logs')
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true })
}

// Create write streams for different log levels
const accessLogStream = fs.createWriteStream(
  path.join(logsDir, 'access.log'),
  { flags: 'a' }
)

const errorLogStream = fs.createWriteStream(
  path.join(logsDir, 'error.log'),
  { flags: 'a' }
)

// Custom token for response time in milliseconds
morgan.token('response-time-ms', (req, res) => {
  const responseTime = res.getHeader('X-Response-Time')
  return responseTime ? `${responseTime}ms` : '-'
})

// Custom token for request ID
morgan.token('request-id', (req) => {
  return req.id || '-'
})

// Custom token for user agent
morgan.token('user-agent-short', (req) => {
  const ua = req.get('User-Agent') || ''
  return ua.substring(0, 50)
})

// Development format
const devFormat = ':method :url :status :response-time ms - :res[content-length]'

// Production format with more details
const prodFormat = ':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent-short" :response-time-ms :request-id'

// JSON format for structured logging
const jsonFormat = (tokens, req, res) => {
  return JSON.stringify({
    timestamp: new Date().toISOString(),
    method: tokens.method(req, res),
    url: tokens.url(req, res),
    status: tokens.status(req, res),
    responseTime: tokens['response-time'](req, res),
    contentLength: tokens.res(req, res, 'content-length'),
    userAgent: tokens['user-agent'](req, res),
    remoteAddr: tokens['remote-addr'](req, res),
    requestId: tokens['request-id'](req, res),
    referrer: tokens.referrer(req, res)
  })
}

// Error logging middleware
const errorLogger = (err, req, res, next) => {
  const errorLog = {
    timestamp: new Date().toISOString(),
    level: 'error',
    message: err.message,
    stack: err.stack,
    method: req.method,
    url: req.url,
    userAgent: req.get('User-Agent'),
    ip: req.ip,
    requestId: req.id
  }
  
  errorLogStream.write(JSON.stringify(errorLog) + '\n')
  next(err)
}

// Request ID middleware
const requestId = (req, res, next) => {
  req.id = Math.random().toString(36).substr(2, 9)
  res.setHeader('X-Request-ID', req.id)
  next()
}

// Response time middleware
const responseTime = (req, res, next) => {
  const start = Date.now()
  
  res.on('finish', () => {
    const duration = Date.now() - start
    res.setHeader('X-Response-Time', duration)
  })
  
  next()
}

// Agent activity logger
const logAgentActivity = (agentName, activity, data = {}) => {
  const agentLog = {
    timestamp: new Date().toISOString(),
    level: 'info',
    type: 'agent_activity',
    agent: agentName,
    activity,
    data
  }
  
  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log(`🤖 [${agentName}] ${activity}`, data)
  }
  
  // Log to file
  const agentLogStream = fs.createWriteStream(
    path.join(logsDir, 'agents.log'),
    { flags: 'a' }
  )
  agentLogStream.write(JSON.stringify(agentLog) + '\n')
}

// Startup generation logger
const logStartupGeneration = (idea, result, processingTime) => {
  const startupLog = {
    timestamp: new Date().toISOString(),
    level: 'info',
    type: 'startup_generation',
    idea: idea.substring(0, 100), // Truncate for privacy
    startupName: result.name,
    processingTime,
    techStack: result.techStack,
    features: result.features.length
  }
  
  const startupLogStream = fs.createWriteStream(
    path.join(logsDir, 'startups.log'),
    { flags: 'a' }
  )
  startupLogStream.write(JSON.stringify(startupLog) + '\n')
}

// Performance metrics logger
const logPerformanceMetrics = () => {
  const metrics = {
    timestamp: new Date().toISOString(),
    level: 'info',
    type: 'performance_metrics',
    memory: process.memoryUsage(),
    uptime: process.uptime(),
    cpuUsage: process.cpuUsage()
  }
  
  const metricsLogStream = fs.createWriteStream(
    path.join(logsDir, 'metrics.log'),
    { flags: 'a' }
  )
  metricsLogStream.write(JSON.stringify(metrics) + '\n')
}

// Log performance metrics every 5 minutes
setInterval(logPerformanceMetrics, 5 * 60 * 1000)

module.exports = {
  // Morgan middleware configurations
  accessLogger: process.env.NODE_ENV === 'production' 
    ? morgan(prodFormat, { stream: accessLogStream })
    : morgan(devFormat),
  
  jsonLogger: morgan(jsonFormat, { stream: accessLogStream }),
  
  // Custom middleware
  requestId,
  responseTime,
  errorLogger,
  
  // Utility functions
  logAgentActivity,
  logStartupGeneration,
  logPerformanceMetrics
}