import { CustomError } from '../../lib/customError.js';
import { paymentsService } from "./payments.service.js";

class PaymentsController {
    #paymentsService
    constructor(paymentsService) {
        this.#paymentsService = paymentsService;
    }

    async create(req, res, next) {
        try {
            const dto = req.body;
            const result = await this.#paymentsService.create(dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const result = await this.#paymentsService.getAll();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#paymentsService.getById(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = req.params.id;
            const dto = req.body;
            const result = await this.#paymentsService.update(id, dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#paymentsService.delete(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getPaymentsPending(req, res, next) {
        try {
            const result = await this.#paymentsService.getPaymentsPending();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getPaymentsOverdue(req, res, next) {
        try {
            const result = await this.#paymentsService.getPaymentsOverdue();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getPaymentsByClientId(req, res, next) {
        try {
            const clientId = req.params.clientId;
            const result = await this.#paymentsService.getPaymentsByClientId(clientId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getPaymentsByOrderId(req, res, next) {
        try {
            const orderId = req.params.orderId;
            const result = await this.#paymentsService.getPaymentsByOrderId(orderId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getPaymentsConfirm(req, res, next) {
        try {
            const result = await this.#paymentsService.getPaymentsConfirm();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const paymentsController = new PaymentsController(paymentsService);

export { paymentsController };