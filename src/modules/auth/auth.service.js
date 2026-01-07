import { jwtInstance } from '../../lib/generateToken.js';
import { bcryptInstance } from '../../lib/bcrypt.js';
import { CustomError } from '../../lib/customError.js';
import { validator } from '../../lib/validator.js';
import { loginDto } from './dto/login.dto.js';
import { registerDto } from './dto/register.dto.js';
import { ResData } from '../../lib/resData.js';
import { userService } from '../users/users.service.js';

class AuthService {
    #userService
    constructor(userService) {
        this.#userService = userService;
    }

    async register(dto) {
        console.log('🔍 Auth service - register DTO:', dto);
        const value = validator(registerDto, dto);
        console.log('✅ Validation passed:', value);
        
        const existingUser = await this.#userService.getByEmail(value.email);
        console.log('🔍 Existing user check:', existingUser);
        
        if (existingUser.data) {
            throw new CustomError(409, 'User with this email already exists');
        }
        
        const hashedPassword = await bcryptInstance.hash(value.password);
        console.log('🔐 Password hashed');
        
        const userData = {
            full_name: value.full_name,
            email: value.email,
            phone: value.phone,
            status: value.status || 'active',
            role: value.role || 'client',
            password: hashedPassword
        };
        console.log('📦 Creating user with data:', { ...userData, password: '[HIDDEN]' });
        
        const newUser = await this.#userService.create(userData, true); // true = skipValidation
        console.log('✅ User created:', newUser);
        
        const response = new ResData(201, 'User registered successfully', newUser);
        return response;
    }

    async login(dto) {
        console.log('🔐 Auth service - login DTO:', dto);
        const value = validator(loginDto, dto);
        console.log('✅ Login validation passed:', value);
        
        const { email, password } = value;
        console.log('🔍 Finding user by email:', email);
        
        const user = await this.#userService.getByEmail(email);
        console.log('👤 User found:', user);
        
        if (!user || !user.data) {
            throw new CustomError(401, 'Invalid email or password');
        }
        
        console.log('🔑 Comparing passwords...');
        const isValid = await bcryptInstance.compare(password, user.data.password);
        console.log('🔑 Password comparison result:', isValid);
        
        if (!isValid) {
            throw new CustomError(401, 'Invalid email or password');
        }
        
        const tokenData = {
            id: user.data.id,
            email: email,
        }
        console.log('🎫 Generating tokens for:', tokenData);
        
        const accessToken = jwtInstance.generateAccToken(tokenData);
        const refreshToken = jwtInstance.generateRefToken(tokenData);
        
        console.log('✅ Tokens generated successfully');
        
        const response = new ResData(200, 'Login successful', {
            user: user.data,
            token: {
                accessToken: accessToken,
                refreshToken: refreshToken
            }
        });
        return response;
    }

    async me(accessToken) {
        const payload = jwtInstance.verifyAccToken(accessToken)
        const { data } = await this.#userService.getById(payload.id)
        if (!data) {
            throw new CustomError(404, 'User not found');
        }
        const response = new ResData(200, 'User data retrieved successfully', data);
        return response;
    }

    async refresh(refreshToken) {
        const payload = jwtInstance.verifyRefToken(refreshToken);
        const {data} = await this.#userService.getById(payload.id);
        if (!data) {
            throw new CustomError(404, 'User not found');
        }
        const newAccessToken = jwtInstance.generateAccToken({ id: data.id, email: data.email });
        const newRefreshToken = jwtInstance.generateRefToken({ id: data.id, email: data.email });
        const response = new ResData(200, 'Token refreshed successfully', {
            user: data,
            token: {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken
            }
        });
        return response;
    }

    async changePassword(userId, oldPassword, newPassword,confirmPassword) {
        const user = await this.#userService.getById(userId);
        if (!user.data) {
            throw new CustomError(404, 'User not found');
        }
        const isValid = await bcryptInstance.compare(oldPassword, user.data.password);
        if (!isValid) {
            throw new CustomError(401, 'Old password is incorrect');
        }
        if (oldPassword === newPassword) {
            throw new CustomError(400, 'New password must be different from old password');
        }
        if (newPassword.length < 6) {
            throw new CustomError(400, 'New password must be at least 6 characters long');
        }
        if (newPassword!==confirmPassword) {
            throw new CustomError(400, 'New password and confirm password do not match');
        }
        const hash = await bcryptInstance.hash(newPassword);
        const payload={password:hash};
        const updatedUser = await this.#userService.update(userId, payload, true); // skipValidation = true
        const response = new ResData(200, 'Password changed successfully', updatedUser.data);
        return response;
    }

    async forgotPassword(email, newPassword, confirmPassword) {
        const user = await this.#userService.getByEmail(email);
        if (!user.data) {
            throw new CustomError(404, 'User not found');
        }
        if (newPassword.length < 6) {
            throw new CustomError(400, 'New password must be at least 6 characters long');
        }
        if (newPassword!==confirmPassword) {
            throw new CustomError(400, 'New password and confirm password do not match');
        }
        const hash = await bcryptInstance.hash(newPassword);
        const payload={password:hash};
        const updatedUser = await this.#userService.update(user.data.id, payload, true); // skipValidation = true
        const response = new ResData(200, 'Password reset successfully', updatedUser.data);
        return response;
    }

    async resetPassword(email, newPassword, confirmPassword) {
        return this.forgotPassword(email, newPassword, confirmPassword);
    }
    
}

const authService = new AuthService(userService);

export { authService };