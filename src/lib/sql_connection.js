import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

console.log('🔧 Database config:', {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    portParsed: parseInt(process.env.DB_PORT)
});

const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'transithub',
    password: process.env.DB_PASSWORD || '2006',
    port: parseInt(process.env.DB_PORT) || 5432,
})

class BaseRepository{
    async multiple(query, ...params) {
        const connection = await pool.connect();
        try {
            const { rows } = await connection.query(query, params);
            return rows;
        } catch (error) {
            throw new Error(error);
        } finally {
            connection.release();
        }
    }
    async single(query, ...params) {
        const connection = await pool.connect();
        try {
            const { rows } = await connection.query(query, params);
            return rows[0];
        } catch (error) {
            throw new Error(error);
        } finally {
            connection.release();
        }
    }
}

export { BaseRepository };