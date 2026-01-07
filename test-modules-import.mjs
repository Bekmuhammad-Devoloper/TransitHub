// Test modulesRouter import
console.log('Testing modulesRouter import...\n');

try {
    const { modulesRouter } = await import('./src/modules/modules.routes.js');
    console.log('✅ modulesRouter imported successfully');
    console.log('   Type:', typeof modulesRouter);
    console.log('   Stack length:', modulesRouter.stack?.length);
    
    if (modulesRouter.stack) {
        console.log('\n   Sub-routers in modulesRouter:');
        modulesRouter.stack.forEach((layer, i) => {
            if (layer.name === 'router') {
                const path = layer.regexp.source
                    .replace('\\/?', '')
                    .replace('(?=\\/|$)', '')
                    .replace('^\\', '')
                    .replace(/\\\//g, '/');
                console.log(`   ${i + 1}. ${path} (${layer.handle.stack?.length || 0} routes)`);
            }
        });
    }
} catch (error) {
    console.log('❌ Failed to import modulesRouter');
    console.log('   Error:', error.message);
    console.log('   Stack:', error.stack);
}
