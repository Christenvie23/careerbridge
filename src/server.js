
import app from './app.js';
import { env } from './config/env.js';
import { pool } from './config/database.js';

// Start the application
async function startServer() {
    try {
        // Verify database connectivity
        await pool.query('SELECT 1');

        console.log('Database connection established successfully.');

        // Start Express
        const server = app.listen(env.PORT, function () {
            console.log(`CareerBridge API running on port ${env.PORT}`);
            console.log(`Environment: ${env.NODE_ENV}`);
        });

        // Graceful shutdown
        async function shutdown(signal) {
            console.log(`${signal} received. Shutting down CareerBridge...`);

            server.close(async function () {
                try {
                    await pool.end();

                    console.log('Database connections closed.');
                    process.exit(0);

                } catch (error) {
                    console.error('Error during shutdown:', error.message);
                    process.exit(1);
                }
            });
        }

        process.on('SIGINT', function () {
            shutdown('SIGINT');
        });

        process.on('SIGTERM', function () {
            shutdown('SIGTERM');
        });

    } catch (error) {
        console.error('Failed to start CareerBridge:', error.message);

        await pool.end();
        process.exit(1);
    }
}

startServer();
