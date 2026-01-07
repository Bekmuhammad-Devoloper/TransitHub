import { CustomError } from '../../lib/customError.js';
import { vehiclesService } from './vehicles.service.js';

class VehiclesController {
    #vehiclesService
    constructor(vehiclesService) {
        this.#vehiclesService = vehiclesService;
    }

    async create(req, res, next) {
        try {
            const dto = req.body;
            const result = await this.#vehiclesService.create(dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const result = await this.#vehiclesService.getAll();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#vehiclesService.getById(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = req.params.id;
            const dto = req.body;
            const result = await this.#vehiclesService.update(id, dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async updateStatus(req, res, next) {
        try {
            const id = req.params.id;
            const { status } = req.body;
            const result = await this.#vehiclesService.updateStatus(id, status);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#vehiclesService.delete(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async findByDriverId(req, res, next) {
        try {
            const driver_id = req.params.driver_id;
            const result = await this.#vehiclesService.findByDriverId(driver_id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getAvailableVehicles(req, res, next) {
        try {
            const result = await this.#vehiclesService.getAvailableVehicles();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async search(req, res, next) {
        try {
            const query = req.query.q;
            console.log('🔍 VehiclesController.search - query:', query);
            const result = await this.#vehiclesService.search(query);
            console.log('✅ VehiclesController.search - result:', result);
            res.status(result.statusCode).json(result);
        } catch (error) {
            console.error('❌ VehiclesController.search - error:', error);
            next(error);
        }
    }

    async findByDriverId(req, res, next) {
        try {
            const driverId = req.params.driver_id;
            console.log('🚗 VehiclesController.findByDriverId - driver_id:', driverId);
            const result = await this.#vehiclesService.findByDriverId(driverId);
            console.log('✅ VehiclesController.findByDriverId - result:', result);
            res.status(result.statusCode).json(result);
        } catch (error) {
            console.error('❌ VehiclesController.findByDriverId - error:', error);
            next(error);
        }
    }

}

const vehiclesController = new VehiclesController(vehiclesService);

export { vehiclesController };