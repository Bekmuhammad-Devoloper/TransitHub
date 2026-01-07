import { Router } from 'express';
import { driversController } from './drivers.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { guardMiddleware } from '../../middlewares/guard.middleware.js';

const driversRouter = Router();

/**
 * @swagger
 * /drivers:
 *   post:
 *     summary: Create a new driver
 *     tags: [Drivers]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - license_number
 *               - license_expiry
 *             properties:
 *               user_id:
 *                 type: string
 *                 format: uuid
 *                 description: User UUID
 *                 example: "d46d37c2-f999-48d3-a57f-1765ebcfb870"
 *               license_number:
 *                 type: string
 *                 example: "LS1262524"
 *               license_category:
 *                 type: string
 *                 example: "B"
 *                 default: "B"
 *               license_expiry:
 *                 type: string
 *                 format: date
 *                 example: "2025-12-19"
 *               experience_years:
 *                 type: integer
 *                 default: 0
 *                 example: 2
 *               raiting:
 *                 type: number
 *                 format: float
 *                 minimum: 0
 *                 maximum: 5
 *                 default: 0
 *               current_status:
 *                 type: string
 *                 enum: [available, off_duty, on_trip]
 *                 default: available
 *               assigned_vehicle_id:
 *                 type: integer
 *                 nullable: true
 *                 example: 1
 *     responses:
 *       201:
 *         description: Driver created successfully
 *       400:
 *         description: Invalid input data
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       404:
 *         description: User not found
 */

driversRouter.post('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    driversController.create.bind(driversController)
);

/**
 * @swagger
 * /drivers:
 *   get:
 *     summary: Get all drivers
 *     tags: [Drivers]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of drivers
 */
driversRouter.get('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    driversController.getAll.bind(driversController)
);

/**
 * @swagger
 * /drivers/available/list:
 *   get:
 *     summary: Get available drivers
 *     tags: [Drivers]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of available drivers
 */
driversRouter.get('/available/list',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    driversController.getAvailableDrivers.bind(driversController)
);

/**
 * @swagger
 * /drivers/user/{userId}/status:
 *   get:
 *     operationId: getDriverStatusByUserId
 *     summary: Get driver status by user ID
 *     tags: [Drivers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: User ID (UUID format)
 *         example: "d46d37c2-f999-48d3-a57f-1765ebcfb870"
 *     responses:
 *       200:
 *         description: Driver status retrieved successfully
 *       404:
 *         description: Driver not found for this user
 */
driversRouter.get('/user/:userId/status',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver').bind(guardMiddleware),
    driversController.getDriverStatusByUserId.bind(driversController)
);

/**
 * @swagger
 * /drivers/{id}:
 *   get:
 *     operationId: getDriverById
 *     summary: Get driver by driver ID (UUID)
 *     tags: [Drivers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Driver ID (UUID format)
 *         example: "1bbc83de-2a65-4250-af97-f6c33444f567"
 *     responses:
 *       200:
 *         description: Driver details
 *       404:
 *         $ref: '#/components/responses/NotFoundError'
 */
driversRouter.get('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    driversController.getById.bind(driversController)
);

/**
 * @swagger
 * /drivers/{id}:
 *   put:
 *     operationId: updateDriver
 *     summary: Update driver
 *     tags: [Drivers]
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
 *     responses:
 *       200:
 *         description: Driver updated successfully
 */
driversRouter.put('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver').bind(guardMiddleware),
    driversController.update.bind(driversController)
);

/**
 * @swagger
 * /drivers/{id}/status:
 *   put:
 *     operationId: updateDriverStatus
 *     summary: Update driver status by driver ID
 *     tags: [Drivers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Driver ID (UUID format)
 *         example: "1bbc83de-2a65-4250-af97-f6c33444f567"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [available, busy, off_duty]
 *     responses:
 *       200:
 *         description: Driver status updated
 */
driversRouter.put('/:id/status',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    driversController.updateDriverStatus.bind(driversController)
);

/**
 * @swagger
 * /drivers/{id}:
 *   delete:
 *     operationId: deleteDriver
 *     summary: Delete driver
 *     tags: [Drivers]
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
 *         description: Driver deleted successfully
 */
driversRouter.delete('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    driversController.delete.bind(driversController)
);

/**
 * @swagger
 * /drivers/{vehicleId}/assigned-vehicle:
 *   get:
 *     operationId: getDriversByAssignedVehicle
 *     summary: Get drivers by assigned vehicle
 *     tags: [Drivers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: vehicleId
 *         required: true
 *         schema:
 *           oneOf:
 *             - type: integer
 *             - type: string
 *               format: uuid
 *         description: Vehicle ID (can be integer or UUID)
 *         example: 1
 *     responses:
 *       200:
 *         description: List of drivers assigned to vehicle
 */
driversRouter.get('/:vehicleId/assigned-vehicle',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    driversController.getDriversByAssignedVehicle.bind(driversController)
);

export { driversRouter };