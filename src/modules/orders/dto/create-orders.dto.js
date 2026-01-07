import joi from 'joi';

const createOrderDto = joi.object({
    order_number: joi.string().max(50).optional(), // Auto-generate if not provided
    client_id: joi.string().uuid().required(),
    pickup_address: joi.string().max(255).required(),
    pickup_latitude: joi.number().precision(8).optional().allow(null),
    pickup_longitude: joi.number().precision(8).optional().allow(null),
    delivery_address: joi.string().max(255).required(),
    delivery_latitude: joi.number().precision(8).optional().allow(null),
    delivery_longitude: joi.number().precision(8).optional().allow(null),
    cargo_type: joi.string().max(100).optional().allow(null, ''),
    cargo_weight: joi.number().precision(2).min(0).optional().allow(null),
    cargo_valume: joi.number().precision(2).min(0).optional().allow(null),
    pickup_date: joi.date().optional().allow(null),
    delivery_date: joi.date().optional().allow(null),
    distance: joi.number().precision(2).min(0).optional().allow(null),
    status: joi.string().valid('pending', 'in_progress', 'confirmed', 'delivered', 'cancelled').default('pending'),
    price: joi.number().precision(2).min(0).optional().allow(null),
    assigned_driver_id: joi.string().uuid().optional().allow(null),
    assigned_vehicle_id: joi.string().uuid().optional().allow(null),
    notes: joi.string().max(500).optional().allow(null, '')
});

export { createOrderDto };
