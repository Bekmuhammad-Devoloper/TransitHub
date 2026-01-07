import joi from 'joi'

const createDriverDto = joi.object({
    user_id: joi.string().uuid().required(),
    license_number: joi.string().required(),
    license_category: joi.string().optional().default('B'),
    license_expiry: joi.date().required(),
    experience_years: joi.number().integer().min(0).optional().default(0),
    raiting: joi.number().min(0).max(5).optional().default(0),
    current_status: joi.string().valid('available', 'off_duty', 'on_trip').optional().default('available'),
    assigned_vehicle_id: joi.number().integer().optional().allow(null).default(null)
})

export { createDriverDto };