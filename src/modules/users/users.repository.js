import { BaseRepository } from "../../lib/sql_connection.js";
import { UserEntity } from "./entity/users.entity.js";


class UsersRepository extends BaseRepository{
    constructor() {
        super()
        this.tableName = 'users'
        this.entity = UserEntity
    }

    async findAll() {
        const query = `SELECT id, full_name, email, phone, status, role, created_at, updated_at FROM ${this.tableName}`;
        const rows = await this.multiple(query)
        return rows.map(row => new this.entity(
            row.id,
            row.full_name,
            row.email,
            row.phone,
            row.status,
            row.role,
            row.created_at,
            row.updated_at
        ));
    }

    async getById(id) {
        console.log('🗄️ UsersRepository.getById called with id:', id);
        const query = `SELECT * FROM ${this.tableName} WHERE id = $1`;
        const row = await this.single(query, id)
        console.log('🗄️ UsersRepository.getById - row from DB:', row);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.full_name,
            row.email,
            row.phone,
            row.password,
            row.status,
            row.role,
            row.created_at,
            row.updated_at
        );
    }

    async findByEmail(email) {
        const query = `SELECT * FROM ${this.tableName} WHERE email = $1`;
        const row = await this.single(query, email)
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.full_name,
            row.email,
            row.phone,
            row.password,
            row.status,
            row.role,
            row.created_at,
            row.updated_at
        );
    }

    async create(userData) {
        const { full_name, email, phone, password, status, role } = userData;
        const query = `
        INSERT INTO ${this.tableName} (full_name, email, phone, password, status, role)
        VALUES ($1, $2, $3, $4, $5, $6) 
        RETURNING id, full_name, email, phone, password, status, role, created_at, updated_at`;
        const row = await this.single(query, full_name, email, phone, password, status, role);
        return new UserEntity(
            row.id,
            row.full_name,
            row.email,
            row.phone,
            row.password,
            row.status,
            row.role,
            row.created_at,
            row.updated_at
        );
    }

    async update(id, updateData) {
        const updates = [];
        const values = [];
        let paramCounter = 1;

        if (updateData.full_name) {
            updates.push(`full_name = $${paramCounter++}`);
            values.push(updateData.full_name);
        }
        if (updateData.email) {
            updates.push(`email = $${paramCounter++}`);
            values.push(updateData.email);
        }
        if (updateData.phone) {
            updates.push(`phone = $${paramCounter++}`);
            values.push(updateData.phone);
        }
        if (updateData.password) {
            updates.push(`password = $${paramCounter++}`);
            values.push(updateData.password);
        }
        if (updateData.status) {
            updates.push(`status = $${paramCounter++}`);
            values.push(updateData.status);
        }
        if (updateData.role) {
            updates.push(`role = $${paramCounter++}`);
            values.push(updateData.role);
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
        RETURNING id, full_name, email, phone, status, role, created_at, updated_at`;
        
        const row = await this.single(query, ...values);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.full_name,
            row.email,
            row.phone,
            row.status,
            row.role,
            row.created_at,
            row.updated_at
        );
    }

    async delete(id) {
        const query = `DELETE FROM ${this.tableName} WHERE id = $1 RETURNING id, full_name, email, phone, status, role, created_at, updated_at`;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.full_name,
            row.email,
            row.phone,
            row.status,
            row.role,
            row.created_at,
            row.updated_at
        );
    }

    async search(query) {
        // Case-insensitive search by full_name, email, or phone
        const searchQuery = `
            SELECT id, full_name, email, phone, status, role, created_at, updated_at 
            FROM ${this.tableName} 
            WHERE full_name ILIKE $1 
               OR email ILIKE $1 
               OR phone ILIKE $1
            ORDER BY full_name ASC`;
        const rows = await this.multiple(searchQuery, `%${query}%`);
        return rows.map(row => new this.entity(
            row.id,
            row.full_name,
            row.email,
            row.phone,
            row.status,
            row.role,
            row.created_at,
            row.updated_at
        ));
    }
}

const usersRepository = new UsersRepository()
export { usersRepository }