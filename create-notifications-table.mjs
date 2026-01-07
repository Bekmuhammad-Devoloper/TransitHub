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

async function createNotificationsTable() {
    const client = await pool.connect();
    try {
        await client.query(`
            CREATE TABLE IF NOT EXISTS notifications (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                user_id UUID REFERENCES users(id) ON DELETE CASCADE,
                notification_type VARCHAR(50) NOT NULL,
                title VARCHAR(100) NOT NULL,
                message VARCHAR(500) NOT NULL,
                is_read BOOLEAN DEFAULT false,
                related_id UUID,
                related_type VARCHAR(50) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('✅ Notifications table created successfully!');
    } catch (error) {
        console.error('❌ Error creating notifications table:', error.message);
    } finally {
        client.release();
        await pool.end();
    }
}

createNotificationsTable();
