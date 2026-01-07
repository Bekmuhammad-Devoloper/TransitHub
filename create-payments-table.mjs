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

async function createPaymentsTable() {
    const client = await pool.connect();
    try {
        console.log('Creating payments table...');
        
        await client.query(`
            CREATE TABLE IF NOT EXISTS payments (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                order_id UUID NOT NULL,
                client_id UUID NOT NULL,
                amount NUMERIC(12,2) NOT NULL,
                payment_type VARCHAR(50) NOT NULL,
                payment_status VARCHAR(50) NOT NULL,
                payment_date TIMESTAMP NOT NULL,
                invoice_number VARCHAR(100),
                notes TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (order_id) REFERENCES orders(id),
                FOREIGN KEY (client_id) REFERENCES clients(id)
            );
        `);
        
        console.log('✅ Payments table created successfully!');
        
        // Check if table exists
        const result = await client.query(`
            SELECT table_name FROM information_schema.tables 
            WHERE table_schema = 'public' AND table_name = 'payments';
        `);
        
        if (result.rows.length > 0) {
            console.log('✅ Verified: payments table exists');
        } else {
            console.log('❌ Table not found after creation');
        }
        
    } catch (error) {
        console.error('Error creating payments table:', error.message);
    } finally {
        client.release();
        await pool.end();
    }
}

createPaymentsTable();
