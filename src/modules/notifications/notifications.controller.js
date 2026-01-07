import { CustomError } from '../../lib/customError.js';
import { notificationsService } from "./notifications.service.js";

class NotificationsController {
    #notificationsService
    constructor(notificationsService) {
        this.#notificationsService = notificationsService;
    }

    async create(req, res, next) {
        try {
            const dto = req.body;
            const result = await this.#notificationsService.create(dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const result = await this.#notificationsService.getAll();   
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#notificationsService.getById(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = req.params.id;
            const dto = req.body;
            const result = await this.#notificationsService.update(id, dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#notificationsService.delete(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async updateMessageStatus(req, res, next) {
        try {
            const id = req.params.id;
            const { is_read } = req.body;
            const result = await this.#notificationsService.updateMessageStatus(id, is_read);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getNotificationsByUserId(req, res, next) {
        try {
            const userId = req.params.userId;
            const result = await this.#notificationsService.getNotificationsByUserId(userId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getUnreadNotificationsCount(req, res, next) {
        try {
            const userId = req.params.userId;
            const result = await this.#notificationsService.getUnreadNotificationsCount(userId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getReadNotificationsCount(req, res, next) {
        try {
            const userId = req.params.userId;
            const result = await this.#notificationsService.getReadNotificationsCount(userId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async deleteByUserId(req, res, next) {
        try {
            const userId = req.params.userId;
            const result = await this.#notificationsService.deleteByUserId(userId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async deleteAll(req, res, next) {
        try {
            const result = await this.#notificationsService.deleteAll();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const notificationsController = new NotificationsController(notificationsService);
export { notificationsController };