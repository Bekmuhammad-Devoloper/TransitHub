import { CustomError } from "../lib/customError.js";

class GuardMiddleware {
    verifyRole(...roles) {
        return async function (req, res, next) {
            try {
                if (roles.length === 0) {
                    return next();
                }
                const currentUser = req.user;
                console.log('🔐 Guard middleware - checking roles');
                console.log('📋 Required roles:', roles);
                console.log('👤 Current user:', currentUser);
                
                if (!currentUser) {
                    throw new CustomError(500, 'Current user not found');
                }
                
                console.log('🎭 User role:', currentUser.role);
                
                if (!roles.includes(currentUser.role)) {
                    throw new CustomError(403, 'Access denied');
                }
                
                console.log('✅ Role check passed');
                next();
            } catch (error) {
                console.error('❌ Guard middleware error:', error);
                next(error);
            }
        }
    }
}

const guardMiddleware = new GuardMiddleware();
export { guardMiddleware };