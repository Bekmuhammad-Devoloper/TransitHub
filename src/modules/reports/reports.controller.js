import { CustomError } from '../../lib/customError.js';
import { reportsService } from './reports.service.js';

class ReportsController {
    #reportsService;
    constructor(reportsService) {
        this.#reportsService = reportsService;
    }

    async daily(req, res, next) {
        try {
            const result = await this.#reportsService.daily();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async weekly(req, res, next) {
        try {
            const result = await this.#reportsService.weekly();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async monthly(req, res, next) {
        try {
            const result = await this.#reportsService.monthly();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async yearly(req, res, next) {
        try {
            const result = await this.#reportsService.yearly();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async revenue(req, res, next) {
        try {
            const result = await this.#reportsService.revenue();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async expenses(req, res, next) {
        try {
            const result = await this.#reportsService.expenses();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async profit(req, res, next) {
        try {
            const result = await this.#reportsService.profit();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async drivers(req, res, next) {
        try {
            const result = await this.#reportsService.drivers();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async vehicles(req, res, next) {
        try {
            const result = await this.#reportsService.vehicles();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async clients(req, res, next) {
        try {
            const result = await this.#reportsService.clients();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async exportReport(req, res, next) {
        try {
            const result = await this.#reportsService.exportReport();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const reportsController = new ReportsController(reportsService);

export { reportsController };

