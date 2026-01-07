import { bcryptInstance } from "../../lib/bcrypt.js";
import { CustomError } from "../../lib/customError.js";
import { userService } from "./users.service.js";

class UserController{
    #userService
    constructor(userService) {
        this.#userService = userService;
    }

    async create(req, res, next) {
        try {
            const dto = req.body;
            try {
                const existingUser = await this.#userService.getByEmail(dto.email);
                if (existingUser.data) {
                    throw new CustomError(409, 'User with this email already exists');
                }
            } catch (error) {
                if (error.statusCode !== 404) {
                    throw error;
                }
            }
            const hash = await bcryptInstance.hash(dto.password);
            dto.password = hash;
            const result = await this.#userService.create(dto, true); // skipValidation = true (password already hashed)
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const result = await this.#userService.getAll();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = req.params.id;
            // UUID validation regex
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            if (!uuidRegex.test(id)) {
                throw new CustomError(400, 'Invalid user ID format');
            }
            const result = await this.#userService.getById(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getByEmail(req, res, next) {
        try {
            const email = req.params.email;
            const result = await this.#userService.getByEmail(email);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = req.params.id;
            // UUID validation regex
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            if (!uuidRegex.test(id)) {
                throw new CustomError(400, 'Invalid user ID format');
            }
            const dto = req.body;
            if (dto.password) {
                const hash=await bcryptInstance.hash(dto.password);
                dto.password=hash;
            }
            const result = await this.#userService.update(id, dto);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = req.params.id;
            // UUID validation regex
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            if (!uuidRegex.test(id)) {
                throw new CustomError(400, 'Invalid user ID format');
            }
            const result = await this.#userService.delete(id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async search(req, res, next) {
        try {
            const query = req.query.q || '';
            const result = await this.#userService.search(query);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const userController = new UserController(userService);

export { userController };