import joi from 'joi';

const updateVehicleDto = joi.object({
    vehicle_number: joi.string().min(3).max(15).optional(),
    vehicle_type: joi.string().valid('bus', 'truck', 'van', 'car').optional(),
    brand: joi.string().min(2).max(30).optional(),
    model: joi.string().min(1).max(30).optional(),
    year: joi.number().integer().min(1900).max(new Date().getFullYear()).optional(),
    capacity: joi.number().integer().min(1).optional(),
    status: joi.string().valid('available', 'busy', 'maintenance').optional(),
    fuel_type: joi.string().valid('diesel', 'petrol', 'electric', 'hybrid').optional(),
    current_driver_id: joi.string().optional()
}).min(1);

export {updateVehicleDto}