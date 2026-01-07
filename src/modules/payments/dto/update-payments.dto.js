import joi from 'joi';

const updatePaymentDto = joi.object({
    order_id: joi.string().uuid().optional(),
    client_id: joi.string().uuid().optional(),
    amount: joi.number().precision(2).min(0).optional(),
    payment_type: joi.string().valid('cash', 'card', 'transfer', 'overdue').max(50).optional(),
    payment_status: joi.string().valid('pending', 'completed', 'overdue').max(50).optional(),
    payment_date: joi.date().optional(),
    invoice_number: joi.string().max(100).optional(),
    notes: joi.string().max(500).optional()
}).min(1);

export { updatePaymentDto };
