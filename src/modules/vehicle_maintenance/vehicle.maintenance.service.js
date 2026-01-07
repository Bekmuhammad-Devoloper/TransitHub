import {CustomError} from '../../lib/customError.js';
import {vehicleMaintenanceRepository} from './vehicle.maintenance.repository.js';
import {ResData} from '../../lib/resData.js';
import {validator} from '../../lib/validator.js';
import {createVehicleMaintenanceDto} from './dto/create-vehicle.maintenance.js';
import { updateVehicleMaintenanceDto } from './dto/update-vehicle.maintenance.js';

class VehicleMaintenanceService {
    #vehicleMaintenanceRepository
    constructor(vehicleMaintenanceRepository) {
        this.#vehicleMaintenanceRepository = vehicleMaintenanceRepository;
    }

    async create(dto) {
        const value = validator(createVehicleMaintenanceDto, dto);
        const newRecord = await this.#vehicleMaintenanceRepository.create(value);
        const response = new ResData(201, 'Vehicle maintenance record created successfully', newRecord);
        return response;
    }
    
    async getAll() {
        const records = await this.#vehicleMaintenanceRepository.findAll();
        const response = new ResData(200, 'Vehicle maintenance records retrieved successfully', records);
        return response;
    }

    async getById(id) {
        const record = await this.#vehicleMaintenanceRepository.findById(id);
        if (!record) {
            throw new CustomError(404, 'Vehicle maintenance record not found');
        }
        const response = new ResData(200, 'Vehicle maintenance record retrieved successfully', record);
        return response;
    }

    async update(id, dto) {
        const existingRecord = await this.#vehicleMaintenanceRepository.findById(id);
        if (!existingRecord) {
            throw new CustomError(404, 'Vehicle maintenance record not found');
        }
        const value = validator(updateVehicleMaintenanceDto, dto);
        const updatedRecord = await this.#vehicleMaintenanceRepository.update(id, value);
        const response = new ResData(200, 'Vehicle maintenance record updated successfully', updatedRecord);
        return response;
    }

    async delete(id) {
        const record = await this.#vehicleMaintenanceRepository.findById(id);
        if (!record) {
            throw new CustomError(404, 'Vehicle maintenance record not found');
        }
        const deletedRecord = await this.#vehicleMaintenanceRepository.delete(id);
        const response = new ResData(200, 'Vehicle maintenance record deleted successfully', deletedRecord);
        return response;
    }

    async upcoming(days = 30) {
        const daysNum = parseInt(days);
        if (isNaN(daysNum) || daysNum <= 0) {
            throw new CustomError(400, 'Invalid number of days');
        }
        const records = await this.#vehicleMaintenanceRepository.findUpcoming(daysNum);
        const response = new ResData(200, `Upcoming vehicle maintenance records for next ${daysNum} days retrieved successfully`, records);
        return response;
    }

    async getByVehicleId(vehicleId) {
        const records = await this.#vehicleMaintenanceRepository.findByVehicleId(vehicleId);
        const response = new ResData(200, `Vehicle maintenance records for vehicle retrieved successfully`, records);
        return response;
    }

    async getDueSoon(days = 7) {
        const daysNum = parseInt(days);
        if (isNaN(daysNum) || daysNum <= 0) {
            throw new CustomError(400, 'Invalid number of days');
        }
        const records = await this.#vehicleMaintenanceRepository.findDueSoon(daysNum);
        const response = new ResData(200, `Maintenance records due in next ${daysNum} days retrieved successfully`, records);
        return response;
    }

    async getOverdue() {
        const records = await this.#vehicleMaintenanceRepository.findOverdue();
        const response = new ResData(200, 'Overdue vehicle maintenance records retrieved successfully', records);
        return response;
    }
}

const vehicleMaintenanceService = new VehicleMaintenanceService(vehicleMaintenanceRepository);
export {vehicleMaintenanceService};