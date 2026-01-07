import joi from 'joi';

const createUserDto = joi.object({
    full_name: joi.string().min(3).max(30).required(),
    email: joi.string().email().required(),
    password: joi.string().min(6).max(30).required(),
    phone: joi.string().min(10).max(15).required(),
    role: joi.string().valid('admin', 'manager', 'driver', 'client').default('client'),
    status: joi.string().valid('active', 'inactive').default('active')
});

export {createUserDto}