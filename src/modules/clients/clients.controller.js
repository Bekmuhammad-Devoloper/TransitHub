import { clientsService } from "./clients.service.js";
import { CustomError } from "../../lib/customError.js";

class ClientsController {
    #clientsService
    constructor(clientsService) {
        this.#clientsService = clientsService;
    }

    async create(req, res, next) {
        try {
            const dto = req.body;
            const result = await this.#clientsService.create(dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const result = await this.#clientsService.getAll();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#clientsService.getById(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = req.params.id;
            const dto = req.body;
            const result = await this.#clientsService.update(id, dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#clientsService.delete(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getClientOrders(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#clientsService.getClientOrders(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getClientBalance(req, res, next) {
        try {
            const id = req.params.id;
            const result = await this.#clientsService.getClientBalance(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async updateClientBalance(req, res, next) {
        try {
            const id = req.params.id;
            const { balance } = req.body;
            if (balance === undefined || balance === null) {
                throw new CustomError(400, 'Balance is required');
            }
            const result = await this.#clientsService.updateClientBalance(id, balance);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getClientOrders(req, res, next) {
        try {
            const clientId = req.params.id;
            const result = await this.#clientsService.getClientOrders(clientId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getClientBalance(req, res, next) {
        try {
            const clientId = req.params.id;
            const result = await this.#clientsService.getClientBalance(clientId);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const clientsController = new ClientsController(clientsService);
export { clientsController };