import { CustomError } from '../../lib/customError.js';
import { ordersService } from './orders.service.js';

class OrdersController {
    #ordersService
    constructor(ordersService) {
        this.#ordersService = ordersService;
    }

    async create(req, res, next) {
        try {
            const dto = req.body;
            const result = await this.#ordersService.create(dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const result = await this.#ordersService.getAll();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#ordersService.getById(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = req.params.id;
            const dto = req.body;
            const result = await this.#ordersService.update(id, dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async updateStatus(req, res, next) {
        try {
            const id = req.params.id;
            const { status } = req.body;
            const result = await this.#ordersService.updateStatus(id, status);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#ordersService.delete(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async assignDriverTransport(req, res, next) {
        try {
            const id = req.params.id;
            const { driver_id, vehicle_id } = req.body;
            const result = await this.#ordersService.assignDriverTransport(id, driver_id, vehicle_id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getOrdersByClientId(req, res, next) {
        try {
            const client_id = req.params.client_id;
            const result = await this.#ordersService.getOrdersByClientId(client_id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getOrdersByDriverId(req, res, next) {
        try {
            const driver_id = req.params.driver_id;
            const result = await this.#ordersService.getOrdersByDriverId(driver_id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getOrderByStatus(req, res, next) {
        try {
            const { status } = req.params;
            const result = await this.#ordersService.getOrderByStatus(status);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async createCalculatePrice(req, res, next) {
        try {
            const { id } = req.params;
            const result = await this.#ordersService.createCalculatePrice(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getOrdersByClientId(req, res, next) {
        try {
            const clientId = req.params.clientId;
            const result = await this.#ordersService.getOrdersByClientId(clientId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getOrdersByDriverId(req, res, next) {
        try {
            const driverId = req.params.driverId;
            const result = await this.#ordersService.getOrdersByDriverId(driverId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getOrdersByStatus(req, res, next) {
        try {
            const status = req.params.status;
            const result = await this.#ordersService.getOrdersByStatus(status);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const ordersController = new OrdersController(ordersService);

export { ordersController };