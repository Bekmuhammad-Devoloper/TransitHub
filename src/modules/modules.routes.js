import { Router } from 'express';
import { usersRouter } from './users/users.routes.js';
import { vehiclesRouter } from './vehicles/vehicles.routes.js';
import { authRouter } from './auth/auth.routes.js';
import { driversRouter } from './drivers/drivers.routes.js';
import { clientsRouter } from './clients/clients.routes.js';
import { ordersRouter } from './orders/orders.routes.js';
import { routesRouter } from './routes/routes.routes.js';
import { paymentsRouter } from './payments/payments.routes.js';
import { expensesRouter } from './expenses/expenses.routes.js';
import { vehicleMaintenanceRouter } from './vehicle_maintenance/vehicle.maintenance.routes.js';
import { notificationsRouter } from './notifications/notifications.routes.js';
import { reportsRouter } from './reports/reports.routes.js';

const modulesRouter = Router();

modulesRouter.use('/users', usersRouter);
modulesRouter.use('/vehicles', vehiclesRouter);
modulesRouter.use('/drivers', driversRouter);
modulesRouter.use('/auth', authRouter);
modulesRouter.use('/clients', clientsRouter);
modulesRouter.use('/orders', ordersRouter);
modulesRouter.use('/routes', routesRouter);
modulesRouter.use('/payments', paymentsRouter);
modulesRouter.use('/expenses', expensesRouter);
modulesRouter.use('/vehicle-maintenance', vehicleMaintenanceRouter);
modulesRouter.use('/notifications', notificationsRouter);
modulesRouter.use('/reports', reportsRouter);

export { modulesRouter };