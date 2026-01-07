import { RoutesEntity } from "./entity/routes.entity.js";
import { BaseRepository } from "../../lib/sql_connection.js";

class RoutesRepository extends BaseRepository {
    constructor() {
        super();
        this.tableName = 'routes';
        this.entity = RoutesEntity;
    }

    async findAll() {
        const query = ` SELECT id, order_id, driver_id, vehicle_id, start_time, end_time, planned_distance, actual_distance, fuel_consumed, status, route_points FROM ${this.tableName} `;
        const rows = await this.multiple(query);
        return rows.map(row => new this.entity(
            row.id,
            row.order_id,
            row.driver_id,
            row.vehicle_id,
            row.start_time,
            row.end_time,
            row.planned_distance,
            row.actual_distance,
            row.fuel_consumed,
            row.status,
            row.route_points
        ));
    }

    async findById(id) {
        const query = ` SELECT id, order_id, driver_id, vehicle_id, start_time, end_time, planned_distance, actual_distance, fuel_consumed, status, route_points FROM ${this.tableName} WHERE id = $1 `;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_id,
            row.driver_id,
            row.vehicle_id,
            row.start_time,
            row.end_time,
            row.planned_distance,
            row.actual_distance,
            row.fuel_consumed,
            row.status,
            row.route_points
        );
    }

    async create(data) {
        const { order_id, driver_id, vehicle_id, start_time, end_time, planned_distance, actual_distance, fuel_consumed, status, route_points } = data;
        const query = ` INSERT INTO ${this.tableName} (order_id, driver_id, vehicle_id, start_time, end_time, planned_distance, actual_distance, fuel_consumed, status, route_points) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING * `;
        const row = await this.single(query, order_id, driver_id, vehicle_id, start_time, end_time, planned_distance, actual_distance, fuel_consumed, status, JSON.stringify(route_points));
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_id,
            row.driver_id,
            row.vehicle_id,
            row.start_time,
            row.end_time,
            row.planned_distance,
            row.actual_distance,
            row.fuel_consumed,
            row.status,
            row.route_points
        );
    }

    async update(id, data) {
        const fields = [];
        const values = [];
        let paramIndex = 1;
        
        if (data.order_id !== undefined) { fields.push(`order_id = $${paramIndex++}`); values.push(data.order_id); }
        if (data.driver_id !== undefined) { fields.push(`driver_id = $${paramIndex++}`); values.push(data.driver_id); }
        if (data.vehicle_id !== undefined) { fields.push(`vehicle_id = $${paramIndex++}`); values.push(data.vehicle_id); }
        if (data.start_time !== undefined) { fields.push(`start_time = $${paramIndex++}`); values.push(data.start_time); }
        if (data.end_time !== undefined) { fields.push(`end_time = $${paramIndex++}`); values.push(data.end_time); }
        if (data.planned_distance !== undefined) { fields.push(`planned_distance = $${paramIndex++}`); values.push(data.planned_distance); }
        if (data.actual_distance !== undefined) { fields.push(`actual_distance = $${paramIndex++}`); values.push(data.actual_distance); }
        if (data.fuel_consumed !== undefined) { fields.push(`fuel_consumed = $${paramIndex++}`); values.push(data.fuel_consumed); }
        if (data.status !== undefined) { fields.push(`status = $${paramIndex++}`); values.push(data.status); }
        if (data.route_points !== undefined) { fields.push(`route_points = $${paramIndex++}`); values.push(JSON.stringify(data.route_points)); }
        
        if (fields.length === 0) return null;
        
        values.push(id);
        const query = `UPDATE ${this.tableName} SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
        const row = await this.single(query, ...values);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_id,
            row.driver_id,
            row.vehicle_id,
            row.start_time,
            row.end_time,
            row.planned_distance,
            row.actual_distance,
            row.fuel_consumed,
            row.status,
            row.route_points
        );
    }

    async delete(id) {
        const query = ` DELETE FROM ${this.tableName} WHERE id = $1 RETURNING * `;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_id,
            row.driver_id,
            row.vehicle_id,
            row.start_time,
            row.end_time,
            row.planned_distance,
            row.actual_distance,
            row.fuel_consumed,
            row.status,
            row.route_points
        );
    }

    async start(id, start_time, status) {
        const query = ` UPDATE ${this.tableName} SET start_time = $1, status = $2 WHERE id = $3 RETURNING * `;
        const row = await this.single(query, start_time, status, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_id,
            row.driver_id,
            row.vehicle_id,
            row.start_time,
            row.end_time,
            row.planned_distance,
            row.actual_distance,
            row.fuel_consumed,
            row.status,
            row.route_points
        );
    }

    async complete(id, end_time, actual_distance, fuel_consumed, status) {
        const query = ` UPDATE ${this.tableName} SET end_time = $1, actual_distance = $2, fuel_consumed = $3, status = $4 WHERE id = $5 RETURNING * `;
        const row = await this.single(query, end_time, actual_distance, fuel_consumed, status, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_id,
            row.driver_id,
            row.vehicle_id,
            row.start_time,
            row.end_time,
            row.planned_distance,
            row.actual_distance,
            row.fuel_consumed,
            row.status,
            row.route_points
        );
    }

    async active() {
        const query = ` SELECT id, order_id, driver_id, vehicle_id, start_time, end_time, planned_distance, actual_distance, fuel_consumed, status, route_points FROM ${this.tableName} WHERE status IN ('planned', 'started') `;
        const rows = await this.multiple(query);
        return rows.map(row => new this.entity(
            row.id,
            row.order_id,
            row.driver_id,
            row.vehicle_id,
            row.start_time,
            row.end_time,
            row.planned_distance,
            row.actual_distance,
            row.fuel_consumed,
            row.status,
            row.route_points
        ));
    }

    async tracking(id) {
        const query = ` SELECT id, order_id, driver_id, vehicle_id, start_time, end_time, planned_distance, actual_distance, fuel_consumed, status, route_points FROM ${this.tableName} WHERE id = $1 `;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_id,
            row.driver_id,
            row.vehicle_id,
            row.start_time,
            row.end_time,
            row.planned_distance,
            row.actual_distance,
            row.fuel_consumed,
            row.status,
            row.route_points
        );
    }
}


const routesRepository = new RoutesRepository();
export { routesRepository };