import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'transithub',
    password: '2006',
    port: 2006
});

async function fixRoutesTable() {
    const client = await pool.connect();
    
    try {
        // Check if routes table exists
        const tableCheck = await client.query(`
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_name = 'routes'
            );
        `);
        
        if (!tableCheck.rows[0].exists) {
            // Create routes table with UUID columns
            console.log('Creating routes table with UUID columns...');
            await client.query(`
                CREATE TABLE routes (
                    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                    order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
                    driver_id UUID REFERENCES drivers(id) ON DELETE SET NULL,
                    vehicle_id UUID REFERENCES vehicles(id) ON DELETE SET NULL,
                    start_time TIMESTAMP NOT NULL,
                    end_time TIMESTAMP NOT NULL,
                    planned_distance DECIMAL(10,2) NOT NULL,
                    actual_distance DECIMAL(10,2),
                    fuel_consumed DECIMAL(10,2),
                    status VARCHAR(50) DEFAULT 'planned',
                    route_points JSONB,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            `);
            console.log('✅ Routes table created successfully!');
        } else {
            // Alter existing columns to UUID
            console.log('Routes table exists. Altering columns to UUID...');
            
            // Drop existing foreign key constraints first
            await client.query(`
                ALTER TABLE routes 
                DROP CONSTRAINT IF EXISTS routes_order_id_fkey,
                DROP CONSTRAINT IF EXISTS routes_driver_id_fkey,
                DROP CONSTRAINT IF EXISTS routes_vehicle_id_fkey;
            `);
            
            // Alter id column
            await client.query(`
                ALTER TABLE routes 
                ALTER COLUMN id DROP DEFAULT,
                ALTER COLUMN id TYPE UUID USING gen_random_uuid(),
                ALTER COLUMN id SET DEFAULT gen_random_uuid();
            `);
            
            // Alter order_id column
            await client.query(`
                ALTER TABLE routes 
                ALTER COLUMN order_id TYPE UUID USING NULL;
            `);
            
            // Alter driver_id column
            await client.query(`
                ALTER TABLE routes 
                ALTER COLUMN driver_id TYPE UUID USING NULL;
            `);
            
            // Alter vehicle_id column
            await client.query(`
                ALTER TABLE routes 
                ALTER COLUMN vehicle_id TYPE UUID USING NULL;
            `);
            
            // Add foreign key constraints back
            await client.query(`
                ALTER TABLE routes 
                ADD CONSTRAINT routes_order_id_fkey FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL,
                ADD CONSTRAINT routes_driver_id_fkey FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL,
                ADD CONSTRAINT routes_vehicle_id_fkey FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE SET NULL;
            `);
            
            console.log('✅ Routes table columns altered to UUID successfully!');
        }
        
        // Show current table structure
        const columns = await client.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'routes'
            ORDER BY ordinal_position;
        `);
        
        console.log('\n📋 Current routes table structure:');
        columns.rows.forEach(col => {
            console.log(`  - ${col.column_name}: ${col.data_type}`);
        });
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        client.release();
        await pool.end();
    }
}

fixRoutesTable();
