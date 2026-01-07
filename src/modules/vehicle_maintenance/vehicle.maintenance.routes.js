import { Router } from "express";
import { vehicleMaintenanceController } from "./vehicle.maintenance.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { guardMiddleware } from "../../middlewares/guard.middleware.js";

const vehicleMaintenanceRouter = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     VehicleMaintenance:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         vehicle_id:
 *           type: string
 *           format: uuid
 *           example: "1fcb3076-4d2d-49b5-949f-9f42d5734391"
 *         maintenance_type:
 *           type: string
 *           example: "Oil Change"
 *         maintenance_date:
 *           type: string
 *           format: date
 *           example: "2025-12-20"
 *         next_maintenance_date:
 *           type: string
 *           format: date
 *           example: "2026-01-20"
 *         mileage:
 *           type: integer
 *           example: 50000
 *         cost:
 *           type: number
 *           format: float
 *           example: 150.50
 *         service_provider:
 *           type: string
 *           example: "AutoService Plus"
 *         description:
 *           type: string
 *           example: "Regular maintenance service"
 *         status:
 *           type: string
 *           enum: [completed, pending, in_progress]
 *           example: "completed"
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 *     CreateVehicleMaintenance:
 *       type: object
 *       required:
 *         - vehicle_id
 *         - maintenance_type
 *         - maintenance_date
 *         - mileage
 *         - cost
 *       properties:
 *         vehicle_id:
 *           type: string
 *           format: uuid
 *           description: Vehicle UUID
 *           example: "1fcb3076-4d2d-49b5-949f-9f42d5734391"
 *         maintenance_type:
 *           type: string
 *           maxLength: 100
 *           description: Type of maintenance
 *           example: "Oil Change"
 *         maintenance_date:
 *           type: string
 *           format: date
 *           description: Date when maintenance was performed
 *           example: "2025-12-20"
 *         next_maintenance_date:
 *           type: string
 *           format: date
 *           description: Date for next scheduled maintenance
 *           example: "2026-01-20"
 *         mileage:
 *           type: integer
 *           minimum: 0
 *           description: Vehicle mileage at maintenance time
 *           example: 50000
 *         cost:
 *           type: number
 *           format: float
 *           minimum: 0
 *           description: Cost of maintenance
 *           example: 150.50
 *         service_provider:
 *           type: string
 *           maxLength: 255
 *           description: Name of service provider
 *           example: "AutoService Plus"
 *         description:
 *           type: string
 *           description: Additional notes about maintenance
 *           example: "Regular maintenance service"
 *         status:
 *           type: string
 *           enum: [completed, pending, in_progress]
 *           default: pending
 *           description: Current status of maintenance
 *           example: "pending"
 *     UpdateVehicleMaintenance:
 *       type: object
 *       minProperties: 1
 *       properties:
 *         vehicle_id:
 *           type: string
 *           format: uuid
 *           description: Vehicle UUID
 *           example: "1fcb3076-4d2d-49b5-949f-9f42d5734391"
 *         maintenance_type:
 *           type: string
 *           maxLength: 100
 *           description: Type of maintenance
 *           example: "Tire Rotation"
 *         maintenance_date:
 *           type: string
 *           format: date
 *           description: Date when maintenance was performed
 *           example: "2025-12-25"
 *         next_maintenance_date:
 *           type: string
 *           format: date
 *           description: Date for next scheduled maintenance
 *           example: "2026-02-25"
 *         mileage:
 *           type: integer
 *           minimum: 0
 *           description: Vehicle mileage at maintenance time
 *           example: 52000
 *         cost:
 *           type: number
 *           format: float
 *           minimum: 0
 *           description: Cost of maintenance
 *           example: 75.00
 *         service_provider:
 *           type: string
 *           maxLength: 255
 *           description: Name of service provider
 *           example: "Quick Tire Shop"
 *         description:
 *           type: string
 *           description: Additional notes about maintenance
 *           example: "All four tires rotated"
 *         status:
 *           type: string
 *           enum: [completed, pending, in_progress]
 *           description: Current status of maintenance
 *           example: "completed"
 */

/**
 * @swagger
 * /vehicle-maintenance:
 *   post:
 *     summary: Create a new vehicle maintenance record
 *     tags: [Vehicle Maintenance]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateVehicleMaintenance'
 *     responses:
 *       201:
 *         description: Maintenance record created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 201
 *                 message:
 *                   type: string
 *                   example: "Vehicle maintenance record created successfully"
 *                 data:
 *                   $ref: '#/components/schemas/VehicleMaintenance'
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - insufficient permissions
 */
vehicleMaintenanceRouter.post('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'mechanic').bind(guardMiddleware),
    vehicleMaintenanceController.create.bind(vehicleMaintenanceController)
);

/**
 * @swagger
 * /vehicle-maintenance:
 *   get:
 *     summary: Get all maintenance records
 *     tags: [Vehicle Maintenance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all maintenance records
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Vehicle maintenance records retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/VehicleMaintenance'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - insufficient permissions
 */
vehicleMaintenanceRouter.get('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'mechanic').bind(guardMiddleware),
    vehicleMaintenanceController.getAll.bind(vehicleMaintenanceController)
);

/**
 * @swagger
 * /vehicle-maintenance/upcoming/list:
 *   get:
 *     summary: Get upcoming maintenance records
 *     tags: [Vehicle Maintenance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: days
 *         schema:
 *           type: integer
 *           default: 30
 *         description: Number of days to look ahead for upcoming maintenance
 *     responses:
 *       200:
 *         description: List of upcoming maintenance records
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Upcoming vehicle maintenance records for next 30 days retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/VehicleMaintenance'
 *       400:
 *         description: Invalid days parameter
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - insufficient permissions
 */
vehicleMaintenanceRouter.get('/upcoming/list',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'mechanic').bind(guardMiddleware),
    vehicleMaintenanceController.upcoming.bind(vehicleMaintenanceController)
);

/**
 * @swagger
 * /vehicle-maintenance/due-soon/list:
 *   get:
 *     summary: Get maintenance records due soon
 *     tags: [Vehicle Maintenance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: days
 *         schema:
 *           type: integer
 *           default: 7
 *         description: Number of days to check for due maintenance (default 7)
 *     responses:
 *       200:
 *         description: List of maintenance records due soon
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Maintenance records due in next 7 days retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/VehicleMaintenance'
 *       400:
 *         description: Invalid days parameter
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - insufficient permissions
 */
vehicleMaintenanceRouter.get('/due-soon/list',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'mechanic').bind(guardMiddleware),
    vehicleMaintenanceController.getDueSoon.bind(vehicleMaintenanceController)
);

/**
 * @swagger
 * /vehicle-maintenance/overdue/list:
 *   get:
 *     summary: Get overdue maintenance records
 *     tags: [Vehicle Maintenance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of overdue maintenance records
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Overdue vehicle maintenance records retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/VehicleMaintenance'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - insufficient permissions
 */
vehicleMaintenanceRouter.get('/overdue/list',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'mechanic').bind(guardMiddleware),
    vehicleMaintenanceController.getOverdue.bind(vehicleMaintenanceController)
);

/**
 * @swagger
 * /vehicle-maintenance/by-vehicle/{vehicleId}:
 *   get:
 *     summary: Get maintenance records by vehicle ID
 *     tags: [Vehicle Maintenance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: vehicleId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: UUID of the vehicle
 *         example: "1fcb3076-4d2d-49b5-949f-9f42d5734391"
 *     responses:
 *       200:
 *         description: List of maintenance records for the specified vehicle
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Vehicle maintenance records for vehicle retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/VehicleMaintenance'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - insufficient permissions
 */
vehicleMaintenanceRouter.get('/by-vehicle/:vehicleId',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'mechanic').bind(guardMiddleware),
    vehicleMaintenanceController.getByVehicleId.bind(vehicleMaintenanceController)
);

/**
 * @swagger
 * /vehicle-maintenance/{id}:
 *   get:
 *     summary: Get maintenance record by ID
 *     tags: [Vehicle Maintenance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Maintenance record ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Maintenance record details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Vehicle maintenance record retrieved successfully"
 *                 data:
 *                   $ref: '#/components/schemas/VehicleMaintenance'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - insufficient permissions
 *       404:
 *         description: Maintenance record not found
 */
vehicleMaintenanceRouter.get('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'mechanic').bind(guardMiddleware),
    vehicleMaintenanceController.getById.bind(vehicleMaintenanceController)
);

/**
 * @swagger
 * /vehicle-maintenance/{id}:
 *   put:
 *     summary: Update maintenance record
 *     tags: [Vehicle Maintenance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Maintenance record ID
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateVehicleMaintenance'
 *     responses:
 *       200:
 *         description: Maintenance record updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Vehicle maintenance record updated successfully"
 *                 data:
 *                   $ref: '#/components/schemas/VehicleMaintenance'
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - insufficient permissions
 *       404:
 *         description: Maintenance record not found
 */
vehicleMaintenanceRouter.put('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'mechanic').bind(guardMiddleware),
    vehicleMaintenanceController.update.bind(vehicleMaintenanceController)
);

/**
 * @swagger
 * /vehicle-maintenance/{id}:
 *   delete:
 *     summary: Delete maintenance record
 *     tags: [Vehicle Maintenance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Maintenance record ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Maintenance record deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Vehicle maintenance record deleted successfully"
 *                 data:
 *                   $ref: '#/components/schemas/VehicleMaintenance'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - insufficient permissions
 *       404:
 *         description: Maintenance record not found
 */
vehicleMaintenanceRouter.delete('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'mechanic').bind(guardMiddleware),
    vehicleMaintenanceController.delete.bind(vehicleMaintenanceController)
);

export { vehicleMaintenanceRouter };