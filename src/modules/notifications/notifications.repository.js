import { BaseRepository } from "../../lib/sql_connection.js";
import { NotificationEntity } from "./entity/notifications.entity.js";

class NotificationsRepository extends BaseRepository {
    constructor() {
        super();
        this.tableName = 'notifications';
        this.entity = NotificationEntity;
    }

    async findAll() {
        const query = `SELECT * FROM ${this.tableName}`;
        const rows = await this.multiple(query);
        if (!rows) return [];
        return rows.map(row => new this.entity(row.id, row.user_id, row.message, row.title, row.notification_type, row.is_read, row.related_id, row.related_type, row.created_at, row.updated_at));
    }

    async findById(id) {
        const query = `SELECT * FROM ${this.tableName} WHERE id = $1`;
        const row = await this.single(query, id);
        if (!row) return null;
        return new this.entity(row.id, row.user_id, row.message, row.title, row.notification_type, row.is_read, row.related_id, row.related_type, row.created_at, row.updated_at);
    }

    async create(user_id, notification_type, title, message, is_read, related_id, related_type) {
        const query = `INSERT INTO ${this.tableName} (user_id, notification_type, title, message, is_read, related_id, related_type) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`;
        const row = await this.single(query, user_id, notification_type, title, message, is_read, related_id, related_type);
        if (!row) return null;
        return new this.entity(row.id, row.user_id, row.message, row.title, row.notification_type, row.is_read, row.related_id, row.related_type, row.created_at, row.updated_at);
    }

    async update(id, updateData) {
        const fields = []; const values = []; let index = 1;
        for (const key in updateData) { fields.push(`${key} = $${index}`); values.push(updateData[key]); index++; }
        const query = `UPDATE ${this.tableName} SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $${index} RETURNING *`;
        values.push(id);
        const row = await this.single(query, ...values);
        if (!row) return null;
        return new this.entity(row.id, row.user_id, row.message, row.title, row.notification_type, row.is_read, row.related_id, row.related_type, row.created_at, row.updated_at);
    }

    async delete(id) {
        const query = `DELETE FROM ${this.tableName} WHERE id = $1 RETURNING *`;
        const row = await this.single(query, id);
        if (!row) return null;
        return new this.entity(row.id, row.user_id, row.message, row.title, row.notification_type, row.is_read, row.related_id, row.related_type, row.created_at, row.updated_at);
    }

    async getNotificationsByUserId(user_id) {
        const query = `SELECT * FROM ${this.tableName} WHERE user_id = $1 ORDER BY created_at DESC`;
        const rows = await this.multiple(query, user_id);
        if (!rows) return [];
        return rows.map(row => new this.entity(row.id, row.user_id, row.message, row.title, row.notification_type, row.is_read, row.related_id, row.related_type, row.created_at, row.updated_at));
    }

    async updateMessageStatus(id, is_read) {
        const query = `UPDATE ${this.tableName} SET is_read = $1, updated_at = NOW() WHERE id = $2 RETURNING *`;
        const row = await this.single(query, is_read, id);
        if (!row) return null;
        return new this.entity(row.id, row.user_id, row.message, row.title, row.notification_type, row.is_read, row.related_id, row.related_type, row.created_at, row.updated_at);
    }

    async getUnreadNotificationsCount(user_id) {
        const query = `SELECT COUNT(*) as unread_count FROM ${this.tableName} WHERE user_id = $1 AND is_read = false`;
        const row = await this.single(query, user_id);
        return row ? parseInt(row.unread_count, 10) : 0;
    }

    async getReadNotificationsCount(user_id) {
        const query = `SELECT COUNT(*) as read_count FROM ${this.tableName} WHERE user_id = $1 AND is_read = true`;
        const row = await this.single(query, user_id);
        return row ? parseInt(row.read_count, 10) : 0;
    }

    async deleteByUserId(user_id) {
        const query = `DELETE FROM ${this.tableName} WHERE user_id = $1`;
        await this.multiple(query, user_id);
        return true;
    }

    async deleteAll() {
        const query = `DELETE FROM ${this.tableName}`;
        await this.multiple(query);
        return true;
    }
}

const notificationsRepository = new NotificationsRepository();
export { notificationsRepository };