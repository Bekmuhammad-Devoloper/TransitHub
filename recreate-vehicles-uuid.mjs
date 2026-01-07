import pg from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const { Pool } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'transithub',
    password: '2006',
    port: 2006,
});

async function recreateVehiclesTable() {
    try {
        console.log('🚀 Recreating vehicles table with UUID...\n');
        
        // Drop existing table
        console.log('🗑️  Dropping old vehicles table...');
        await pool.query('DROP TABLE IF EXISTS vehicles CASCADE');
        console.log('✅ Old table dropped\n');
        
        // Read SQL file
        const sqlFilePath = path.join(__dirname, 'database', 'create-vehicles-table.sql');
        const sql = fs.readFileSync(sqlFilePath, 'utf8');
        
        console.log('📄 Executing SQL script...');
        await pool.query(sql);
        
        console.log('✅ Vehicles table created with UUID!\n');
        
        // Get a driver ID for sample data
        const driverResult = await pool.query('SELECT id FROM drivers LIMIT 1');
        const driverId = driverResult.rows.length > 0 ? driverResult.rows[0].id : null;
        
        // Insert sample data with UUID
        console.log('📝 Inserting sample vehicles...');
        const sampleVehicles = [
            {
                vehicle_number: '01A777AA',
                vehicle_type: 'bus',
                brand: 'Mercedes-Benz',
                model: 'Sprinter',
                year: 2023,
                capacity: 20,
                status: 'available',
                fuel_type: 'diesel',
                current_driver_id: driverId
            },
            {
                vehicle_number: '01B888BB',
                vehicle_type: 'truck',
                brand: 'Volvo',
                model: 'FH16',
                year: 2022,
                capacity: 25,
                status: 'available',
                fuel_type: 'diesel',
                current_driver_id: driverId
            },
            {
                vehicle_number: '01C999CC',
                vehicle_type: 'van',
                brand: 'Ford',
                model: 'Transit',
                year: 2021,
                capacity: 12,
                status: 'busy',
                fuel_type: 'petrol',
                current_driver_id: driverId
            },
            {
                vehicle_number: '01D111DD',
                vehicle_type: 'car',
                brand: 'Toyota',
                model: 'Camry',
                year: 2024,
                capacity: 5,
                status: 'available',
                fuel_type: 'hybrid',
                current_driver_id: null
            }
        ];

        for (const vehicle of sampleVehicles) {
            const result = await pool.query(
                `INSERT INTO vehicles (vehicle_number, vehicle_type, brand, model, year, capacity, status, fuel_type, current_driver_id)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
                 RETURNING id, vehicle_number, brand, model`,
                [
                    vehicle.vehicle_number,
                    vehicle.vehicle_type,
                    vehicle.brand,
                    vehicle.model,
                    vehicle.year,
                    vehicle.capacity,
                    vehicle.status,
                    vehicle.fuel_type,
                    vehicle.current_driver_id
                ]
            );
            console.log(`   ✓ Added: ${result.rows[0].vehicle_number} - ${result.rows[0].brand} ${result.rows[0].model} (ID: ${result.rows[0].id})`);
        }
        
        // Verify table structure
        const columns = await pool.query(`
            SELECT column_name, data_type, is_nullable, column_default
            FROM information_schema.columns
            WHERE table_name = 'vehicles'
            ORDER BY ordinal_position
        `);
        
        console.log('\n📋 Vehicles table structure:');
        columns.rows.forEach(row => {
            console.log(`   - ${row.column_name}: ${row.data_type} ${row.is_nullable === 'NO' ? 'NOT NULL' : ''}`);
        });

        // Show sample data
        const vehicles = await pool.query('SELECT id, vehicle_number, brand, model, year, status FROM vehicles ORDER BY created_at');
        console.log('\n🚗 Sample vehicles (' + vehicles.rows.length + '):');
        vehicles.rows.forEach(v => {
            console.log(`   ${v.vehicle_number} - ${v.brand} ${v.model} (${v.year}) - ${v.status}`);
            console.log(`   UUID: ${v.id}`);
        });
        
        await pool.end();
        console.log('\n✅ Done!');
    } catch (error) {
        console.error('❌ Error:', error.message);
        await pool.end();
        process.exit(1);
    }
}

recreateVehiclesTable();
