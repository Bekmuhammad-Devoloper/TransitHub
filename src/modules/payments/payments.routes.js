import { Router } from 'express';
import { paymentsController } from './payments.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { guardMiddleware } from '../../middlewares/guard.middleware.js';

const paymentsRouter = Router();

/**
 * @swagger
 * /payments:
 *   post:
 *     summary: Create a new payment
 *     tags: [Payments]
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
 *         description: Payment created
 */
paymentsRouter.post('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    paymentsController.create.bind(paymentsController)
);

/**
 * @swagger
 * /payments:
 *   get:
 *     summary: Get all payments
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of payments
 */
paymentsRouter.get('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    paymentsController.getAll.bind(paymentsController)
);

/**
 * @swagger
 * /payments/{id}:
 *   get:
 *     summary: Get payment by ID
 *     tags: [Payments]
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
 *         description: Payment details
 */
paymentsRouter.get('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    paymentsController.getById.bind(paymentsController)
);

/**
 * @swagger
 * /payments/{id}:
 *   put:
 *     summary: Update payment
 *     tags: [Payments]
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
 *               client_id:
 *                 type: string
 *                 format: uuid
 *               amount:
 *                 type: number
 *               payment_type:
 *                 type: string
 *                 enum: [cash, card, transfer, overdue]
 *               payment_status:
 *                 type: string
 *                 enum: [pending, completed, overdue]
 *               payment_date:
 *                 type: string
 *                 format: date-time
 *               invoice_number:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Payment updated
 */
paymentsRouter.put('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    paymentsController.update.bind(paymentsController)
);

/**
 * @swagger
 * /payments/{id}:
 *   delete:
 *     summary: Delete payment
 *     tags: [Payments]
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
 *         description: Payment deleted
 */
paymentsRouter.delete('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    paymentsController.delete.bind(paymentsController)
);

/**
 * @swagger
 * /payments/pending/list:
 *   get:
 *     summary: Get pending payments
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of pending payments
 */
paymentsRouter.get('/pending/list',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    paymentsController.getPaymentsPending.bind(paymentsController)
);

/**
 * @swagger
 * /payments/by-client/{clientId}:
 *   get:
 *     summary: Get payments by client ID
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: clientId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: List of payments
 */
paymentsRouter.get('/by-client/:clientId',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    paymentsController.getPaymentsByClientId.bind(paymentsController)
);

/**
 * @swagger
 * /payments/overdue/list:
 *   get:
 *     summary: Get overdue payments
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of overdue payments
 */
paymentsRouter.get('/overdue/list',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    paymentsController.getPaymentsOverdue.bind(paymentsController)
);

/**
 * @swagger
 * /payments/by-order/{orderId}:
 *   get:
 *     summary: Get payments by order ID
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: List of payments
 */
paymentsRouter.get('/by-order/:orderId',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager', 'client').bind(guardMiddleware),
    paymentsController.getPaymentsByOrderId.bind(paymentsController)
);

/**
 * @swagger
 * /payments/confirm/list:
 *   get:
 *     summary: Get confirmed payments
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of confirmed payments
 */
paymentsRouter.get('/confirm/list',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    paymentsController.getPaymentsConfirm.bind(paymentsController)
);

export { paymentsRouter };