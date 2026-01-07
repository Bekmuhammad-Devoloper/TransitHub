import {BaseRepository} from "../../lib/sql_connection.js";
import { VehicleMaintenanceEntity } from "./entity/vehicle.maintenance.js";

class VehicleMaintenanceRepository extends BaseRepository {
    constructor() {
        super();
        this.tableName = 'vehicle_maintenance';
        this.entity = VehicleMaintenanceEntity;
    }

    #mapRowToEntity(row) {
        return new this.entity(
            row.id,
            row.vehicle_id,
            row.maintenance_type,
            row.maintenance_date,
            row.next_maintenance_date,
            row.mileage,
            row.cost,
            row.service_provider,
            row.description,
            row.status,
            row.created_at,
            row.updated_at
        );
    }

    async findAll() {
        const query = `SELECT id, vehicle_id, maintenance_type, maintenance_date, next_maintenance_date, mileage, cost, service_provider, description, status, created_at, updated_at FROM ${this.tableName} ORDER BY created_at DESC`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => this.#mapRowToEntity(row));
    }

    async findById(id) {
        const query = `SELECT id, vehicle_id, maintenance_type, maintenance_date, next_maintenance_date, mileage, cost, service_provider, description, status, created_at, updated_at FROM ${this.tableName} WHERE id = $1`;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return this.#mapRowToEntity(row);
    }

    async create(data) {
        const query = `INSERT INTO ${this.tableName} (vehicle_id, maintenance_type, maintenance_date, next_maintenance_date, mileage, cost, service_provider, description, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`;
        const row = await this.single(
            query,
            data.vehicle_id,
            data.maintenance_type,
            data.maintenance_date,
            data.next_maintenance_date || null,
            data.mileage,
            data.cost,
            data.service_provider || null,
            data.description || null,
            data.status || 'pending'
        );
        if (!row) {
            return null;
        }
        return this.#mapRowToEntity(row);
    }

    async update(id, updateData) {
        const fields = [];
        const values = [];
        let index = 1;
        for (const key in updateData) {
            fields.push(`${key} = $${index}`);
            values.push(updateData[key]);
            index++;
        }
        values.push(id);
        const query = `UPDATE ${this.tableName} SET ${fields.join(', ')} WHERE id = $${index} RETURNING *`;
        const row = await this.single(query, ...values);
        if (!row) {
            return null;
        }
        return this.#mapRowToEntity(row);
    }

    async delete(id) {
        const query = `DELETE FROM ${this.tableName} WHERE id = $1 RETURNING *`;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return this.#mapRowToEntity(row);
    }

    async findByVehicleId(vehicleId) {
        const query = `SELECT id, vehicle_id, maintenance_type, maintenance_date, next_maintenance_date, mileage, cost, service_provider, description, status, created_at, updated_at FROM ${this.tableName} WHERE vehicle_id = $1 ORDER BY maintenance_date DESC`;
        const rows = await this.multiple(query, vehicleId);
        if (!rows) {
            return [];
        }
        return rows.map(row => this.#mapRowToEntity(row));
    }

    async findUpcoming(days = 30) {
        const query = `SELECT id, vehicle_id, maintenance_type, maintenance_date, next_maintenance_date, mileage, cost, service_provider, description, status, created_at, updated_at FROM ${this.tableName} WHERE next_maintenance_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '${days} days' ORDER BY next_maintenance_date ASC`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => this.#mapRowToEntity(row));
    }

    async findDueSoon(days = 7) {
        const query = `SELECT id, vehicle_id, maintenance_type, maintenance_date, next_maintenance_date, mileage, cost, service_provider, description, status, created_at, updated_at FROM ${this.tableName} WHERE next_maintenance_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '${days} days' ORDER BY next_maintenance_date ASC`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => this.#mapRowToEntity(row));
    }

    async findOverdue() {
        const query = `SELECT id, vehicle_id, maintenance_type, maintenance_date, next_maintenance_date, mileage, cost, service_provider, description, status, created_at, updated_at FROM ${this.tableName} WHERE next_maintenance_date < CURRENT_DATE AND status != 'completed' ORDER BY next_maintenance_date ASC`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => this.#mapRowToEntity(row));
    }
}

const vehicleMaintenanceRepository = new VehicleMaintenanceRepository();
export { vehicleMaintenanceRepository };