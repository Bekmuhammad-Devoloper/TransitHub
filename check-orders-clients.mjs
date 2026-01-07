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

async function checkData() {
    const client = await pool.connect();
    try {
        console.log('=== ORDERS ===');
        const orders = await client.query('SELECT id, status FROM orders LIMIT 5;');
        if (orders.rows.length > 0) {
            orders.rows.forEach(row => console.log(row));
        } else {
            console.log('No orders found!');
        }
        
        console.log('\n=== CLIENTS ===');
        const clients = await client.query('SELECT id, company_name FROM clients LIMIT 5;');
        if (clients.rows.length > 0) {
            clients.rows.forEach(row => console.log(row));
        } else {
            console.log('No clients found!');
        }
        
    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        client.release();
        await pool.end();
    }
}

checkData();
