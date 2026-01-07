import Joi from 'joi';

const createClientDto = Joi.object({
    user_id: Joi.string().uuid().required(),
    company_name: Joi.string().max(100).required(),
    inn: Joi.string().max(20).required(),
    address: Joi.string().max(255).required(),
    balance: Joi.number().precision(2).min(0).required(),
    discount_percent: Joi.number().precision(2).min(0).max(100).required()
});

export { createClientDto };