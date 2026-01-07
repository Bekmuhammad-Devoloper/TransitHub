import joi from 'joi';

const createRouteDto = joi.object({
    order_id: joi.string().uuid().required(),
    driver_id: joi.string().uuid().required(),
    vehicle_id: joi.string().uuid().required(),
    start_time: joi.date().required(),
    end_time: joi.date().required(),
    planned_distance: joi.number().precision(2).min(0).required(),
    actual_distance: joi.number().precision(2).min(0).optional(),
    fuel_consumed: joi.number().precision(2).min(0).optional(),
    status: joi.string().valid('planned', 'started', 'completed', 'cancelled').max(50).required(),
    route_points: joi.array().items(
        joi.object({
            latitude: joi.number().precision(6).required(),
            longitude: joi.number().precision(6).required()
        })
    ).required()
});

export { createRouteDto };
