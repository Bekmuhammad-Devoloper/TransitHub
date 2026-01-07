import {CustomError} from '../../lib/customError.js';
import {ordersRepository} from './orders.repository.js';
import {ResData} from '../../lib/resData.js';
import {validator} from '../../lib/validator.js';
import {createOrderDto} from './dto/create-orders.dto.js';
import { updateOrderDto } from './dto/update-orders.dto.js';


class OrdersService {
    #ordersRepository
    constructor(ordersRepository) {
        this.#ordersRepository = ordersRepository;
    }

    async create(dto) {
        const value = validator(createOrderDto, dto);
        
        // Auto-generate order_number if not provided
        const order_number = value.order_number || `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
        
        const newOrder = await this.#ordersRepository.create({
            order_number,
            client_id: value.client_id,
            pickup_address: value.pickup_address,
            pickup_latitude: value.pickup_latitude || null,
            pickup_longitude: value.pickup_longitude || null,
            delivery_address: value.delivery_address,
            delivery_latitude: value.delivery_latitude || null,
            delivery_longitude: value.delivery_longitude || null,
            cargo_type: value.cargo_type || null,
            cargo_weight: value.cargo_weight || null,
            cargo_valume: value.cargo_valume || null,
            pickup_date: value.pickup_date || null,
            delivery_date: value.delivery_date || null,
            distance: value.distance || null,
            status: value.status || 'pending',
            price: value.price || null,
            assigned_driver_id: value.assigned_driver_id || null,
            assigned_vehicle_id: value.assigned_vehicle_id || null,
            notes: value.notes || null
        });
        const response = new ResData(201, 'Order created successfully', newOrder);
        return response;
    }

    async getAll() {
        const orders = await this.#ordersRepository.findAll();
        const response = new ResData(200, 'Orders retrieved successfully', orders);
        return response;
    }

    async getById(id) {
        const order = await this.#ordersRepository.findById(id);
        const response = new ResData(200, 'Order retrieved successfully', order);
        return response;
    }

    async update(id, dto) {
        const value = validator(updateOrderDto, dto);
        const updateData = {}
        if (value.order_number) updateData.order_number = value.order_number;
        if (value.client_id) updateData.client_id = value.client_id;
        if (value.pickup_address) updateData.pickup_address = value.pickup_address;
        if (value.pickup_latitude) updateData.pickup_latitude = value.pickup_latitude;
        if (value.pickup_longitude) updateData.pickup_longitude = value.pickup_longitude;
        if (value.delivery_address) updateData.delivery_address = value.delivery_address;
        if (value.delivery_latitude) updateData.delivery_latitude = value.delivery_latitude;
        if (value.delivery_longitude) updateData.delivery_longitude = value.delivery_longitude;
        if (value.cargo_type) updateData.cargo_type = value.cargo_type;
        if (value.cargo_weight) updateData.cargo_weight = value.cargo_weight;
        if (value.cargo_valume) updateData.cargo_valume = value.cargo_valume;
        if (value.pickup_date) updateData.pickup_date = value.pickup_date;
        if (value.delivery_date) updateData.delivery_date = value.delivery_date;
        if (value.distance) updateData.distance = value.distance;
        if (value.status) updateData.status = value.status;
        if (value.price) updateData.price = value.price;
        if (value.assigned_driver_id) updateData.assigned_driver_id = value.assigned_driver_id;
        if (value.assigned_vehicle_id) updateData.assigned_vehicle_id = value.assigned_vehicle_id;
        if (value.notes) updateData.notes = value.notes;
        const updatedOrder = await this.#ordersRepository.update(id, updateData);
        const response = new ResData(200, 'Order updated successfully', updatedOrder);
        return response;
    }

    async delete(id) {
        const order = await this.#ordersRepository.findById(id);
        const deletedOrder = await this.#ordersRepository.delete(id);
        const response = new ResData(200, 'Order deleted successfully', deletedOrder);
        return response;
    }

    async updateStatus(id, status) {
        const updatedOrder = await this.#ordersRepository.updateStatus(id, status);
        const response = new ResData(200, 'Order status updated successfully', updatedOrder);
        return response;
    }

    async assignDriverTransport(id, driver_id, vehicle_id) {
        const updatedOrder = await this.#ordersRepository.assignDriverTransport(id, driver_id, vehicle_id);
        const response = new ResData(200, 'Driver and vehicle assigned successfully', updatedOrder);
        return response;
    }

    async getOrdersByClientId(client_id) {
        const orders = await this.#ordersRepository.getOrdersByClientId(client_id);
        const response = new ResData(200, 'Orders for client retrieved successfully', orders);
        return response;
    }

    async getOrdersByDriverId(driver_id) {
        const orders = await this.#ordersRepository.getOrdersByDriverId(driver_id);
        const response = new ResData(200, 'Orders for driver retrieved successfully', orders);
        return response;
    }

    async getOrdersByStatus(status) {
        const orders = await this.#ordersRepository.getOrdersByStatus(status);
        const response = new ResData(200, 'Orders with specified status retrieved successfully', orders);
        return response;
    }

    async createCalculatePrice(orderId) {
        // Get order details
        const order = await this.#ordersRepository.findById(orderId);
        if (!order) {
            throw new CustomError(404, 'Order not found');
        }
        
        const distance = parseFloat(order.distance) || 0;
        const cargo_weight = parseFloat(order.cargo_weight) || 0;
        const cargo_volume = parseFloat(order.cargo_valume) || 0;
        
        const baseRate = 2.0; 
        const weightSurcharge = cargo_weight > 100 ? (cargo_weight - 100) * 0.5 : 0;
        const volumeSurcharge = cargo_volume > 1 ? (cargo_volume - 1) * 1.0 : 0;
        const price = (baseRate * distance) + weightSurcharge + volumeSurcharge;
        
        // Update order with calculated price
        await this.#ordersRepository.update(orderId, { price: price.toFixed(2) });
        
        const response = new ResData(200, 'Price calculated successfully', { price: price.toFixed(2) });
        return response;
    }
}

const ordersService = new OrdersService(ordersRepository);
export {ordersService}