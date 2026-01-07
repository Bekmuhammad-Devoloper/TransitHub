import {CustomError} from '../../lib/customError.js';
import { routesRepository } from './routes.repository.js';
import { ResData } from '../../lib/resData.js';
import { validator } from '../../lib/validator.js';
import { createRouteDto } from './dto/create-routes.dto.js';
import { updateRouteDto } from './dto/update-routes.dto.js';

class  RoutesService {
    #routesRepository
    constructor(routesRepository) {
        this.#routesRepository = routesRepository;
    }

    async create(dto) {
        const value = validator(createRouteDto, dto);
        const newRoute = await this.#routesRepository.create({
            order_id: value.order_id,
            driver_id: value.driver_id,
            vehicle_id: value.vehicle_id,
            start_time: value.start_time,
            end_time: value.end_time,
            planned_distance: value.planned_distance,
            actual_distance: value.actual_distance,
            fuel_consumed: value.fuel_consumed,
            status: value.status,
            route_points: value.route_points
        });
        const response = new ResData(201, 'Route created successfully', newRoute);
        return response;
    }

    async getAll() {
        const routes = await this.#routesRepository.findAll();
        const response = new ResData(200, 'Routes retrieved successfully', routes);
        return response;
    }

    async getById(id) {
        const route = await this.#routesRepository.findById(id);
        const response = new ResData(200, 'Route retrieved successfully', route);
        return response;
    }

    async update(id, dto) {
        const value = validator(updateRouteDto, dto);
        const updateData = {}
        if (value.order_id) updateData.order_id = value.order_id;
        if (value.driver_id) updateData.driver_id = value.driver_id;
        if (value.vehicle_id) updateData.vehicle_id = value.vehicle_id; 
        if (value.start_time) updateData.start_time = value.start_time;
        if (value.end_time) updateData.end_time = value.end_time;
        if (value.planned_distance) updateData.planned_distance = value.planned_distance;
        if (value.actual_distance) updateData.actual_distance = value.actual_distance;
        if (value.fuel_consumed) updateData.fuel_consumed = value.fuel_consumed;
        if (value.status) updateData.status = value.status;
        if (value.route_points) updateData.route_points = value.route_points;
        const updatedRoute = await this.#routesRepository.update(id, updateData);
        const response = new ResData(200, 'Route updated successfully', updatedRoute);
        return response;
    }

    async delete(id) {
        const route = await this.#routesRepository.findById(id);
        const deletedRoute = await this.#routesRepository.delete(id);
        const response = new ResData(200, 'Route deleted successfully', deletedRoute);
        return response;
    }

    async start(id, start_time, status) {
        const route = await this.#routesRepository.findById(id);
        if (!route) {
            throw new CustomError(404, 'Route not found');
        }
        const startedRoute = await this.#routesRepository.start(id, start_time, status);
        const response = new ResData(200, 'Route started successfully', startedRoute);
        return response;
    }

    async complete(id, end_time, actual_distance, fuel_consumed, status) {
        const route = await this.#routesRepository.findById(id);
        if (!route) {
            throw new CustomError(404, 'Route not found');
        }
        const completedRoute = await this.#routesRepository.complete(id, end_time, actual_distance, fuel_consumed, status);
        const response = new ResData(200, 'Route completed successfully', completedRoute);
        return response;
    }

    async active() {
        const activeRoutes = await this.#routesRepository.active();
        const response = new ResData(200, 'Active routes retrieved successfully', activeRoutes);
        return response;
    }

    async tracking(id) {
        const route = await this.#routesRepository.tracking(id);
        const response = new ResData(200, 'Route tracking retrieved successfully', route);
        return response;
    }
}

const routesService = new RoutesService(routesRepository);
export { routesService };