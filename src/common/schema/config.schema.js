import joi from 'joi';

const configSchema = joi.object({
    PORT: joi.number().min(1000).max(9999).default(7777),
    JWT_ACCESS_SECRET: joi.string().required(),
    JWT_REFRESH_SECRET: joi.string().required(),
    JWT_ACC_TIME: joi.number().required(),
    JWT_REF_TIME: joi.number().required()
});

export {configSchema}