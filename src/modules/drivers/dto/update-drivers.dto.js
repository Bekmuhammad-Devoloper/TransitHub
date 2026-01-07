import joi from 'joi';

const updateDriverDto = joi.object({
    license_number: joi.string().optional(),
    license_category: joi.string().optional(),
    user_id: joi.string().uuid().optional(),
    license_expiry: joi.date().optional(),
    experience_years: joi.number().integer().min(0).optional(),
    raiting: joi.number().min(0).max(5).optional(),
    current_status: joi.string().valid('available', 'off_duty', 'on_trip').optional(),
    assigned_vehicle_id: joi.number().integer().optional().allow(null)
}).min(1);

export { updateDriverDto };