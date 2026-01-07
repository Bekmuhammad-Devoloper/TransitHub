import {CustomError} from '../../lib/customError.js';
import {notificationsRepository} from './notifications.repository.js';
import {ResData} from '../../lib/resData.js';
import {validator} from '../../lib/validator.js';
import {createNotificationDto} from './dto/create-notifications.dto.js';
import { updateNotificationDto } from './dto/update-notification.dto.js';

class NotificationsService {
    #notificationsRepository
    constructor(notificationsRepository) {
        this.#notificationsRepository = notificationsRepository;
    }

    async create(dto) {
        const value = validator(createNotificationDto, dto);
        const newNotification = await this.#notificationsRepository.create(
            value.user_id,
            value.message,
            value.title,
            value.notification_type,
            value.is_read,
            value.related_id,
            value.related_type
        );
        const response = new ResData(201, 'Notification created successfully', newNotification);
        return response;
    }

    async getAll() {
        const notifications = await this.#notificationsRepository.findAll();
        const response = new ResData(200, 'Notifications retrieved successfully', notifications);
        return response;
    }

    async getById(id) {
        const notification = await this.#notificationsRepository.findById(id);
        const response = new ResData(200, 'Notification retrieved successfully', notification);
        return response;
    }

    async update(id, dto) {
        const value = validator(updateNotificationDto, dto);
        const updateData = {}
        if (value.user_id) updateData.user_id = value.user_id;
        if (value.message) updateData.message = value.message;
        if (value.title) updateData.title = value.title;
        if (value.notification_type) updateData.notification_type = value.notification_type;
        if (value.is_read) updateData.is_read = value.is_read;
        if (value.related_id) updateData.related_id = value.related_id;
        if (value.related_type) updateData.related_type = value.related_type;
        const updatedNotification = await this.#notificationsRepository.update(id, updateData);
        const response = new ResData(200, 'Notification updated successfully', updatedNotification);
        return response;
    }

    async delete(id) {
        const notification = await this.#notificationsRepository.findById(id);
        const deletedNotification = await this.#notificationsRepository.delete(id);
        const response = new ResData(200, 'Notification deleted successfully', deletedNotification);
        return response;
    }

    async updateMessageStatus(id, is_read) {
        const notification = await this.#notificationsRepository.findById(id);
        if (!notification) {
            throw new CustomError(404, 'Notification not found');
        }
        const updatedNotification = await this.#notificationsRepository.update(id, { is_read });
        const response = new ResData(200, 'Notification status updated successfully', updatedNotification);
        return response;
    }

    async findByUserId(user_id) {
        const notifications = await this.#notificationsRepository.findByUserId(user_id);
        const response = new ResData(200, 'Notifications retrieved successfully', notifications);
        return response;
    }

    async getUnread(user_id) {
        const notifications = await this.#notificationsRepository.findUnreadByUserId(user_id);
        const response = new ResData(200, 'Unread notifications retrieved successfully', notifications);
        return response;
    }

    async readAllNotifications(user_id) {
        const updatedNotifications = await this.#notificationsRepository.markAllAsReadByUserId(user_id);
        const response = new ResData(200, 'All notifications marked as read successfully', updatedNotifications);
        return response;
    }

    async deleteByUserId(user_id) {
        const deletedNotifications = await this.#notificationsRepository.deleteByUserId(user_id);
        const response = new ResData(200, 'All notifications deleted successfully', deletedNotifications);
        return response;
    }

    async deleteAll() {
        const deletedNotifications = await this.#notificationsRepository.deleteAll();
        const response = new ResData(200, 'All notifications deleted successfully', deletedNotifications);
        return response;
    }

    async getNotificationsByUserId(userId) {
        const notifications = await this.#notificationsRepository.findByUserId(userId);
        const response = new ResData(200, 'Notifications retrieved successfully', notifications);
        return response;
    }

    async getUnreadNotificationsCount(userId) {
        const count = await this.#notificationsRepository.countUnreadNotifications(userId);
        const response = new ResData(200, 'Unread notifications count retrieved successfully', { count });
        return response;
    }

    async getReadNotificationsCount(userId) {
        const allNotifications = await this.#notificationsRepository.findByUserId(userId);
        const readCount = allNotifications.filter(notification => notification.is_read).length;
        const response = new ResData(200, 'Read notifications count retrieved successfully', { count: readCount });
        return response;
    }
}

const notificationsService = new NotificationsService(notificationsRepository);
export {notificationsService};