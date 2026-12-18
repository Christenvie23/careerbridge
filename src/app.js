
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { env } from './config/env.js';

// Create the Express application
const app = express();

// 1. Security headers
app.use(helmet());

// 2. Cross-Origin Resource Sharing
app.use(cors());

// 3. Parse incoming JSON requests
app.use(express.json({ limit: '1mb' }));

// 4. Parse URL-encoded form data
app.use(express.urlencoded({ extended: false, limit: '1mb' }));

// 5. Basic API information
app.get('/', function (req, res) {
    res.status(200).json({
        success: true,
        message: 'Welcome to CareerBridge API',
        environment: env.NODE_ENV
    });
});

// 6. Health check
app.get('/api/health', function (req, res) {
    res.status(200).json({
        success: true,
        message: 'CareerBridge API is running'
    });
});

// 7. Handle unknown routes
app.use(function (req, res) {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Export the application
export default app;
