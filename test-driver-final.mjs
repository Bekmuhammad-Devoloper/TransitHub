import fetch from 'node-fetch';

async function testDriverCreate() {
    try {
        // 1. Login
        console.log('1. Logging in...');
        const loginRes = await fetch('http://localhost:7777/api/v1/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'ali.test@example.com',
                password: 'SecurePass123!'
            })
        });
        
        const loginData = await loginRes.json();
        const token = loginData.data.token.accessToken;
        const userId = loginData.data.user.id;
        
        console.log('✅ Logged in');
        console.log('   User ID:', userId);
        console.log('   Token:', token.substring(0, 20) + '...');
        
        // 2. Create driver
        console.log('\n2. Creating driver...');
        const driverBody = {
            user_id: userId,  // String UUID
            license_number: "LS" + Math.floor(Math.random() * 100000000),
            license_category: "B",
            license_expiry: "2025-12-19",
            experience_years: 2,
            assigned_vehicle_id: 1
        };
        
        console.log('   Request body:', JSON.stringify(driverBody, null, 2));
        
        const driverRes = await fetch('http://localhost:7777/api/v1/drivers', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(driverBody)
        });
        
        const driverData = await driverRes.json();
        
        if (driverRes.ok) {
            console.log('\n✅ SUCCESS! Driver created:');
            console.log(JSON.stringify(driverData, null, 2));
        } else {
            console.log('\n❌ FAILED! Response:');
            console.log('   Status:', driverRes.status);
            console.log('   Body:', JSON.stringify(driverData, null, 2));
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

testDriverCreate();
