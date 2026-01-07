import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'transithub',
    password: '2006',
    port: 2006,
});

async function fixOrdersTable() {
    const client = await pool.connect();
    try {
        console.log('🔧 Fixing orders table...');
        
        // Drop the INTEGER column and add UUID column
        await client.query(`
            ALTER TABLE orders DROP COLUMN IF EXISTS assigned_vehicle_id;
        `);
        console.log('✅ Dropped old assigned_vehicle_id column');
        
        await client.query(`
            ALTER TABLE orders ADD COLUMN assigned_vehicle_id UUID REFERENCES vehicles(id) ON DELETE SET NULL;
        `);
        console.log('✅ Added new assigned_vehicle_id UUID column');
        
        // Create index
        await client.query(`
            CREATE INDEX IF NOT EXISTS idx_orders_vehicle_id ON orders(assigned_vehicle_id);
        `);
        console.log('✅ Created index on assigned_vehicle_id');
        
        console.log('🎉 Orders table fixed successfully!');
    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        client.release();
        await pool.end();
    }
}

fixOrdersTable();
