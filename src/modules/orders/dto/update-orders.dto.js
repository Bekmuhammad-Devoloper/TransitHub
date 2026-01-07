import joi from 'joi';

const updateOrderDto = joi.object({
    order_number: joi.string().max(50).optional(),
    client_id: joi.number().integer().optional(),
    pickup_address: joi.string().max(255).optional(),
    pickup_latitude: joi.number().precision(6).optional(),
    pickup_longitude: joi.number().precision(6).optional(),
    delivery_address: joi.string().max(255).optional(),
    delivery_latitude: joi.number().precision(6).optional(),
    delivery_longitude: joi.number().precision(6).optional(),
    cargo_type: joi.string().max(100).optional(),
    cargo_weight: joi.number().precision(2).min(0).optional(),
    cargo_valume: joi.number().precision(2).min(0).optional(),
    pickup_date: joi.date().optional(),
    delivery_date: joi.date().optional(),
    distance: joi.number().precision(2).min(0).optional(),
    status: joi.string().valid('pending', 'in_progress', 'confirmed', 'delivered', 'cancelled').max(50).optional(),
    price: joi.number().precision(2).min(0).optional(),
    assigned_driver_id: joi.number().integer().optional(),
    assigned_vehicle_id: joi.number().integer().optional(),
    notes: joi.string().max(500).optional()
}).min(1);

export { updateOrderDto };
