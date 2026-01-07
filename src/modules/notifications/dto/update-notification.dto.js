import joi from 'joi';

const updateNotificationDto = joi.object({
    user_id: joi.number().integer().optional(),
    notification_type: joi.string().valid('order', 'payment', 'maintenance', 'system').optional(),
    title: joi.string().max(100).optional(),
    message: joi.string().max(500).optional(),
    is_read: joi.boolean().optional(),
    related_id: joi.number().integer().optional(),
    related_type: joi.string().valid('order', 'payment', 'vehicle').optional()
});

export { updateNotificationDto };
