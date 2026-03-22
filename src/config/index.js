require('dotenv').config();

const config = {
  // Server Configuration
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // Database Configuration (if using database)
  // DB_HOST: process.env.DB_HOST || 'localhost',
  // DB_PORT: process.env.DB_PORT || 5432,
  // DB_NAME: process.env.DB_NAME || 'retail_db',
  // DB_USER: process.env.DB_USER || 'root',
  // DB_PASSWORD: process.env.DB_PASSWORD || 'password',
  
  // API Configuration
  API_VERSION: process.env.API_VERSION || 'v1',
  API_BASE_URL: process.env.API_BASE_URL || 'http://localhost:3000/api',
  
  // JWT Configuration (if using authentication)
  JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  JWT_EXPIRY: process.env.JWT_EXPIRY || '24h',
  
  // Logging
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
};

module.exports = config;
