import joi from 'joi';

const updateVehicleMaintenanceDto = joi.object({
    vehicle_id: joi.number().integer().optional(),
    maintenance_type: joi.string().max(100).optional(),
    maintenance_date: joi.date().optional(),
    next_maintenance_date: joi.date().optional(),
    mileage: joi.number().integer().min(0).optional(),
    cost: joi.number().precision(2).min(0).optional(),
    service_provider: joi.string().max(255).optional()
});

export { updateVehicleMaintenanceDto };