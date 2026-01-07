import { Router } from 'express';
import { routesController } from './routes.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { guardMiddleware } from '../../middlewares/guard.middleware.js';

const routesRouter = Router();

/**
 * @swagger
 * /routes:
 *   post:
 *     summary: Create a new route
 *     tags: [Routes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Route created
 */
routesRouter.post('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    routesController.create.bind(routesController)
);

/**
 * @swagger
 * /routes:
 *   get:
 *     summary: Get all routes
 *     tags: [Routes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of routes
 */
routesRouter.get('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver', 'client').bind(guardMiddleware),
    routesController.getAll.bind(routesController)
);

/**
 * @swagger
 * /routes/active:
 *   get:
 *     summary: Get active routes
 *     tags: [Routes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of active routes
 */
routesRouter.get('/active',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver').bind(guardMiddleware),
    routesController.active.bind(routesController)
);

/**
 * @swagger
 * /routes/{id}:
 *   get:
 *     summary: Get route by ID
 *     tags: [Routes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Route details
 */
routesRouter.get('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver', 'client').bind(guardMiddleware),
    routesController.getById.bind(routesController)
);

/**
 * @swagger
 * /routes/{id}:
 *   put:
 *     summary: Update route
 *     tags: [Routes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               order_id:
 *                 type: string
 *                 format: uuid
 *               driver_id:
 *                 type: string
 *                 format: uuid
 *               vehicle_id:
 *                 type: string
 *                 format: uuid
 *               start_time:
 *                 type: string
 *                 format: date-time
 *               end_time:
 *                 type: string
 *                 format: date-time
 *               planned_distance:
 *                 type: number
 *               actual_distance:
 *                 type: number
 *               fuel_consumed:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [planned, started, completed, cancelled]
 *               route_points:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     latitude:
 *                       type: number
 *                     longitude:
 *                       type: number
 *           example:
 *             status: "started"
 *             actual_distance: 125.5
 *     responses:
 *       200:
 *         description: Route updated
 */
routesRouter.put('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    routesController.update.bind(routesController)
);

/**
 * @swagger
 * /routes/{id}:
 *   delete:
 *     summary: Delete route
 *     tags: [Routes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Route deleted
 */
routesRouter.delete('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin').bind(guardMiddleware),
    routesController.delete.bind(routesController)
);

/**
 * @swagger
 * /routes/{id}/start:
 *   get:
 *     summary: Start route (sets status to 'started' and records start time)
 *     tags: [Routes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Route ID
 *     responses:
 *       200:
 *         description: Route started successfully
 */
routesRouter.get('/:id/start',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver', 'client').bind(guardMiddleware),
    routesController.start.bind(routesController)
);

/**
 * @swagger
 * /routes/{id}/complete:
 *   get:
 *     summary: Complete route (sets status to 'completed' and records end time)
 *     tags: [Routes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Route ID
 *       - in: query
 *         name: actual_distance
 *         schema:
 *           type: number
 *         description: Actual distance traveled (optional)
 *       - in: query
 *         name: fuel_consumed
 *         schema:
 *           type: number
 *         description: Fuel consumed (optional)
 *     responses:
 *       200:
 *         description: Route completed successfully
 */
routesRouter.get('/:id/complete',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver', 'client').bind(guardMiddleware),
    routesController.complete.bind(routesController)
);

/**
 * @swagger
 * /routes/{id}/tracking:
 *   get:
 *     summary: Track route
 *     tags: [Routes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Route tracking info
 */
routesRouter.get('/:id/tracking',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver', 'client').bind(guardMiddleware),
    routesController.tracking.bind(routesController)
);

export { routesRouter };