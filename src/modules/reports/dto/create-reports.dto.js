import joi from 'joi';

const createReportDto = joi.object({
    user_id: joi.number().integer().required(),
    notification_type: joi.string().valid('info', 'warning', 'error', 'success').max(50).required(),
    title: joi.string().max(100).required(),
    message: joi.string().max(500).required(),
    is_read: joi.boolean().required(),
    related_id: joi.number().integer().optional(),
    related_type: joi.string().max(50).optional()
});

export { createReportDto };
