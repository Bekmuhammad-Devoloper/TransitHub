import { PaymentEntity } from "./entity/payments.entity.js";
import { BaseRepository } from "../../lib/sql_connection.js";

class PaymentsRepository extends BaseRepository {
    constructor() {
        super();
        this.tableName = 'payments';
        this.entity = PaymentEntity;
    }

    async findAll() {
        const query = ` SELECT id, order_id, amount, payment_type, payment_date, payment_status, invoice_number, notes FROM ${this.tableName} `;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        ));
    }

    async findById(id) {
        const query = ` SELECT id, order_id, amount, payment_type, payment_date, payment_status, invoice_number, notes FROM ${this.tableName} WHERE id = $1 `;
        const row = await this.single(query, id);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        );
    }

    async create(order_id, client_id, amount, payment_type, payment_date, payment_status, invoice_number, notes) {
        const query = ` INSERT INTO ${this.tableName} (order_id, client_id, amount, payment_type, payment_date, payment_status, invoice_number, notes) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING * `;
        const row = await this.single(query, order_id, client_id, amount, payment_type, payment_date, payment_status, invoice_number, notes);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_id,
            row.client_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        );
    }

    async update(id, updateData) {
        // Build dynamic update query
        const fields = [];
        const values = [];
        let paramIndex = 1;
        
        if (updateData.order_id !== undefined) {
            fields.push(`order_id = $${paramIndex++}`);
            values.push(updateData.order_id);
        }
        if (updateData.client_id !== undefined) {
            fields.push(`client_id = $${paramIndex++}`);
            values.push(updateData.client_id);
        }
        if (updateData.amount !== undefined) {
            fields.push(`amount = $${paramIndex++}`);
            values.push(updateData.amount);
        }
        if (updateData.payment_type !== undefined) {
            fields.push(`payment_type = $${paramIndex++}`);
            values.push(updateData.payment_type);
        }
        if (updateData.payment_date !== undefined) {
            fields.push(`payment_date = $${paramIndex++}`);
            values.push(updateData.payment_date);
        }
        if (updateData.payment_status !== undefined) {
            fields.push(`payment_status = $${paramIndex++}`);
            values.push(updateData.payment_status);
        }
        if (updateData.invoice_number !== undefined) {
            fields.push(`invoice_number = $${paramIndex++}`);
            values.push(updateData.invoice_number);
        }
        if (updateData.notes !== undefined) {
            fields.push(`notes = $${paramIndex++}`);
            values.push(updateData.notes);
        }
        
        fields.push(`updated_at = $${paramIndex++}`);
        values.push(new Date());
        
        values.push(id);
        
        const query = `UPDATE ${this.tableName} SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
        const row = await this.single(query, ...values);
        if (!row) {
            return null;
        }
        return new this.entity(
            row.id,
            row.order_id,
            row.client_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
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
            row.client_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        );
    }

    async getPaymentsPending() {
        const query = ` SELECT id, order_id, amount, payment_type, payment_date, payment_status, invoice_number, notes FROM ${this.tableName} WHERE payment_status = 'pending' `;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_id,
            row.client_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        ));
    }

    async getPaymentsOverdue() {
        const query = ` SELECT id, order_id, amount, payment_type, payment_date, payment_status, invoice_number, notes FROM ${this.tableName} WHERE payment_status = 'overdue' `;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_id,
            row.client_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        ));
    }

    async getPaymentsByOrderId(order_id) {
        const query = ` SELECT id, order_id, amount, payment_type, payment_date, payment_status, invoice_number, notes FROM ${this.tableName} WHERE order_id = $1 `;
        const rows = await this.multiple(query, order_id);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_id,
            row.client_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        ));
    }

    async getPaymentsByClientId(client_id) {
        const query = ` SELECT id, order_id, amount, payment_type, payment_date, payment_status, invoice_number, notes FROM ${this.tableName} WHERE client_id = $1 `;
        const rows = await this.multiple(query, client_id);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_id,
            row.client_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        ));
    }

    async getPaymentsConfirm() {
        const query = ` SELECT id, order_id, amount, payment_type, payment_date, payment_status, invoice_number, notes FROM ${this.tableName} WHERE payment_status = 'paid' `;
        const rows = await this.multiple(query);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_id,
            row.client_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        ));
    }

    async findByStatus(status) {
        const query = ` SELECT id, order_id, client_id, amount, payment_type, payment_date, payment_status, invoice_number, notes FROM ${this.tableName} WHERE payment_status = $1 `;
        const rows = await this.multiple(query, status);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_id,
            row.client_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        ));
    }

    async findByClientId(clientId) {
        const query = ` SELECT id, order_id, client_id, amount, payment_type, payment_date, payment_status, invoice_number, notes FROM ${this.tableName} WHERE client_id = $1 `;
        const rows = await this.multiple(query, clientId);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_id,
            row.client_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        ));
    }

    async findByOrderId(orderId) {
        const query = ` SELECT id, order_id, client_id, amount, payment_type, payment_date, payment_status, invoice_number, notes FROM ${this.tableName} WHERE order_id = $1 `;
        const rows = await this.multiple(query, orderId);
        if (!rows) {
            return [];
        }
        return rows.map(row => new this.entity(
            row.id,
            row.order_id,
            row.client_id,
            row.amount,
            row.payment_type,
            row.payment_date,
            row.payment_status,
            row.invoice_number,
            row.notes
        ));
    }
}

const paymentsRepository = new PaymentsRepository();
export { paymentsRepository };