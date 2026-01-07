import joi from 'joi';

const updateRouteDto = joi.object({
    order_id: joi.number().integer().optional(),
    driver_id: joi.number().integer().optional(),
    vehicle_id: joi.number().integer().optional(),
    start_time: joi.date().optional(),
    end_time: joi.date().optional(),
    planned_distance: joi.number().precision(2).min(0).optional(),
    actual_distance: joi.number().precision(2).min(0).optional(),
    fuel_consumed: joi.number().precision(2).min(0).optional(),
    status: joi.string().valid('planned', 'started', 'completed', 'cancelled').max(50).optional(),
    route_points: joi.array().items(
        joi.object({
            latitude: joi.number().precision(6).required(),
            longitude: joi.number().precision(6).required()
        })
    ).optional()
}).min(1);

export { updateRouteDto };
