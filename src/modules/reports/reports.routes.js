import { Router } from 'express';
import { reportsController } from './reports.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { guardMiddleware } from '../../middlewares/guard.middleware.js';

const reportsRouter = Router();

/**
 * @swagger
 * /reports/daily:
 *   get:
 *     summary: Get daily report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Daily report data
 */
reportsRouter.get('/daily',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    reportsController.daily.bind(reportsController)
);

/**
 * @swagger
 * /reports/weekly:
 *   get:
 *     summary: Get weekly report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Weekly report data
 */
reportsRouter.get('/weekly',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    reportsController.weekly.bind(reportsController)
);

/**
 * @swagger
 * /reports/monthly:
 *   get:
 *     summary: Get monthly report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Monthly report data
 */
reportsRouter.get('/monthly',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    reportsController.monthly.bind(reportsController)
);

/**
 * @swagger
 * /reports/yearly:
 *   get:
 *     summary: Get yearly report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Yearly report data
 */
reportsRouter.get('/yearly',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    reportsController.yearly.bind(reportsController)
);

/**
 * @swagger
 * /reports/revenue:
 *   get:
 *     summary: Get revenue report
 *     tags: [Reports]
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
 *         description: Revenue report data
 */
reportsRouter.get('/revenue',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    reportsController.revenue.bind(reportsController)
);

/**
 * @swagger
 * /reports/expenses:
 *   get:
 *     summary: Get expenses report
 *     tags: [Reports]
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
 *         description: Expenses report data
 */
reportsRouter.get('/expenses',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    reportsController.expenses.bind(reportsController)
);

/**
 * @swagger
 * /reports/profit:
 *   get:
 *     summary: Get profit report
 *     tags: [Reports]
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
 *         description: Profit report data
 */
reportsRouter.get('/profit',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    reportsController.profit.bind(reportsController)
);

/**
 * @swagger
 * /reports/drivers:
 *   get:
 *     summary: Get drivers performance report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Drivers report data
 */
reportsRouter.get('/drivers',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    reportsController.drivers.bind(reportsController)
);

/**
 * @swagger
 * /reports/vehicles:
 *   get:
 *     summary: Get vehicles performance report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Vehicles report data
 */
reportsRouter.get('/vehicles',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    reportsController.vehicles.bind(reportsController)
);

/**
 * @swagger
 * /reports/clients:
 *   get:
 *     summary: Get clients report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Clients report data
 */
reportsRouter.get('/clients',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    reportsController.clients.bind(reportsController)
);

/**
 * @swagger
 * /reports/export:
 *   get:
 *     summary: Export report to file
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [daily, weekly, monthly, yearly]
 *       - in: query
 *         name: format
 *         schema:
 *           type: string
 *           enum: [pdf, excel, csv]
 *     responses:
 *       200:
 *         description: Report file
 */
reportsRouter.get('/export',
    authMiddleware.verifyToken.bind(authMiddleware),
    guardMiddleware.verifyRole('admin', 'manager').bind(guardMiddleware),
    reportsController.exportReport.bind(reportsController)
);

export { reportsRouter };