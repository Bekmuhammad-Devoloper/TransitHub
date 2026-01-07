import fs from 'fs';

const expensesRoutesContent = `import { Router } from "express";
import { expensesController } from "./expenses.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { guardMiddleware } from "../../middlewares/guard.middleware.js";

const expensesRouter = Router();

/**
 * @swagger
 * /expenses:
 *   post:
 *     summary: Create a new expense
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               vehicle_id:
 *                 type: string
 *                 format: uuid
 *               route_id:
 *                 type: string
 *                 format: uuid
 *               expense_type:
 *                 type: string
 *                 enum: [fuel, maintenance, toll, other, repair]
 *               amount:
 *                 type: number
 *               expense_date:
 *                 type: string
 *                 format: date-time
 *               description:
 *                 type: string
 *               receipt_image:
 *                 type: string
 *               created_by:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Expense created
 */
expensesRouter.post('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    expensesController.create.bind(expensesController)
);

/**
 * @swagger
 * /expenses:
 *   get:
 *     summary: Get all expenses
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of expenses
 */
expensesRouter.get('/',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    expensesController.getAll.bind(expensesController)
);

/**
 * @swagger
 * /expenses/summary:
 *   get:
 *     summary: Get expenses summary
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Expenses summary
 */
expensesRouter.get('/summary',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    expensesController.getExpensesSummary.bind(expensesController)
);

/**
 * @swagger
 * /expenses/by-date:
 *   get:
 *     summary: Get expenses by date range
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: start_date
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: end_date
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: List of expenses
 */
expensesRouter.get('/by-date',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    expensesController.getExpensesByDate.bind(expensesController)
);

/**
 * @swagger
 * /expenses/by-vehicle/{vehicleId}:
 *   get:
 *     summary: Get expenses by vehicle ID
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: vehicleId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: List of vehicle expenses
 */
expensesRouter.get('/by-vehicle/:vehicleId',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    expensesController.getVehicleExpenses.bind(expensesController)
);

/**
 * @swagger
 * /expenses/by-type/{type}:
 *   get:
 *     summary: Get expenses by type
 *     tags: [Expenses]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: type
 *         required: true
 *         schema:
 *           type: string
 *           enum: [fuel, maintenance, toll, other, repair]
 *     responses:
 *       200:
 *         description: List of expenses
 */
expensesRouter.get('/by-type/:type',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    expensesController.getExpenseType.bind(expensesController)
);

/**
 * @swagger
 * /expenses/{id}:
 *   get:
 *     summary: Get expense by ID
 *     tags: [Expenses]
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
 *         description: Expense details
 */
expensesRouter.get('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    expensesController.getById.bind(expensesController)
);

/**
 * @swagger
 * /expenses/{id}:
 *   put:
 *     summary: Update expense
 *     tags: [Expenses]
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
 *         description: Expense updated
 */
expensesRouter.put('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    expensesController.update.bind(expensesController)
);

/**
 * @swagger
 * /expenses/{id}:
 *   delete:
 *     summary: Delete expense
 *     tags: [Expenses]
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
 *         description: Expense deleted
 */
expensesRouter.delete('/:id',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin').bind(guardMiddleware),
    expensesController.delete.bind(expensesController)
);

export { expensesRouter };
`;

fs.writeFileSync('c:/Users/Onyx_PC/Desktop/TransitHub/src/modules/expenses/expenses.routes.js', expensesRoutesContent, 'utf8');
console.log('expenses.routes.js with Swagger docs created!');
