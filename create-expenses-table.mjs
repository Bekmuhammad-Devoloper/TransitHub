import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new pg.Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'transithub',
    password: process.env.DB_PASSWORD || '2006',
    port: parseInt(process.env.DB_PORT) || 5432,
});

async function createExpensesTable() {
    const client = await pool.connect();
    try {
        // Create expenses table
        await client.query(`
            CREATE TABLE IF NOT EXISTS expenses (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                vehicle_id UUID,
                route_id UUID,
                expense_type VARCHAR(50) NOT NULL,
                amount DECIMAL(10,2) NOT NULL,
                expense_date TIMESTAMP NOT NULL,
                description TEXT,
                receipt_image TEXT,
                created_by UUID,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('✅ Expenses table created successfully!');
    } catch (error) {
        console.error('❌ Error creating expenses table:', error.message);
    } finally {
        client.release();
        await pool.end();
    }
}

createExpensesTable();
