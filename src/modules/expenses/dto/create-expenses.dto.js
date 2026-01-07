import joi from 'joi';

const createExpenseDto = joi.object({
    vehicle_id: joi.string().uuid().required(),
    route_id: joi.string().uuid().required(),
    expense_type: joi.string().valid('fuel', 'maintenance', 'toll', 'other', 'repair').max(50).required(),
    amount: joi.number().precision(2).min(0).required(),
    expense_date: joi.date().required(),
    description: joi.string().max(500).optional(),
    receipt_image: joi.string().uri().optional(),
    created_by: joi.string().uuid().required()
});

export { createExpenseDto };
