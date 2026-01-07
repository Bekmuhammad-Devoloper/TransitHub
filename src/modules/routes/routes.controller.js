import {CustomError} from '../../lib/customError.js';
import { routesService } from './routes.service.js';

class RoutesController {
    #routesService
    constructor(routesService) {
        this.#routesService = routesService;
    }

    async create(req, res, next) {
        try {
            const dto = req.body;
            const result = await this.#routesService.create(dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const result = await this.#routesService.getAll();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#routesService.getById(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = req.params.id;
            const dto = req.body;
            const result = await this.#routesService.update(id, dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
}

    async delete(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#routesService.delete(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async start(req, res, next) {
        try {
            const id = req.params.id;
            const start_time = new Date();
            const status = 'started';
            const result = await this.#routesService.start(id, start_time, status);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async complete(req, res, next) {
        try {
            const id = req.params.id;
            const end_time = new Date();
            const { actual_distance, fuel_consumed } = req.query;
            const status = 'completed';
            const result = await this.#routesService.complete(id, end_time, actual_distance || null, fuel_consumed || null, status);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async active(req, res, next) {
        try {
            const result = await this.#routesService.active();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async tracking(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#routesService.tracking(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const routesController = new RoutesController(routesService);

export { routesController };