import joi from 'joi';

const createPaymentDto = joi.object({
    order_id: joi.string().uuid().required(),
    client_id: joi.string().uuid().required(),
    amount: joi.number().precision(2).min(0).required(),
    payment_type: joi.string().valid('cash', 'card', 'transfer', 'overdue').max(50).required(),
    payment_status: joi.string().valid('pending', 'completed', 'overdue').max(50).required(),
    payment_date: joi.date().required(),
    invoice_number: joi.string().max(100).optional(),
    notes: joi.string().max(500).optional()
});

export { createPaymentDto };