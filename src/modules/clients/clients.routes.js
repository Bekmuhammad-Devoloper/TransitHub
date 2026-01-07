import { Router } from 'express';
import { clientsController } from './clients.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { guardMiddleware } from '../../middlewares/guard.middleware.js';

const clientsRouter = Router();

/**
 * @swagger
 * /clients:
 *   post:
 *     summary: Create a new client
 *     tags: [Clients]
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
 *         description: Client created successfully
 */
clientsRouter.post('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    clientsController.create.bind(clientsController)
);

/**
 * @swagger
 * /clients:
 *   get:
 *     summary: Get all clients
 *     tags: [Clients]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of clients
 */
clientsRouter.get('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    clientsController.getAll.bind(clientsController)
);

/**
 * @swagger
 * /clients/{id}:
 *   get:
 *     operationId: getClientById
 *     summary: Get client by ID
 *     tags: [Clients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Client ID (UUID v4 format)
 *         example: 72318076-e809-46a7-ba8f-a829d5e3037e
 *     responses:
 *       200:
 *         description: Client details
 */
clientsRouter.get('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    clientsController.getById.bind(clientsController)
);

/**
 * @swagger
 * /clients/{id}:
 *   put:
 *     operationId: updateClient
 *     summary: Update client
 *     tags: [Clients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Client ID (UUID v4 format)
 *         example: 72318076-e809-46a7-ba8f-a829d5e3037e
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: string
 *                 format: uuid
 *               company_name:
 *                 type: string
 *                 maxLength: 100
 *               inn:
 *                 type: string
 *                 maxLength: 20
 *               address:
 *                 type: string
 *               balance:
 *                 type: number
 *                 format: decimal
 *                 minimum: 0
 *               discount_percent:
 *                 type: number
 *                 format: decimal
 *                 minimum: 0
 *                 maximum: 100
 *     responses:
 *       200:
 *         description: Client updated
 */
clientsRouter.put('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    clientsController.update.bind(clientsController)
);

/**
 * @swagger
 * /clients/{id}:
 *   delete:
 *     operationId: deleteClient
 *     summary: Delete client
 *     tags: [Clients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Client ID (UUID v4 format)
 *         example: 72318076-e809-46a7-ba8f-a829d5e3037e
 *     responses:
 *       200:
 *         description: Client deleted
 */
clientsRouter.delete('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    clientsController.delete.bind(clientsController)
);

/**
 * @swagger
 * /clients/{id}/orders:
 *   get:
 *     operationId: getClientOrders
 *     summary: Get client orders
 *     tags: [Clients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Client ID (UUID v4 format)
 *         example: 72318076-e809-46a7-ba8f-a829d5e3037e
 *     responses:
 *       200:
 *         description: List of client orders
 */
clientsRouter.get('/:id/orders',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    clientsController.getClientOrders.bind(clientsController)
);

/**
 * @swagger
 * /clients/{id}/balance:
 *   get:
 *     operationId: getClientBalance
 *     summary: Get client balance
 *     tags: [Clients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Client ID (UUID v4 format)
 *         example: 72318076-e809-46a7-ba8f-a829d5e3037e
 *     responses:
 *       200:
 *         description: Client balance
 */
clientsRouter.get('/:id/balance',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    clientsController.getClientBalance.bind(clientsController)
);

/**
 * @swagger
 * /clients/{id}/balance:
 *   put:
 *     operationId: updateClientBalance
 *     summary: Update client balance
 *     tags: [Clients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Client ID (UUID v4 format)
 *         example: 72318076-e809-46a7-ba8f-a829d5e3037e
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               balance:
 *                 type: number
 *     responses:
 *       200:
 *         description: Balance updated
 */
clientsRouter.put('/:id/balance',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    clientsController.updateClientBalance.bind(clientsController)
);

export { clientsRouter };