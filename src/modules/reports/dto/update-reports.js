import joi from 'joi';

const updateReportDto = joi.object({
    user_id: joi.number().integer().optional(),
    notification_type: joi.string().valid('info', 'warning', 'error', 'success').max(50).optional(),
    title: joi.string().max(100).optional(),
    message: joi.string().max(500).optional(),
    is_read: joi.boolean().optional(),
    related_id: joi.number().integer().optional(),
    related_type: joi.string().max(50).optional()
}).min(1);

export { updateReportDto };
