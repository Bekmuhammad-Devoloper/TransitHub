import joi from 'joi';

const createNotificationDto = joi.object({
    user_id: joi.string().uuid().required(),
    notification_type: joi.string().valid('order', 'payment', 'maintenance', 'system').required(),
    title: joi.string().max(100).required(),
    message: joi.string().max(500).required(),
    is_read: joi.boolean().default(false),
    related_id: joi.string().uuid().optional(),
    related_type: joi.string().valid('order', 'payment', 'vehicle').required()
});

export { createNotificationDto };
