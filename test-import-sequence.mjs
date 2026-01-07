console.log('1. Importing users...');
const { usersRouter } = await import('./src/modules/users/users.routes.js');
console.log('✅ Users imported:', typeof usersRouter);

console.log('2. Importing vehicles...');
const { vehiclesRouter } = await import('./src/modules/vehicles/vehicles.routes.js');
console.log('✅ Vehicles imported:', typeof vehiclesRouter);

console.log('3. Importing auth...');
const { authRouter } = await import('./src/modules/auth/auth.routes.js');
console.log('✅ Auth imported:', typeof authRouter);

console.log('4. Importing drivers...');
try {
  const { driversRouter } = await import('./src/modules/drivers/drivers.routes.js');
  console.log('✅ Drivers imported:', typeof driversRouter);
} catch (error) {
  console.log('❌ DRIVERS IMPORT FAILED!');
  console.log('Error:', error.message);
  console.log('Stack:', error.stack);
}

console.log('5. Importing clients...');
try {
  const { clientsRouter } = await import('./src/modules/clients/clients.routes.js');
  console.log('✅ Clients imported:', typeof clientsRouter);
} catch (error) {
  console.log('❌ CLIENTS IMPORT FAILED!');
  console.log('Error:', error.message);
}
