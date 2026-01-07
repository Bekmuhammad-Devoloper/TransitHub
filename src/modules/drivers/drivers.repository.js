import {BaseRepository} from '../../lib/sql_connection.js';
import { DriversEntity } from './entity/drivers.entity.js';

class DriversRepository extends BaseRepository {
    constructor() {
        super();
        this.tableName = 'drivers';
        this.entity = DriversEntity;
    }

    async findAll() {
        const query = `SELECT id, user_id, license_number, license_category, license_expiry, experience_years, raiting, current_status, assigned_vehicle_id, created_at, updated_at FROM ${this.tableName}`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.user_id,
            row.license_number,
            row.license_category,
            row.license_expiry,
            row.experience_years,
            row.raiting,
            row.current_status,
            row.assigned_vehicle_id,
            row.created_at,
            row.updated_at
        ));
    }

    async findById(id) {
        const query = `SELECT id, user_id, license_number, license_category, license_expiry, experience_years, raiting, current_status, assigned_vehicle_id, created_at, updated_at FROM ${this.tableName} WHERE id = $1`;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.user_id,
            row.license_number,
            row.license_category,
            row.license_expiry,
            row.experience_years,
            row.raiting,
            row.current_status,
            row.assigned_vehicle_id,
            row.created_at,
            row.updated_at
        );
    }

    async create(driverData) {
        const { user_id, license_number, license_category, license_expiry, experience_years, raiting, current_status, assigned_vehicle_id } = driverData;
        const query = `INSERT INTO ${this.tableName} (user_id, license_number, license_category, license_expiry, experience_years, raiting, current_status, assigned_vehicle_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`;
        const row = await this.single(query, user_id, license_number, license_category, license_expiry, experience_years, raiting, current_status, assigned_vehicle_id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.user_id,
            row.license_number,
            row.license_category,
            row.license_expiry,
            row.experience_years,
            row.raiting,
            row.current_status,
            row.assigned_vehicle_id,
            row.created_at,
            row.updated_at
        );
    }

    async update(id, updateData) {
        const updates = [];
        const values = [];
        let paramCounter = 1;

        if (updateData.user_id !== undefined) {
            updates.push(`user_id = $${paramCounter++}`);
            values.push(updateData.user_id);
        }
        if (updateData.license_number !== undefined) {
            updates.push(`license_number = $${paramCounter++}`);
            values.push(updateData.license_number);
        }
        if (updateData.license_category !== undefined) {
            updates.push(`license_category = $${paramCounter++}`);
            values.push(updateData.license_category);
        }
        if (updateData.license_expiry !== undefined) {
            updates.push(`license_expiry = $${paramCounter++}`);
            values.push(updateData.license_expiry);
        }
        if (updateData.experience_years !== undefined) {
            updates.push(`experience_years = $${paramCounter++}`);
            values.push(updateData.experience_years);
        }
        if (updateData.raiting !== undefined) {
            updates.push(`raiting = $${paramCounter++}`);
            values.push(updateData.raiting);
        }
        if (updateData.current_status !== undefined) {
            updates.push(`current_status = $${paramCounter++}`);
            values.push(updateData.current_status);
        }
        if (updateData.assigned_vehicle_id !== undefined) {
            updates.push(`assigned_vehicle_id = $${paramCounter++}`);
            values.push(updateData.assigned_vehicle_id);
        }

        if (updates.length === 0) {
            throw new Error('No fields to update');
        }

        updates.push(`updated_at = NOW()`);
        values.push(id);

        const query = `
            UPDATE ${this.tableName}
            SET ${updates.join(', ')}
            WHERE id = $${paramCounter}
            RETURNING *`;

        const row = await this.single(query, ...values);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.user_id,
            row.license_number,
            row.license_category,
            row.license_expiry,
            row.experience_years,
            row.raiting,
            row.current_status,
            row.assigned_vehicle_id,
            row.created_at,
            row.updated_at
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
            row.user_id,
            row.license_number,
            row.license_category,
            row.license_expiry,
            row.experience_years,
            row.raiting,
            row.current_status,
            row.assigned_vehicle_id,
            row.created_at,
            row.updated_at
        );
    }

    async getAvailableDrivers() {
        const query = `SELECT id, user_id, license_number, license_category, license_expiry, experience_years, raiting, current_status, assigned_vehicle_id, created_at, updated_at FROM ${this.tableName} WHERE current_status = 'available'`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.user_id,
            row.license_number,
            row.license_category,
            row.license_expiry,
            row.experience_years,
            row.raiting,
            row.current_status,
            row.assigned_vehicle_id,
            row.created_at,
            row.updated_at
        ));
    }

    async getStatus(id) {
        const query = `SELECT current_status FROM ${this.tableName} WHERE id = $1`;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return row.current_status;
    }
    
    async updateStatus(id, newStatus) {
        const query = `UPDATE ${this.tableName} SET current_status = $1, updated_at = NOW() WHERE id = $2 RETURNING *`;
        const row = await this.single(query, newStatus, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.user_id,
            row.license_number,
            row.license_category,
            row.license_expiry,
            row.experience_years,
            row.raiting,
            row.current_status,
            row.assigned_vehicle_id,
            row.created_at,
            row.updated_at
        );
    }

    async assignVehicle(id, vehicleId) {
        const query = `UPDATE ${this.tableName} SET assigned_vehicle_id = $1, updated_at = NOW() WHERE id = $2 RETURNING *`;
        const row = await this.single(query, vehicleId, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.user_id,
            row.license_number,
            row.license_category,
            row.license_expiry,
            row.experience_years,
            row.raiting,
            row.current_status,
            row.assigned_vehicle_id,
            row.created_at,
            row.updated_at
        );
    }

    async getDriversByVehicle(vehicleId) {
        const query = `SELECT id, user_id, license_number, license_category, license_expiry, experience_years, raiting, current_status, assigned_vehicle_id, created_at, updated_at FROM ${this.tableName} WHERE assigned_vehicle_id = $1`;
        const rows = await this.multiple(query, vehicleId);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.user_id,
            row.license_number,
            row.license_category,
            row.license_expiry,
            row.experience_years,
            row.raiting,
            row.current_status,
            row.assigned_vehicle_id,
            row.created_at,
            row.updated_at
        ));
    }

    async getDriverByUserId(userId) {
        const query = `SELECT id, user_id, license_number, license_category, license_expiry, experience_years, raiting, current_status, assigned_vehicle_id, created_at, updated_at FROM ${this.tableName} WHERE user_id = $1`;
        const row = await this.single(query, userId);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.user_id,
            row.license_number,
            row.license_category,
            row.license_expiry,
            row.experience_years,
            row.raiting,
            row.current_status,
            row.assigned_vehicle_id,
            row.created_at,
            row.updated_at
        );
    }
}

const driversRepository = new DriversRepository();
export { driversRepository };