import { CustomError } from '../../lib/customError.js';
import { driversRepository } from './drivers.repository.js';
import { ResData } from "../../lib/resData.js";
import { validator } from "../../lib/validator.js";
import { createDriverDto } from "./dto/create-drivers.dto.js";
import { updateDriverDto } from "./dto/update-drivers.dto.js";
import { userService } from '../users/users.service.js';
import {vehiclesService} from "../vehicles/vehicles.service.js";

class DriverService{
    #driversRepository
    #userService
    #vehiclesService
    constructor(driversRepository, userService, vehiclesService) {
        this.#driversRepository =driversRepository;
        this.#userService = userService;
        this.#vehiclesService = vehiclesService;
    }

    async create(dto) {
        console.log('🚗 DriverService.create - Starting with dto:', dto);
        const value = validator(createDriverDto, dto);
        console.log('✅ Validation passed:', value);
        console.log('🔍 Fetching user with ID:', value.user_id);
        console.log('🔧 this.#userService:', this.#userService);
        console.log('🔧 typeof this.#userService.getById:', typeof this.#userService?.getById);
        const user = await this.#userService.getById(value.user_id);
        console.log('👤 User fetched:', user);
        if (!user || !user.data) {
            throw new CustomError(404, 'User not found');
        }
        console.log('📝 Creating driver in database...');
        const assignedVehicle = value.assigned_vehicle_id
            ? await this.#vehiclesService.getById(value.assigned_vehicle_id)
            : null;
        if (value.assigned_vehicle_id && !assignedVehicle.data) {
            throw new CustomError(404, 'Assigned vehicle not found');
        }
        const newDriver = await this.#driversRepository.create({
            user_id: value.user_id,
            license_number: value.license_number,
            license_category: value.license_category,
            license_expiry: value.license_expiry,
            experience_years: value.experience_years,
            raiting: value.raiting || 0,
            current_status: value.current_status || 'available',
            assigned_vehicle_id: value.assigned_vehicle_id || null
        });
        console.log('✅ Driver created:', newDriver);
        const response=new ResData(201,'Driver created successfully',newDriver);
        return response;
    }

    async getAll() {
        const drivers = await this.#driversRepository.findAll();
        const response=new ResData(200,'Drivers retrieved successfully',drivers);
        return response;
    }

    async getById(id) {
        const driver = await this.#driversRepository.findById(id);
        const response=new ResData(200,'Driver retrieved successfully',driver);
        return response;
    }

    async update(id, dto) {
        const value = validator(updateDriverDto, dto);
        if (value.user_id) {
            const user = await this.#userService.getById(value.user_id);
            if (!user || !user.data) {
                throw new CustomError(404, 'User not found');
            }
        }
        if (value.assigned_vehicle_id) {
            const assignedVehicle = await this.#vehiclesService.getById(value.assigned_vehicle_id);
            if (!assignedVehicle || !assignedVehicle.data) {
                throw new CustomError(404, 'Assigned vehicle not found');
            }
        }
        const updateData = {}
        if (value.user_id) updateData.user_id = value.user_id;
        if (value.license_number) updateData.license_number = value.license_number;
        if (value.license_category) updateData.license_category = value.license_category;
        if (value.license_expiry) updateData.license_expiry = value.license_expiry;
        if (value.experience_years) updateData.experience_years = value.experience_years;
        if (value.raiting) updateData.raiting = value.raiting;
        if (value.current_status) updateData.current_status = value.current_status;
        if (value.assigned_vehicle_id) updateData.assigned_vehicle_id = value.assigned_vehicle_id;
        const updatedDriver = await this.#driversRepository.update(id, updateData);
        const response=new ResData(200,'Driver updated successfully',updatedDriver);
        return response;
    }

    async delete(id) {
        const driver = await this.#driversRepository.findById(id);
        if (!driver) {
            throw new CustomError(404, 'Driver not found');
        }
        const user = await this.#userService.getById(driver.user_id);
        if (user) {
            await this.#userService.delete(driver.user_id);
        }
        await this.#driversRepository.delete(id);
        const response=new ResData(200,'Driver deleted successfully',null);
        return response;
    }

    async getAvailableDrivers() {
        const drivers = await this.#driversRepository.getAvailableDrivers();
        const response=new ResData(200,'Available drivers retrieved successfully',drivers);
        return response;
    }

    async getStatus(id) {
        const status = await this.#driversRepository.getStatus(id);
        const response=new ResData(200,'Driver status retrieved successfully',status);
        return response;
    }

    async updateStatus(id, status) {
        const updatedDriver = await this.#driversRepository.updateStatus(id, status);
        const response=new ResData(200,'Driver status updated successfully',updatedDriver);
        return response;
    }

    async assignVehicles(driverId, vehicleId) {
        const updatedDriver = await this.#driversRepository.assignVehicle(driverId, vehicleId);
        const response=new ResData(200,'Vehicle assigned to driver successfully',updatedDriver);
        return response;
    }

    async getDriversByVehicle(vehicleId) {
        const drivers = await this.#driversRepository.getDriversByVehicle(vehicleId);
        const response=new ResData(200,'Drivers retrieved successfully',drivers);
        return response;
    }

    async getDriverStatusByUserId(userId) {
        const driver = await this.#driversRepository.getDriverByUserId(userId);
        if (!driver) {
            throw new CustomError(404, 'Driver not found for this user');
        }
        const response=new ResData(200,'Driver status retrieved successfully', {
            current_status: driver.current_status,
            driver_id: driver.id
        });
        return response;
    }

    async updateDriverStatus(id, status) {
        const updatedDriver = await this.#driversRepository.updateStatus(id, status);
        if (!updatedDriver) {
            throw new CustomError(404, 'Driver not found');
        }
        const response=new ResData(200,'Driver status updated successfully',updatedDriver);
        return response;
    }
}

const driversService = new DriverService(driversRepository, userService);
export {driversService};