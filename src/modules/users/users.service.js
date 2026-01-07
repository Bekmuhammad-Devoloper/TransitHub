import { CustomError } from '../../lib/customError.js';
import { usersRepository } from './users.repository.js';
import { bcryptInstance } from '../../lib/bcrypt.js';
import { ResData } from "../../lib/resData.js";
import { validator } from "../../lib/validator.js";
import { createUserDto } from "./dto/create-users.dto.js";
import { updateUserDto } from "./dto/update-users.dto.js";

class UserService{
    #usersRepository
    constructor(usersRepository) {
        this.#usersRepository =usersRepository;
    }

    async create(dto, skipValidation = false) {
        console.log('🔧 UserService.create called with skipValidation:', skipValidation);
        console.log('📦 UserService.create dto:', { ...dto, password: dto.password ? `[${dto.password.length} chars]` : 'undefined' });
        
        let value;
        
        if (skipValidation) {
            // Auth service dan kelgan ma'lumot - password allaqachon hash qilingan
            console.log('✅ Skipping validation - using data as-is');
            value = dto;
        } else {
            // To'g'ridan-to'g'ri create chaqirilgan - validatsiya va hash qilish kerak
            console.log('⚠️ Running validation');
            value = validator(createUserDto, dto);
            const existingUser = await this.#usersRepository.findByEmail(value.email);
            if (existingUser) {
                throw new CustomError(409, 'User with this email already exists');
            }
            value.password = await bcryptInstance.hash(value.password);
        }
        
        const newUser = await this.#usersRepository.create({
            full_name: value.full_name,
            email: value.email,
            phone: value.phone,
            status: value.status || 'active',
            role: value.role || 'client',
            password: value.password,
            created_at: new Date().toLocaleString('sv-SE'),
        });
        const response = new ResData(201, 'User created successfully', newUser);
        return response;
    }

    async getAll() {
        const users = await this.#usersRepository.findAll();
        const response=new ResData(200,'Users retrieved successfully',users);
        return response;
    }

    async getById(id) {
        console.log('👤 UserService.getById called with id:', id);
        const user = await this.#usersRepository.getById(id);
        console.log('📦 UserService.getById - user from DB:', user);
        const response=new ResData(200,'User retrieved successfully',user);
        console.log('✅ UserService.getById - response:', response);
        return response;
    }

    async getByEmail(email) {
        const user = await this.#usersRepository.findByEmail(email);
        const response=new ResData(200,'User retrieved successfully',user);
        return response;
    }

    async update(id, dto, skipValidation = false) {
        let updateData = {};
        
        if (skipValidation) {
            // Password already hashed or validation already done
            updateData = dto;
        } else {
            // Normal update flow - validate and hash password if provided
            const value = validator(updateUserDto, dto);
            if (value.full_name) updateData.full_name = value.full_name;
            if (value.email) updateData.email = value.email;
            if (value.phone) updateData.phone = value.phone;
            if (value.status) updateData.status = value.status;
            if (value.role) updateData.role = value.role;
            if (value.password) updateData.password = await bcryptInstance.hash(value.password);
        }
        
        const updatedUser = await this.#usersRepository.update(id, updateData);
        if (!updatedUser) {
            throw new CustomError(404, 'User not found');
        }
        const response=new ResData(200,'User updated successfully',updatedUser);
        return response;
    }

    async delete(id) {
        const deletedUser = await this.#usersRepository.delete(id);
        if (!deletedUser) {
            throw new CustomError(404, 'User not found');
        }
        const response=new ResData(200,'User deleted successfully',deletedUser);
        return response;
    }

    async search(query) {
        const users = await this.#usersRepository.search(query);
        const response=new ResData(200,'Users retrieved successfully',users);
        return response;
    }
}

const userService = new UserService(usersRepository);

export { userService };