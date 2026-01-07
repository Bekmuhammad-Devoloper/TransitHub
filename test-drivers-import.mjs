// Test driversRouter import
console.log('Testing driversRouter import...\n');

try {
    const { driversRouter } = await import('./src/modules/drivers/drivers.routes.js');
    console.log('✅ driversRouter imported successfully');
    console.log('   Type:', typeof driversRouter);
    console.log('   Stack length:', driversRouter.stack?.length);
    
    if (driversRouter.stack) {
        console.log('\n   Routes in driversRouter:');
        driversRouter.stack.forEach((layer, i) => {
            if (layer.route) {
                const methods = Object.keys(layer.route.methods).join(', ').toUpperCase();
                console.log(`   ${i + 1}. ${methods} ${layer.route.path}`);
            }
        });
    }
} catch (error) {
    console.log('❌ Failed to import driversRouter');
    console.log('   Error:', error.message);
    console.log('   Stack:', error.stack);
}
