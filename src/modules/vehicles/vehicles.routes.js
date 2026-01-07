import { Router } from 'express';
import { vehiclesController } from './vehicles.controller.js';
import { guardMiddleware } from '../../middlewares/guard.middleware.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';

const vehiclesRouter = Router();

/**
 * @swagger
 * /vehicles:
 *   post:
 *     operationId: createVehicle
 *     summary: Create a new vehicle
 *     tags: [Vehicles]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - vehicle_number
 *               - vehicle_type
 *               - brand
 *               - model
 *               - year
 *               - capacity
 *               - fuel_type
 *             properties:
 *               vehicle_number:
 *                 type: string
 *                 example: "01A777AA"
 *               vehicle_type:
 *                 type: string
 *                 enum: [bus, truck, van, car]
 *                 example: "bus"
 *               brand:
 *                 type: string
 *                 example: "Mercedes-Benz"
 *               model:
 *                 type: string
 *                 example: "Sprinter"
 *               year:
 *                 type: integer
 *                 example: 2023
 *               capacity:
 *                 type: integer
 *                 example: 20
 *               status:
 *                 type: string
 *                 enum: [available, busy, maintenance]
 *                 default: available
 *               fuel_type:
 *                 type: string
 *                 enum: [diesel, petrol, electric, hybrid]
 *                 example: "diesel"
 *               current_driver_id:
 *                 type: string
 *                 format: uuid
 *                 nullable: true
 *                 example: "1bbc83de-2a65-4250-af97-f6c33444f567"
 *     responses:
 *       201:
 *         description: Vehicle created successfully
 */
vehiclesRouter.post('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    vehiclesController.create.bind(vehiclesController)
)

/**
 * @swagger
 * /vehicles:
 *   get:
 *     operationId: getAllVehicles
 *     summary: Get all vehicles
 *     tags: [Vehicles]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of vehicles
 */
vehiclesRouter.get('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver', 'client').bind(guardMiddleware),
    vehiclesController.getAll.bind(vehiclesController)
);

/**
 * @swagger
 * /vehicles/available:
 *   get:
 *     operationId: getAvailableVehicles
 *     summary: Get available vehicles
 *     tags: [Vehicles]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of available vehicles
 */
vehiclesRouter.get('/available',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver', 'client').bind(guardMiddleware),
    vehiclesController.getAvailableVehicles.bind(vehiclesController)
);

/**
 * @swagger
 * /vehicles/search:
 *   get:
 *     operationId: searchVehicles
 *     summary: Search vehicles
 *     tags: [Vehicles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Search results
 */
vehiclesRouter.get('/search',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver', 'client').bind(guardMiddleware),
    vehiclesController.search.bind(vehiclesController)
);

/**
 * @swagger
 * /vehicles/driver/{driver_id}:
 *   get:
 *     operationId: getVehiclesByDriverId
 *     summary: Get vehicles by driver ID (UUID)
 *     tags: [Vehicles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: driver_id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: "1bbc83de-2a65-4250-af97-f6c33444f567"
 *     responses:
 *       200:
 *         description: List of vehicles
 */
vehiclesRouter.get('/driver/:driver_id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver').bind(guardMiddleware),
    vehiclesController.findByDriverId.bind(vehiclesController)
);

/**
 * @swagger
 * /vehicles/{id}:
 *   get:
 *     operationId: getVehicleById
 *     summary: Get vehicle by ID (UUID)
 *     tags: [Vehicles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: "1fcb3076-4d2d-49b5-949f-9f42d5734391"
 *     responses:
 *       200:
 *         description: Vehicle details
 */
vehiclesRouter.get('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver', 'client').bind(guardMiddleware),
    vehiclesController.getById.bind(vehiclesController)
);

/**
 * @swagger
 * /vehicles/{id}:
 *   patch:
 *     operationId: updateVehicle
 *     summary: Update vehicle
 *     tags: [Vehicles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: "1fcb3076-4d2d-49b5-949f-9f42d5734391"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               vehicle_number:
 *                 type: string
 *                 example: "01A777AA"
 *               vehicle_type:
 *                 type: string
 *                 enum: [bus, truck, van, car]
 *                 example: "bus"
 *               brand:
 *                 type: string
 *                 example: "Mercedes-Benz"
 *               model:
 *                 type: string
 *                 example: "Sprinter"
 *               year:
 *                 type: integer
 *                 example: 2023
 *               capacity:
 *                 type: integer
 *                 example: 20
 *               status:
 *                 type: string
 *                 enum: [available, busy, maintenance]
 *                 example: "available"
 *               fuel_type:
 *                 type: string
 *                 enum: [diesel, petrol, electric, hybrid]
 *                 example: "diesel"
 *               current_driver_id:
 *                 type: string
 *                 format: uuid
 *                 nullable: true
 *                 example: "1bbc83de-2a65-4250-af97-f6c33444f567"
 *     responses:
 *       200:
 *         description: Vehicle updated
 */
vehiclesRouter.patch('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    vehiclesController.update.bind(vehiclesController)
);

/**
 * @swagger
 * /vehicles/{id}/status:
 *   patch:
 *     operationId: updateVehicleStatus
 *     summary: Update vehicle status
 *     tags: [Vehicles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: "1fcb3076-4d2d-49b5-949f-9f42d5734391"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [available, busy, maintenance]
 *     responses:
 *       200:
 *         description: Status updated
 */
vehiclesRouter.patch('/:id/status',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    vehiclesController.updateStatus.bind(vehiclesController)
);

/**
 * @swagger
 * /vehicles/{id}:
 *   delete:
 *     operationId: deleteVehicle
 *     summary: Delete vehicle
 *     tags: [Vehicles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: "1fcb3076-4d2d-49b5-949f-9f42d5734391"
 *     responses:
 *       200:
 *         description: Vehicle deleted
 */
vehiclesRouter.delete('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin').bind(guardMiddleware),
    vehiclesController.delete.bind(vehiclesController)
);

export { vehiclesRouter };