import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'transithub',
    password: process.env.DB_PASSWORD || '2006',
    port: parseInt(process.env.DB_PORT) || 5432
});

async function checkPayments() {
    const client = await pool.connect();
    try {
        console.log('=== PAYMENTS ===');
        const payments = await client.query('SELECT id, order_id, client_id, amount, payment_status FROM payments LIMIT 5;');
        if (payments.rows.length > 0) {
            payments.rows.forEach(row => console.log(row));
        } else {
            console.log('No payments found! You need to create a payment first.');
        }
        
    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        client.release();
        await pool.end();
    }
}

checkPayments();
