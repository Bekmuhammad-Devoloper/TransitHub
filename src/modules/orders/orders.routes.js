import { ordersController } from "./orders.controller.js";
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { guardMiddleware } from '../../middlewares/guard.middleware.js';
import { Router } from 'express';

const ordersRouter = Router();

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Create a new order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - client_id
 *               - pickup_address
 *               - delivery_address
 *             properties:
 *               client_id:
 *                 type: string
 *                 format: uuid
 *               pickup_address:
 *                 type: string
 *               delivery_address:
 *                 type: string
 *               cargo_type:
 *                 type: string
 *               cargo_weight:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [pending, in_progress, confirmed, delivered, cancelled]
 *               price:
 *                 type: number
 *               notes:
 *                 type: string
 *           example:
 *             client_id: "5a4c89b7-6f8a-48f0-85e3-e60ebbbc7b79"
 *             pickup_address: "Tashkent, Chilanzar"
 *             delivery_address: "Samarkand, Registon"
 *             cargo_type: "Electronics"
 *             cargo_weight: 150
 *             status: "pending"
 *             price: 500000
 *             notes: "Yangi buyurtma"
 *     responses:
 *       201:
 *         description: Order created successfully
 */
ordersRouter.post('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    ordersController.create.bind(ordersController)
);

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: Get all orders
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of orders
 */
ordersRouter.get('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    ordersController.getAll.bind(ordersController)
);

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: Get order by ID
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: ca5b6a1c-8f2d-4a1f-bd42-4eea0d5ae98c
 *     responses:
 *       200:
 *         description: Order details
 */
ordersRouter.get('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    ordersController.getById.bind(ordersController)
);

/**
 * @swagger
 * /orders/{id}:
 *   put:
 *     summary: Update order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: ca5b6a1c-8f2d-4a1f-bd42-4eea0d5ae98c
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               pickup_address:
 *                 type: string
 *               delivery_address:
 *                 type: string
 *               cargo_type:
 *                 type: string
 *               cargo_weight:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [pending, in_progress, confirmed, delivered, cancelled]
 *               price:
 *                 type: number
 *               notes:
 *                 type: string
 *           example:
 *             status: "in_progress"
 *             price: 600000
 *             notes: "Buyurtma yangilandi"
 *     responses:
 *       200:
 *         description: Order updated
 */
ordersRouter.put('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    ordersController.update.bind(ordersController)
);

/**
 * @swagger
 * /orders/{id}/status:
 *   put:
 *     summary: Update order status
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: ca5b6a1c-8f2d-4a1f-bd42-4eea0d5ae98c
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, in_progress, confirmed, delivered, cancelled]
 *           example:
 *             status: "confirmed"
 *     responses:
 *       200:
 *         description: Order status updated
 */
ordersRouter.put('/:id/status',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    ordersController.updateStatus.bind(ordersController)
);

/**
 * @swagger
 * /orders/{id}:
 *   delete:
 *     summary: Delete order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: ca5b6a1c-8f2d-4a1f-bd42-4eea0d5ae98c
 *     responses:
 *       200:
 *         description: Order deleted
 */
ordersRouter.delete('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    ordersController.delete.bind(ordersController)
);

/**
 * @swagger
 * /orders/{id}/assign-driver:
 *   post:
 *     summary: Assign driver to order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: ca5b6a1c-8f2d-4a1f-bd42-4eea0d5ae98c
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               driver_id:
 *                 type: string
 *                 format: uuid
 *               vehicle_id:
 *                 type: string
 *                 format: uuid
 *           example:
 *             driver_id: "7b9841c7-85c0-4b0e-a6e2-fc81640022b6"
 *             vehicle_id: "ba67351f-be9c-4cf2-9f82-e21928e5daeb"
 *     responses:
 *       200:
 *         description: Driver assigned
 */
ordersRouter.post('/:id/assign-driver',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    ordersController.assignDriverTransport.bind(ordersController)
);

/**
 * @swagger
 * /orders/{id}/calculate-price:
 *   post:
 *     summary: Calculate order price
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: ca5b6a1c-8f2d-4a1f-bd42-4eea0d5ae98c
 *     responses:
 *       200:
 *         description: Price calculated
 */
ordersRouter.post('/:id/calculate-price',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    ordersController.createCalculatePrice.bind(ordersController)
);

/**
 * @swagger
 * /orders/by-client/{clientId}:
 *   get:
 *     summary: Get orders by client ID
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: clientId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: 5a4c89b7-6f8a-48f0-85e3-e60ebbbc7b79
 *     responses:
 *       200:
 *         description: List of orders
 */
ordersRouter.get('/by-client/:clientId',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    ordersController.getOrdersByClientId.bind(ordersController)
);

/**
 * @swagger
 * /orders/by-driver/{driverId}:
 *   get:
 *     summary: Get orders by driver ID
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: driverId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         example: 7b9841c7-85c0-4b0e-a6e2-fc81640022b6
 *     responses:
 *       200:
 *         description: List of orders
 */
ordersRouter.get('/by-driver/:driverId',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'driver').bind(guardMiddleware),
    ordersController.getOrdersByDriverId.bind(ordersController)
);

/**
 * @swagger
 * /orders/by-status/{status}:
 *   get:
 *     summary: Get orders by status
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: status
 *         required: true
 *         schema:
 *           type: string
 *           enum: [pending, in_progress, confirmed, delivered, cancelled]
 *         example: pending
 *     responses:
 *       200:
 *         description: List of orders
 */
ordersRouter.get('/by-status/:status',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    ordersController.getOrdersByStatus.bind(ordersController)
);

export { ordersRouter };
