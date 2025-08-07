// Main application entry point
// This file sets up the Express server and connects all the pieces together

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

// Import our custom modules
const { testConnection } = require('../database/connection');
const memberRoutes = require('./routes/members');

// Create Express application
const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet()); // Adds security headers

// CORS middleware - allows requests from different domains
app.use(cors());

// Body parsing middleware - allows us to read JSON from request body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware (simple)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint - useful for checking if the API is running
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Order Ninja Member API is running',
    timestamp: new Date().toISOString()
  });
});

// API routes - all member-related endpoints start with /members
app.use('/members', memberRoutes);

// 404 handler - catches requests to non-existent endpoints
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    message: `The endpoint ${req.method} ${req.originalUrl} does not exist`,
    availableEndpoints: [
      'GET /health',
      'POST /members',
      'GET /members?phone=XXX'
    ]
  });
});

// Global error handler - catches any errors that occur
app.use((error, req, res, next) => {
  console.error('Global error handler:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

// Start the server
async function startServer() {
  try {
    // Test database connection before starting server
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.error('❌ Cannot start server - database connection failed');
      process.exit(1);
    }

    // Start listening for requests
    app.listen(PORT, () => {
      console.log('🚀 Order Ninja Member API Server Started');
      console.log(`📍 Server running on http://localhost:${PORT}`);
      console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log('📚 Available endpoints:');
      console.log('   GET  /health - Health check');
      console.log('   POST /members - Register new member');
      console.log('   GET  /members?phone=XXX - Look up member by phone');
      console.log('');
      console.log('Ready to accept requests! 🎉');
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 Received SIGTERM, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('🛑 Received SIGINT, shutting down gracefully');
  process.exit(0);
});

// Start the server
startServer();
