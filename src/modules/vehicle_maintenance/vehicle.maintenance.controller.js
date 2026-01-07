import { CustomError } from "../../lib/customError.js";
import { vehicleMaintenanceService } from "./vehicle.maintenance.service.js";

class VehicleMaintenanceController {
    #vehicleMaintenanceService
    constructor(vehicleMaintenanceService) {
        this.#vehicleMaintenanceService = vehicleMaintenanceService;
    }

    async create(req, res, next) {
        try {
            const dto = req.body;
            const result = await this.#vehicleMaintenanceService.create(dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
    
    async getAll(req, res, next) {
        try {
            const result = await this.#vehicleMaintenanceService.getAll();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#vehicleMaintenanceService.getById(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = req.params.id;
            const dto = req.body;
            const result = await this.#vehicleMaintenanceService.update(id, dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#vehicleMaintenanceService.delete(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async upcoming(req, res, next) {
        try {
            const days= req.query.days;
            const result = await this.#vehicleMaintenanceService.upcoming(days);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getByVehicleId(req, res, next) {
        try {
            const vehicleId = req.params.vehicleId;   
            const result = await this.#vehicleMaintenanceService.getByVehicleId(vehicleId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getDueSoon(req, res, next) {
        try {
            const days = req.query.days || 7;
            const result = await this.#vehicleMaintenanceService.getDueSoon(days);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getOverdue(req, res, next) {
        try {
            const result = await this.#vehicleMaintenanceService.getOverdue();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const vehicleMaintenanceController = new VehicleMaintenanceController(vehicleMaintenanceService);
export {vehicleMaintenanceController};