class RoutesEntity {
    constructor(id, order_id, driver_id, vehicle_id, start_time, end_time, planned_distance, actual_distance, fuel_consumed, status, route_points) {
        this.id = id;
        this.order_id = order_id;
        this.driver_id = driver_id;
        this.vehicle_id = vehicle_id;
        this.start_time = start_time;
        this.end_time = end_time;
        this.planned_distance = planned_distance;
        this.actual_distance = actual_distance;
        this.fuel_consumed = fuel_consumed;
        this.status = status;
        this.route_points = route_points;
    }
}

export { RoutesEntity };
