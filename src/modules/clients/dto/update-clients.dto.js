import Joi from 'joi';

const updateClientDto = Joi.object({
    user_id: Joi.string().uuid().optional(),
    company_name: Joi.string().max(100).optional(),
    inn: Joi.string().max(20).optional(),
    address: Joi.string().max(255).optional(),
    balance: Joi.number().precision(2).min(0).optional(),
    discount_percent: Joi.number().precision(2).min(0).max(100).optional()
}).min(1);

export { updateClientDto };