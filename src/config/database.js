
import pg from 'pg';
import { env } from './env.js';

const { Pool } = pg;

// Create a PostgreSQL connection pool
export const pool = new Pool({
    connectionString: env.DATABASE_URL,

    // Maximum number of simultaneous connections
    max: 10,

    // Close idle connections after 30 seconds
    idleTimeoutMillis: 30000,

    // Wait up to 5 seconds for a connection
    connectionTimeoutMillis: 5000
});

// Handle unexpected connection errors
pool.on('error', function (error) {
    console.error('Unexpected PostgreSQL pool error:', error);
});
