// MongoDB initialization script for NeuroWeave
db = db.getSiblingDB('neuroweave');

// Create collections
db.createCollection('startups');
db.createCollection('users');
db.createCollection('agents');

// Insert sample data
db.startups.insertMany([
  {
    _id: ObjectId(),
    name: "MindfulAI",
    tagline: "Your AI-powered mental wellness companion",
    originalIdea: "AI-powered mental health companion",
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
    createdAt: new Date(),
    status: "generated"
  }
]);

// Create indexes for performance
db.startups.createIndex({ "name": 1 });
db.startups.createIndex({ "createdAt": -1 });
db.users.createIndex({ "email": 1 }, { unique: true });

print("NeuroWeave database initialized successfully!");