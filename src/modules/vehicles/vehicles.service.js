import { CustomError } from '../../lib/customError.js';
import { vehiclesRepository } from './vehicles.repository.js';
import { ResData } from '../../lib/resData.js';
import { validator } from '../../lib/validator.js';
import { createVehicleDto } from './dto/create-vehicles.dto.js';
import { updateVehicleDto } from './dto/update-vehicles.dto.js';

class VehiclesService {
    #vehiclesRepository
    constructor(vehiclesRepository) {
        this.#vehiclesRepository = vehiclesRepository;
    }

    async create(dto) {
        const value = validator(createVehicleDto, dto);
        const newVehicle = await this.#vehiclesRepository.create(
            value.current_driver_id,
            value.vehicle_number,
            value.vehicle_type,
            value.brand,
            value.model,
            value.year,
            value.capacity,
            value.status,
            value.fuel_type
        );
        const response = new ResData(201, 'Vehicle created successfully', newVehicle);
        return response;
    }

    async getAll() {
        const vehicles = await this.#vehiclesRepository.findAll();
        const response = new ResData(200, 'Vehicles retrieved successfully', vehicles);
        return response;
    }

    async getById(id) {
        const vehicle = await this.#vehiclesRepository.findById(id);
        const response = new ResData(200, 'Vehicle retrieved successfully', vehicle);
        return response;
    }

    async update(id, dto) {
        const value = validator(updateVehicleDto, dto);
        const updateData = {}
        if (value.vehicle_number) updateData.vehicle_number = value.vehicle_number;
        if (value.vehicle_type) updateData.vehicle_type = value.vehicle_type;
        if (value.brand) updateData.brand = value.brand;
        if (value.model) updateData.model = value.model;
        if (value.year) updateData.year = value.year;
        if (value.capacity) updateData.capacity = value.capacity;
        if (value.status) updateData.status = value.status;
        if (value.fuel_type) updateData.fuel_type = value.fuel_type;
        if (value.current_driver_id) updateData.current_driver_id = value.current_driver_id;
        const updatedVehicle = await this.#vehiclesRepository.update(id, updateData);
        const response = new ResData(200, 'Vehicle updated successfully', updatedVehicle);
        return response;
    }

    async updateStatus(id, status) {
        const updatedVehicle = await this.#vehiclesRepository.updateStatus(id, status);
        const response = new ResData(200, 'Vehicle status updated successfully', updatedVehicle);
        return response;
    }

    async delete(id) {
        await this.#vehiclesRepository.delete(id);
        const response = new ResData(200, 'Vehicle deleted successfully', null);
        return response;
    }

    async findByDriverId(driver_id) {
        console.log('🔍 VehiclesService.findByDriverId - driver_id:', driver_id);
        const vehicle = await this.#vehiclesRepository.findByDriverId(driver_id);
        console.log('📦 VehiclesService.findByDriverId - vehicles:', vehicle);
        const response = new ResData(200, 'Vehicle retrieved successfully', vehicle);
        return response;
    }

    async getAvailableVehicles() {
        const vehicles = await this.#vehiclesRepository.getAvailableVehicles();
        const response = new ResData(200, 'Available vehicles retrieved successfully', vehicles);
        return response;
    }

    async search(query) {
        console.log('🔍 VehiclesService.search - query:', query);
        const vehicles = await this.#vehiclesRepository.search(query);
        console.log('📦 VehiclesService.search - vehicles:', vehicles);
        const response = new ResData(200, 'Vehicles retrieved successfully', vehicles);
        return response;
    }
}

const vehiclesService = new VehiclesService(vehiclesRepository);
export { vehiclesService }