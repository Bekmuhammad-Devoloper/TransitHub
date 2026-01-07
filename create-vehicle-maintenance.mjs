import pg from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const { Pool } = pg;

const pool = new Pool({
    host: 'localhost',
    port: 2006,
    user: 'postgres',
    password: '2006',
    database: 'transithub'
});

async function createVehicleMaintenanceTable() {
    try {
        console.log('📦 Creating vehicle_maintenance table...');
        
        // Read SQL file
        const sqlPath = path.join(__dirname, 'database', 'create-vehicle-maintenance-table.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');
        
        // Execute SQL
        await pool.query(sql);
        
        console.log('✅ vehicle_maintenance table created successfully!');
        
        // Verify table
        const result = await pool.query(`
            SELECT COUNT(*) as count 
            FROM vehicle_maintenance
        `);
        
        console.log(`📊 Total maintenance records: ${result.rows[0].count}`);
        
    } catch (error) {
        console.error('❌ Error creating table:', error.message);
        throw error;
    } finally {
        await pool.end();
    }
}

createVehicleMaintenanceTable();
