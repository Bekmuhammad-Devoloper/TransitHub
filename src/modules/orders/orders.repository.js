import { BaseRepository } from '../../lib/sql_connection.js';
import { OrdersEntity } from './entity/orders.entity.js';

class OrdersRepository extends BaseRepository {
    constructor() {
        super();
        this.tableName = 'orders';
        this.entity = OrdersEntity;
    }

    async findAll() {
        const query = `SELECT id, order_number, client_id, pickup_address, pickup_latitude, pickup_longitude, delivery_address, delivery_latitude, delivery_longitude, cargo_type, cargo_weight, cargo_valume, pickup_date, delivery_date, distance, status, price, assigned_driver_id, assigned_vehicle_id, notes FROM ${this.tableName}`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_number,
            row.client_id,
            row.pickup_address,
            row.pickup_latitude,
            row.pickup_longitude,   
            row.delivery_address,
            row.delivery_latitude,
            row.delivery_longitude,
            row.cargo_type,
            row.cargo_weight,
            row.cargo_valume,
            row.pickup_date,
            row.delivery_date,
            row.distance,
            row.status,
            row.price,
            row.assigned_driver_id,
            row.assigned_vehicle_id,
            row.notes
        ));
    }

    async findById(id) {
        const query = `SELECT id, order_number, client_id, pickup_address, pickup_latitude, pickup_longitude, delivery_address, delivery_latitude, delivery_longitude, cargo_type, cargo_weight, cargo_valume, pickup_date, delivery_date, distance, status, price, assigned_driver_id, assigned_vehicle_id, notes FROM ${this.tableName} WHERE id = $1`;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_number,
            row.client_id,
            row.pickup_address,
            row.pickup_latitude,
            row.pickup_longitude,   
            row.delivery_address,
            row.delivery_latitude,
            row.delivery_longitude,
            row.cargo_type,
            row.cargo_weight,
            row.cargo_valume,
            row.pickup_date,
            row.delivery_date,
            row.distance,
            row.status,
            row.price,
            row.assigned_driver_id,
            row.assigned_vehicle_id,
            row.notes
        );
    }

    async create({ order_number, client_id, pickup_address, pickup_latitude, pickup_longitude, delivery_address, delivery_latitude, delivery_longitude,
        cargo_type, cargo_weight, cargo_valume, pickup_date, delivery_date, distance, status, price,
        assigned_driver_id, assigned_vehicle_id, notes }) {
        const query = `INSERT INTO ${this.tableName} (order_number, client_id, pickup_address, pickup_latitude, pickup_longitude, delivery_address, delivery_latitude, delivery_longitude,
            cargo_type, cargo_weight, cargo_valume, pickup_date, delivery_date, distance, status, price,
            assigned_driver_id, assigned_vehicle_id, notes) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19) RETURNING *`;
        const row = await this.single(query, order_number, client_id, pickup_address, pickup_latitude, pickup_longitude, delivery_address, delivery_latitude, delivery_longitude,
            cargo_type, cargo_weight, cargo_valume, pickup_date, delivery_date, distance, status, price,
            assigned_driver_id, assigned_vehicle_id, notes);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_number,
            row.client_id,
            row.pickup_address,
            row.pickup_latitude,
            row.pickup_longitude,   
            row.delivery_address,
            row.delivery_latitude,
            row.delivery_longitude,
            row.cargo_type,
            row.cargo_weight,
            row.cargo_valume,
            row.pickup_date,
            row.delivery_date,
            row.distance,
            row.status,
            row.price,
            row.assigned_driver_id,
            row.assigned_vehicle_id,
            row.notes
        );
    }

    async update(id, fields) {
        const allowedFields = ['order_number', 'client_id', 'pickup_address', 'pickup_latitude', 'pickup_longitude', 
            'delivery_address', 'delivery_latitude', 'delivery_longitude', 'cargo_type', 'cargo_weight', 
            'cargo_valume', 'pickup_date', 'delivery_date', 'distance', 'status', 'price', 
            'assigned_driver_id', 'assigned_vehicle_id', 'notes'];
        
        const updates = [];
        const values = [];
        let paramIndex = 1;
        
        for (const [key, value] of Object.entries(fields)) {
            if (allowedFields.includes(key)) {
                updates.push(`${key} = $${paramIndex}`);
                values.push(value);
                paramIndex++;
            }
        }
        
        if (updates.length === 0) {
            return null;
        }
        
        values.push(id);
        const query = `UPDATE ${this.tableName} SET ${updates.join(', ')}, updated_at = NOW() WHERE id = $${paramIndex} RETURNING *`;
        const row = await this.single(query, ...values);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_number,
            row.client_id,
            row.pickup_address,
            row.pickup_latitude,
            row.pickup_longitude,   
            row.delivery_address,
            row.delivery_latitude,
            row.delivery_longitude,
            row.cargo_type,
            row.cargo_weight,
            row.cargo_valume,
            row.pickup_date,
            row.delivery_date,
            row.distance,
            row.status,
            row.price,
            row.assigned_driver_id,
            row.assigned_vehicle_id,
            row.notes
        );
    }

    async delete(id) {
        const query = `DELETE FROM ${this.tableName} WHERE id = $1 RETURNING *`;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_number,
            row.client_id,
            row.pickup_address,
            row.pickup_latitude,
            row.pickup_longitude,   
            row.delivery_address,
            row.delivery_latitude,
            row.delivery_longitude,
            row.cargo_type,
            row.cargo_weight,
            row.cargo_valume,
            row.pickup_date,
            row.delivery_date,
            row.distance,
            row.status,
            row.price,
            row.assigned_driver_id,
            row.assigned_vehicle_id,
            row.notes
        );
    }

    async updateStatus(id, status) {
        const query = `UPDATE ${this.tableName} SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *`;
        const row = await this.single(query, status, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_number,
            row.client_id,
            row.pickup_address,
            row.pickup_latitude,
            row.pickup_longitude,   
            row.delivery_address,
            row.delivery_latitude,
            row.delivery_longitude,
            row.cargo_type,
            row.cargo_weight,
            row.cargo_valume,
            row.pickup_date,
            row.delivery_date,
            row.distance,
            row.status,
            row.price,
            row.assigned_driver_id,
            row.assigned_vehicle_id,
            row.notes
        );
    }

    async assignDriverTransport(id, driverId, vehicleId) {
        const query = `UPDATE ${this.tableName} SET assigned_driver_id = $1, assigned_vehicle_id = $2, updated_at = NOW() WHERE id = $3 RETURNING *`;
        const row = await this.single(query, driverId, vehicleId, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_number,
            row.client_id,
            row.pickup_address,
            row.pickup_latitude,
            row.pickup_longitude,   
            row.delivery_address,
            row.delivery_latitude,
            row.delivery_longitude,
            row.cargo_type,
            row.cargo_weight,
            row.cargo_valume,
            row.pickup_date,
            row.delivery_date,
            row.distance,
            row.status,
            row.price,
            row.assigned_driver_id,
            row.assigned_vehicle_id,
            row.notes
        );
    }

    async getOrdersByClientId(clientId) {
        const query = `SELECT id, order_number, client_id, pickup_address, pickup_latitude, pickup_longitude, delivery_address, delivery_latitude, delivery_longitude, cargo_type, cargo_weight, cargo_valume, pickup_date, delivery_date, distance, status, price, assigned_driver_id, assigned_vehicle_id, notes FROM ${this.tableName} WHERE client_id = $1`;
        const rows = await this.multiple(query, clientId);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_number,
            row.client_id,
            row.pickup_address,
            row.pickup_latitude,
            row.pickup_longitude,   
            row.delivery_address,
            row.delivery_latitude,
            row.delivery_longitude,
            row.cargo_type,
            row.cargo_weight,
            row.cargo_valume,
            row.pickup_date,
            row.delivery_date,
            row.distance,
            row.status,
            row.price,
            row.assigned_driver_id,
            row.assigned_vehicle_id,
            row.notes
        ));
    }

    async getOrdersByDriverId(driverId) {
        const query = `SELECT id, order_number, client_id, pickup_address, pickup_latitude, pickup_longitude, delivery_address, delivery_latitude, delivery_longitude, cargo_type, cargo_weight, cargo_valume, pickup_date, delivery_date, distance, status, price, assigned_driver_id, assigned_vehicle_id, notes FROM ${this.tableName} WHERE assigned_driver_id = $1`;
        const rows = await this.multiple(query, driverId);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_number,
            row.client_id,
            row.pickup_address,
            row.pickup_latitude,
            row.pickup_longitude,   
            row.delivery_address,
            row.delivery_latitude,
            row.delivery_longitude,
            row.cargo_type,
            row.cargo_weight,
            row.cargo_valume,
            row.pickup_date,
            row.delivery_date,
            row.distance,
            row.status,
            row.price,
            row.assigned_driver_id,
            row.assigned_vehicle_id,
            row.notes
        ));
    }

    async getOrdersByStatus(status) {
        const query = `SELECT id, order_number, client_id, pickup_address, pickup_latitude, pickup_longitude, delivery_address, delivery_latitude, delivery_longitude, cargo_type, cargo_weight, cargo_valume, pickup_date, delivery_date, distance, status, price, assigned_driver_id, assigned_vehicle_id, notes FROM ${this.tableName} WHERE status = $1`;
        const rows = await this.multiple(query, status);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_number,
            row.client_id,
            row.pickup_address,
            row.pickup_latitude,
            row.pickup_longitude,   
            row.delivery_address,
            row.delivery_latitude,
            row.delivery_longitude,
            row.cargo_type,
            row.cargo_weight,
            row.cargo_valume,
            row.pickup_date,
            row.delivery_date,
            row.distance,
            row.status,
            row.price,
            row.assigned_driver_id,
            row.assigned_vehicle_id,
            row.notes
        ));
    }

    async createCalculatePrice(distance, cargo_weight, cargo_valume) {
        const baseRatePerKm = 1.5;
        const weightSurcharge = cargo_weight > 100 ? 0.5 : 0;
        const volumeSurcharge = cargo_valume > 1 ? 0.3 : 0;
        const price = distance * (baseRatePerKm + weightSurcharge + volumeSurcharge);
        return parseFloat(price.toFixed(2));
    }
}

const ordersRepository = new OrdersRepository();
export { ordersRepository };