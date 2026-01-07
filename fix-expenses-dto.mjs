import fs from 'fs';

const updateExpenseContent = `import joi from 'joi';

const updateExpenseDto = joi.object({
    vehicle_id: joi.string().uuid().optional(),
    route_id: joi.string().uuid().optional(),
    expense_type: joi.string().valid('fuel', 'maintenance', 'toll', 'other', 'repair').max(50).optional(),
    amount: joi.number().precision(2).min(0).optional(),
    expense_date: joi.date().optional(),
    description: joi.string().max(500).optional(),
    receipt_image: joi.string().uri().optional(),
    created_by: joi.string().uuid().optional()
}).min(1);

export { updateExpenseDto };
`;

fs.writeFileSync('c:/Users/Onyx_PC/Desktop/TransitHub/src/modules/expenses/dto/update-expenses.dto.js', updateExpenseContent, 'utf8');
console.log('update-expenses.dto.js fixed!');
