import joi from 'joi';

const createVehicleMaintenanceDto = joi.object({
    vehicle_id: joi.string().uuid().required(),
    maintenance_type: joi.string().max(100).required(),
    maintenance_date: joi.date().required(),
    next_maintenance_date: joi.date().optional().allow(null),
    mileage: joi.number().integer().min(0).required(),
    cost: joi.number().precision(2).min(0).required(),
    service_provider: joi.string().max(255).optional().allow('', null),
    description: joi.string().optional().allow('', null),
    status: joi.string().valid('completed', 'pending', 'in_progress').default('pending')
});

export { createVehicleMaintenanceDto };