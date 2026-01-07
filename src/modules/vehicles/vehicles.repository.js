import {BaseRepository} from '../../lib/sql_connection.js';
import { VehicleEntity } from './entity/vehicles.entity.js';

class VehiclesRepository extends BaseRepository {
    constructor() {
        super();
        this.tableName = 'vehicles';
        this.entity = VehicleEntity;
    }

    async findAll() {
        const query = `SELECT id, vehicle_number, vehicle_type, brand, model, year, capacity, status, fuel_type, current_driver_id, created_at, updated_at FROM ${this.tableName}`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.vehicle_number,
            row.vehicle_type,
            row.brand,
            row.model,
            row.year,
            row.capacity,
            row.status,
            row.fuel_type,
            row.current_driver_id,
            row.created_at,
            row.updated_at
        ));
    }

    async findById(id) {
        const query = `SELECT id, vehicle_number, vehicle_type, brand, model, year, capacity, status, fuel_type, current_driver_id, created_at, updated_at FROM ${this.tableName} WHERE id = $1`;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.vehicle_number,
            row.vehicle_type,
            row.brand,
            row.model,
            row.year,
            row.capacity,
            row.status,
            row.fuel_type,
            row.current_driver_id,
            row.created_at,
            row.updated_at
        );
    }

    async create(driver_id, vehicle_number, vehicle_type, brand, model, year, capacity, status, fuel_type) {
        const query = `INSERT INTO ${this.tableName} (current_driver_id, vehicle_number, vehicle_type, brand, model, year, capacity, status, fuel_type) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`;
        const row = await this.single(query, driver_id, vehicle_number, vehicle_type, brand, model, year, capacity, status, fuel_type);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.vehicle_number,
            row.vehicle_type,
            row.brand,
            row.model,
            row.year,
            row.capacity,
            row.status,
            row.fuel_type,
            row.current_driver_id,
            row.created_at,
            row.updated_at
        );
    }

    async update(id, updateData) {
        // Faqat yuborilgan maydonlarni update qilish uchun dynamic SQL
        const fields = [];
        const values = [id];
        let paramIndex = 2;

        if (updateData.vehicle_number !== undefined) {
            fields.push(`vehicle_number = $${paramIndex++}`);
            values.push(updateData.vehicle_number);
        }
        if (updateData.vehicle_type !== undefined) {
            fields.push(`vehicle_type = $${paramIndex++}`);
            values.push(updateData.vehicle_type);
        }
        if (updateData.brand !== undefined) {
            fields.push(`brand = $${paramIndex++}`);
            values.push(updateData.brand);
        }
        if (updateData.model !== undefined) {
            fields.push(`model = $${paramIndex++}`);
            values.push(updateData.model);
        }
        if (updateData.year !== undefined) {
            fields.push(`year = $${paramIndex++}`);
            values.push(updateData.year);
        }
        if (updateData.capacity !== undefined) {
            fields.push(`capacity = $${paramIndex++}`);
            values.push(updateData.capacity);
        }
        if (updateData.status !== undefined) {
            fields.push(`status = $${paramIndex++}`);
            values.push(updateData.status);
        }
        if (updateData.fuel_type !== undefined) {
            fields.push(`fuel_type = $${paramIndex++}`);
            values.push(updateData.fuel_type);
        }
        if (updateData.current_driver_id !== undefined) {
            fields.push(`current_driver_id = $${paramIndex++}`);
            values.push(updateData.current_driver_id);
        }

        // Har doim updated_at ni yangilash
        fields.push(`updated_at = NOW()`);

        if (fields.length === 1) { // Faqat updated_at
            throw new Error('No fields to update');
        }

        const query = `UPDATE ${this.tableName} SET ${fields.join(', ')} WHERE id = $1 RETURNING *`;
        console.log('🔧 Update query:', query);
        console.log('📦 Update values:', values);
        
        const row = await this.single(query, ...values);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.vehicle_number,
            row.vehicle_type,
            row.brand,
            row.model,
            row.year,
            row.capacity,
            row.status,
            row.fuel_type,
            row.current_driver_id,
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
            row.vehicle_number,
            row.vehicle_type,
            row.brand,
            row.model,
            row.year,
            row.capacity,
            row.status,
            row.fuel_type,
            row.current_driver_id,
            row.created_at,
            row.updated_at
        );
    }

    async findByDriverId(driver_id) {
        console.log('🔍 VehiclesRepository.findByDriverId - driver_id:', driver_id);
        const query = `SELECT id, vehicle_number, vehicle_type, brand, model, year, capacity, status, fuel_type, current_driver_id, created_at, updated_at FROM ${this.tableName} WHERE current_driver_id = $1`;
        console.log('📝 SQL Query:', query);
        const rows = await this.multiple(query, driver_id);
        console.log('📦 Rows from DB:', rows ? rows.length : 0, 'vehicles');
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.vehicle_number,
            row.vehicle_type,
            row.brand,
            row.model,
            row.year,
            row.capacity,
            row.status,
            row.fuel_type,
            row.current_driver_id,
            row.created_at,
            row.updated_at
        ));
    }

    async getAvailableVehicles() {
        const query = `SELECT id, vehicle_number, vehicle_type, brand, model, year, capacity, status, fuel_type, current_driver_id, created_at, updated_at FROM ${this.tableName} WHERE status = 'available'`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.vehicle_number,
            row.vehicle_type,
            row.brand,
            row.model,
            row.year,
            row.capacity,
            row.status,
            row.fuel_type,
            row.current_driver_id,
            row.created_at,
            row.updated_at
        ));
    }

    async updateStatus(id, status) {
        const query = `UPDATE ${this.tableName} SET status = $2, updated_at = NOW() WHERE id = $1 RETURNING *`;
        const row = await this.single(query, id, status);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.vehicle_number,
            row.vehicle_type,
            row.brand,
            row.model,
            row.year,
            row.capacity,
            row.status,
            row.fuel_type,
            row.current_driver_id,
            row.created_at,
            row.updated_at
        );
    }

    async search(searchQuery) {
        if (!searchQuery || searchQuery.trim() === '') {
            // Agar query bo'sh bo'lsa, barcha vehiclelarni qaytarish
            return await this.findAll();
        }
        
        const query = `
            SELECT id, vehicle_number, vehicle_type, brand, model, year, capacity, status, fuel_type, current_driver_id, created_at, updated_at 
            FROM ${this.tableName}
            WHERE 
                vehicle_number ILIKE $1 OR 
                brand ILIKE $1 OR 
                model ILIKE $1 OR
                vehicle_type ILIKE $1 OR
                CONCAT(brand, ' ', model) ILIKE $1
            ORDER BY created_at DESC
        `;
        const rows = await this.multiple(query, `%${searchQuery}%`);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.vehicle_number,
            row.vehicle_type,
            row.brand,
            row.model,
            row.year,
            row.capacity,
            row.status,
            row.fuel_type,
            row.current_driver_id,
            row.created_at,
            row.updated_at
        ));
    }
}

const vehiclesRepository = new VehiclesRepository();
export { vehiclesRepository }