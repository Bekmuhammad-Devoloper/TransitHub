import joi from 'joi';

const updateUserDto = joi.object({
    full_name: joi.string().min(3).max(30).optional(),
    email: joi.string().email().optional(),
    password: joi.string().min(6).max(30).optional(),
    phone: joi.string().min(10).max(15).optional(),
    role: joi.string().valid('admin', 'manager', 'driver', 'client').optional(),
    status: joi.string().valid('active', 'inactive').optional()
}).min(1);

export {updateUserDto}