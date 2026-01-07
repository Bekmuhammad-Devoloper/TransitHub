import { CustomError } from '../../lib/customError.js';
import { authService } from './auth.service.js';
import { config } from '../../common/config/index.js';

class AuthController {
    #authService
    constructor(authService) {
        this.#authService = authService;
    }
    async register(req, res, next) {
        try {
            console.log('📝 Register request body:', req.body);
            const dto = req.body;
            const result = await this.#authService.register(dto);
            console.log('✅ Register result:', result);
            res.status(result.statusCode).json(result);
        } catch (error) {
            console.error('❌ Register error:', error);
            next(error);
        }
    };

    async login(req, res, next) {
        try {
            console.log('🔐 Login request body:', req.body);
            const dto = req.body;
            const result = await this.#authService.login(dto);
            console.log('✅ Login result:', result);
            res.status(result.statusCode).json(result);
        } catch (error) {
            console.error('❌ Login error:', error);
            next(error);
        }
    };

    async me(req, res, next) {
        try {
            const authHeader = req.headers['authorization'];
            if (!authHeader) {
                throw new CustomError(401, 'Authorization header missing');
            }
            const token = authHeader.split(' ')[1];
            if (!token) {
                throw new CustomError(401, 'Token missing');
            }
            const result = await this.#authService.me(token);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    };

    async logout(req, res, next) {
        try {
            res.clearCookie('accessToken')
            res.clearCookie('refreshToken')
            res.status(200).json({ status: 200, message: 'Logout successful' });
        } catch (error) {
            next(error);
        }
    };

    async refresh(req, res, next) {
        try {
            // Try to get refresh token from body first, then cookies, then Authorization header
            let refreshToken = req.body.refreshToken || 
                              (req.cookies && req.cookies.refreshToken);
            
            // If not in body or cookies, check Authorization header
            if (!refreshToken && req.headers.authorization) {
                const parts = req.headers.authorization.split(' ');
                if (parts.length === 2 && parts[0] === 'Bearer') {
                    refreshToken = parts[1];
                }
            }
            
            if (!refreshToken) {
                throw new CustomError(401, 'Refresh token missing');
            }
            const result = await this.#authService.refresh(refreshToken);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    };
    
    async forgotPassword(req, res, next) {
        try {
            const email = req.body;
            const newPassword = req.body;
            const confirmPassword = req.body;
            const result = await this.#authService.forgotPassword(email, newPassword, confirmPassword);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async changePassword(req, res, next) {
        try {
            const userId = req.user.id;
            const { oldPassword, newPassword, confirmPassword } = req.body;
            const result = await this.#authService.changePassword(userId, oldPassword, newPassword, confirmPassword);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }

    async resetPassword(req, res, next) {
        try {
            const { email, newPassword, confirmPassword } = req.body;
            const result = await this.#authService.resetPassword(email, newPassword, confirmPassword);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const authController = new AuthController(authService);
export { authController };