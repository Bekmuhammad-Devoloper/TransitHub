import { CustomError } from '../../lib/customError.js';
import { driversService } from './drivers.service.js';

class DriversController {
    #driversService
    constructor(driversService) {
        this.#driversService = driversService;
    }

    async create(req, res, next) {
        try {
            const dto = req.body;
            const result = await this.#driversService.create(dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const result = await this.#driversService.getAll();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = req.params.id;
            // UUID validation regex
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            if (!uuidRegex.test(id)) {
                throw new CustomError(400, 'Invalid driver ID format');
            }
            const result = await this.#driversService.getById(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = req.params.id;
            // UUID validation regex
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            if (!uuidRegex.test(id)) {
                throw new CustomError(400, 'Invalid driver ID format');
            }
            const dto = req.body;
            const result = await this.#driversService.update(id, dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = req.params.id;
            // UUID validation regex
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            if (!uuidRegex.test(id)) {
                throw new CustomError(400, 'Invalid driver ID format');
            }
            const result = await this.#driversService.delete(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getAvailableDrivers(req, res, next) {
        try {
            const result = await this.#driversService.getAvailableDrivers();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getStatus(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#driversService.getStatus(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async updateStatus(req, res, next) {
        try {
            const id = req.params.id;
            const { status } = req.body;
            const result = await this.#driversService.updateStatus(id, status);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async assignVehicles(req, res, next) {
        try {
            const driverId = req.params.id;
            const { vehicleId } = req.body;
            const result = await this.#driversService.assignVehicles(driverId, vehicleId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getDriversByAssignedVehicle(req, res, next) {
        try {
            const vehicleId = req.params.vehicleId;
            // Check if vehicleId is integer or UUID
            const isInteger = /^\d+$/.test(vehicleId);
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            const isUuid = uuidRegex.test(vehicleId);
            
            if (!isInteger && !isUuid) {
                throw new CustomError(400, 'Invalid vehicle ID format. Must be integer or UUID');
            }
            
            const result = await this.#driversService.getDriversByVehicle(vehicleId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getDriverStatusByUserId(req, res, next) {
        try {
            const userId = req.params.userId;
            const result = await this.#driversService.getDriverStatusByUserId(userId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async updateDriverStatus(req, res, next) {
        try {
            const id = req.params.id;
            const { status } = req.body;
            const result = await this.#driversService.updateDriverStatus(id, status);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const driversController = new DriversController(driversService);
export { driversController };