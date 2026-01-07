import joi from 'joi';

const createVehicleDto = joi.object({
    vehicle_number: joi.string().min(3).max(15).required(),
    vehicle_type: joi.string().valid('bus', 'truck', 'van', 'car').required(),
    brand: joi.string().min(2).max(30).required(),
    model: joi.string().min(1).max(30).required(),
    year: joi.number().integer().min(1900).max(new Date().getFullYear()).required(),
    capacity: joi.number().integer().min(1).required(),
    status: joi.string().valid('available', 'busy', 'maintenance').default('available'),
    fuel_type: joi.string().valid('diesel', 'petrol', 'electric', 'hybrid').required(),
    current_driver_id: joi.string().uuid().allow(null).optional()
})

export {createVehicleDto}