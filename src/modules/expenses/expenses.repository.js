import { ExpenseEntity } from "./entity/expenses.entity.js";
import { BaseRepository } from "../../lib/sql_connection.js";

class ExpensesRepository extends BaseRepository {
    constructor() {
        super();
        this.tableName = 'expenses';
        this.entity = ExpenseEntity;
    }

    async findAll() {
        const query = `SELECT id, vehicle_id, route_id, expense_type, amount, expense_date, description, receipt_image, created_by, created_at, updated_at FROM ${this.tableName}`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.vehicle_id,
            row.route_id,
            row.expense_type,
            row.amount,
            row.expense_date,
            row.description,
            row.receipt_image,
            row.created_by,
            row.created_at,
            row.updated_at
        ));
    }

    async findById(id) {
        const query = `SELECT id, vehicle_id, route_id, expense_type, amount, expense_date, description, receipt_image, created_by, created_at, updated_at FROM ${this.tableName} WHERE id = $1`;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.vehicle_id,
            row.route_id,
            row.expense_type,
            row.amount,
            row.expense_date,
            row.description,
            row.receipt_image,
            row.created_by,
            row.created_at,
            row.updated_at
        );
    }

    async create(vehicle_id, route_id, expense_type, amount, expense_date, description, receipt_image, created_by) {
        const query = `INSERT INTO ${this.tableName} (vehicle_id, route_id, expense_type, amount, expense_date, description, receipt_image, created_by) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`;
        const row = await this.single(query, vehicle_id, route_id, expense_type, amount, expense_date, description, receipt_image, created_by);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.vehicle_id,
            row.route_id,
            row.expense_type,
            row.amount,
            row.expense_date,
            row.description,
            row.receipt_image,
            row.created_by,
            row.created_at,
            row.updated_at
        );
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
        const setString = fields.join(', ');
        const query = `UPDATE ${this.tableName} SET ${setString}, updated_at = NOW() WHERE id = $${index} RETURNING *`;
        values.push(id);
        const row = await this.single(query, ...values);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.vehicle_id,
            row.route_id,
            row.expense_type,
            row.amount,
            row.expense_date,
            row.description,
            row.receipt_image,
            row.created_by,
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
            row.vehicle_id,
            row.route_id,
            row.expense_type,
            row.amount,
            row.expense_date,
            row.description,
            row.receipt_image,
            row.created_by,
            row.created_at,
            row.updated_at
        );
    }

    async getVehicleExpenses(vehicle_id) {
        const query = `SELECT id, vehicle_id, route_id, expense_type, amount, expense_date, description, receipt_image, created_by, created_at, updated_at FROM ${this.tableName} WHERE vehicle_id = $1`;
        const rows = await this.multiple(query, vehicle_id);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.vehicle_id,
            row.route_id,
            row.expense_type,
            row.amount,
            row.expense_date,
            row.description,
            row.receipt_image,
            row.created_by,
            row.created_at,
            row.updated_at
        ));
    }

    async getExpenseType(expense_type) {
        const query = `SELECT id, vehicle_id, route_id, expense_type, amount, expense_date, description, receipt_image, created_by, created_at, updated_at FROM ${this.tableName} WHERE expense_type = $1`;
        const rows = await this.multiple(query, expense_type);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.vehicle_id,
            row.route_id,
            row.expense_type,
            row.amount,
            row.expense_date,
            row.description,
            row.receipt_image,
            row.created_by,
            row.created_at,
            row.updated_at
        ));
    }

    async getExpenseByDate() {
        const query = `SELECT id, vehicle_id, route_id, expense_type, amount, expense_date, description, receipt_image, created_by, created_at, updated_at FROM ${this.tableName} ORDER BY expense_date DESC`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.vehicle_id,
            row.route_id,
            row.expense_type,
            row.amount,
            row.expense_date,
            row.description,
            row.receipt_image,
            row.created_by,
            row.created_at,
            row.updated_at
        ));
    }

    async getExpenseSummary() {
        const query = `SELECT expense_type, SUM(amount) as total_amount FROM ${this.tableName} GROUP BY expense_type`;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => ({
            expense_type: row.expense_type,
            total_amount: row.total_amount
        }));
    }
}

const expensesRepository = new ExpensesRepository();
export { expensesRepository };