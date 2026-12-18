
import { pool } from '../src/config/database.js';

async function testConnection() {
    try {
        console.log('Testing CareerBridge database connection...');

        const result = await pool.query('SELECT 1 AS connection_test');

        console.log('Database connection successful!');
        console.log('Query result:', result.rows[0]);

    } catch (error) {
        console.error('Database connection failed:');
        console.error(error.message);

        process.exitCode = 1;

    } finally {
        await pool.end();
    }
}

testConnection();
