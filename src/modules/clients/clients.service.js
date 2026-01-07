import { CustomError } from '../../lib/customError.js';
import { clientsRepository } from './clients.repository.js';
import { ResData } from '../../lib/resData.js';
import { validator } from '../../lib/validator.js';
import { createClientDto } from './dto/create-clients.dto.js';
import { updateClientDto } from './dto/update-clients.dto.js';
import {userService} from '../users/users.service.js';

class ClientsService {
    #clientsRepository
    #userService
    constructor(clientsRepository, userService) {
        this.#clientsRepository = clientsRepository;
        this.#userService = userService;
    }

    async create(dto) {
        const value = validator(createClientDto, dto);
        const user = await this.#userService.getById(value.user_id);
        if (!user) {
            throw new CustomError(404, 'User not found');
        }
        const newClient = await this.#clientsRepository.create({
            user_id: value.user_id,
            company_name: value.company_name,
            inn: value.inn,
            address: value.address,
            balance: value.balance,
            discount_percent: value.discount_percent
        });
        const response = new ResData(201, 'Client created successfully', newClient);
        return response;
    }

    async getAll() {
        const clients = await this.#clientsRepository.findAll();
        const response = new ResData(200, 'Clients retrieved successfully', clients);
        return response;
    }

    async getById(id) {
        const client = await this.#clientsRepository.findById(id);
        const response = new ResData(200, 'Client retrieved successfully', client);
        return response;
    }

    async update(id, dto) {
        const value = validator(updateClientDto, dto);
        const user = await this.#userService.getById(value.user_id);
        if (value.user_id && !user) {
            throw new CustomError(404, 'User not found');
        }
        const updateData = {}
        if (value.user_id) updateData.user_id = value.user_id;
        if (value.company_name) updateData.company_name = value.company_name;
        if (value.inn) updateData.inn = value.inn;
        if (value.address) updateData.address = value.address;
        if (value.balance) updateData.balance = value.balance;
        if (value.discount_percent) updateData.discount_percent = value.discount_percent;
        const updatedClient = await this.#clientsRepository.update(id, updateData);
        const response = new ResData(200, 'Client updated successfully', updatedClient);
        return response;
    }

    async delete(id) {
        const client = await this.#clientsRepository.findById(id);
        if (!client) {
            throw new CustomError(404, 'Client not found');
        }
        const user = await this.#userService.getById(client.user_id);
        if (user) {
            await this.#userService.delete(client.user_id);
        }
        const deletedClient = await this.#clientsRepository.delete(id);
        const response = new ResData(200, 'Client deleted successfully', deletedClient);
        return response;
    }

    async getClientOrders(id) {
        const client = await this.#clientsRepository.findById(id);
        if (!client) {
            throw new CustomError(404, 'Client not found');
        }
        const orders = await this.#clientsRepository.getClientOrders(id);
        const response = new ResData(200, 'Client orders retrieved successfully', orders);
        return response;
    }

    async getClientBalance(id) {
        const client = await this.#clientsRepository.findById(id);
        if (!client) {
            throw new CustomError(404, 'Client not found');
        }
        const response = new ResData(200, 'Client balance retrieved successfully', { balance: client.balance });
        return response;
    }

    async updateClientBalance(id, newBalance) {
        const client = await this.#clientsRepository.findById(id);
        if (!client) {
            throw new CustomError(404, 'Client not found');
        }
        const updatedClient = await this.#clientsRepository.updateClientBalance(id, newBalance);
        const response = new ResData(200, 'Client balance updated successfully', updatedClient);
        return response;
    }
}

const clientsService = new ClientsService(clientsRepository, userService);
export { clientsService };