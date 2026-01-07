import { BaseRepository } from '../../lib/sql_connection.js';
import { ClientEntity } from './entity/clients.entity.js';

class ClientsRepository extends BaseRepository {
    constructor() {
        super();
        this.tableName = 'clients';
        this.entity = ClientEntity;
    }

    async findAll() {
        const query = `SELECT id, user_id, company_name, inn, address, balance, discount_percent, created_at, updated_at FROM ${this.tableName}`;
        const rows = await this.multiple(query);
        return rows.map(row => new this.entity(
            row.id,
            row.user_id,
            row.company_name,
            row.inn,
            row.address,
            row.balance,
            row.discount_percent,
            row.created_at,
            row.updated_at
        ));
    }

    async findById(id) {
        const query = `SELECT id, user_id, company_name, inn, address, balance, discount_percent, created_at, updated_at FROM ${this.tableName} WHERE id = $1`;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.user_id,
            row.company_name,
            row.inn,
            row.address,
            row.balance,
            row.discount_percent,
            row.created_at,
            row.updated_at
        );
    }

    async create({ user_id, company_name, inn, address, balance, discount_percent }) {
        const query = `INSERT INTO ${this.tableName} (user_id, company_name, inn, address, balance, discount_percent) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`;
        const row = await this.single(query, user_id, company_name, inn, address, balance, discount_percent);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.user_id,
            row.company_name,
            row.inn,
            row.address,
            row.balance,
            row.discount_percent,
            row.created_at,
            row.updated_at
        );
    }

    async update(id, fields) {
        const setString = Object.keys(fields).map((key, index) => `${key} = $${index + 2}`).join(', ');
        const values = [id, ...Object.values(fields)];
        const query = `UPDATE ${this.tableName} SET ${setString}, updated_at = NOW() WHERE id = $1 RETURNING *`;
        const row = await this.single(query, ...values);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.user_id,
            row.company_name,
            row.inn,
            row.address,
            row.balance,
            row.discount_percent,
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
            row.company_name,
            row.inn,
            row.address,
            row.balance,
            row.discount_percent,
            row.created_at,
            row.updated_at
        );
    }

    async getClientOrders(client_id) {
        const query = `SELECT * FROM orders WHERE client_id = $1`;
        const rows = await this.multiple(query, client_id);
        if (!rows) {
            return [];
        }
        return rows;
    }

    async getClientBalance(client_id) {
        const query = `SELECT balance FROM ${this.tableName} WHERE id = $1`;
        const row = await this.single(query, client_id);
        if (!row) {
            return null;
        }
        return row.balance;
    }

    async updateClientBalance(client_id, newBalance) {
        const query = `UPDATE ${this.tableName} SET balance = $1, updated_at = NOW() WHERE id = $2 RETURNING *`;
        const row = await this.single(query, newBalance, client_id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.user_id,
            row.company_name,
            row.inn,
            row.address,
            row.balance,
            row.discount_percent,
            row.created_at,
            row.updated_at
        );
    }
}

const clientsRepository = new ClientsRepository();
export { clientsRepository };