import {CustomError} from '../../lib/customError.js';
import { expensesService } from "./expenses.service.js";

class ExpensesController {
    #expensesService
    constructor(expensesService) {
        this.#expensesService = expensesService;
    }

    async create(req, res, next) {
        try {
            const dto = req.body;
            const result = await this.#expensesService.create(dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const result = await this.#expensesService.getAll();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#expensesService.getById(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = req.params.id;
            const dto = req.body;
            const result = await this.#expensesService.update(id, dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = req.params.id;   
            const result = await this.#expensesService.delete(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getVehicleExpenses(req, res, next) {
        try {
            const vehicleId = req.params.vehicleId;
            const result = await this.#expensesService.getVehicleExpenses(vehicleId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getExpenseType(req, res, next) {
        try {
            const type = req.params.type;
            const result = await this.#expensesService.getExpenseType(type);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getExpensesByDate(req, res, next) {
        try {
            const { start_date, end_date } = req.query;
            const result = await this.#expensesService.getExpensesByDate(start_date, end_date);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getExpensesSummary(req, res, next) {
        try {
            const result = await this.#expensesService.getExpensesSummary();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const expensesController = new ExpensesController(expensesService);
export { expensesController };