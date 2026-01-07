class VehicleMaintenanceEntity {
    constructor(id, vehicle_id, maintenance_type, description, cost, maintenance_date, created_by, created_at, updated_at) {
        this.id = id;
        this.vehicle_id = vehicle_id;
        this.maintenance_type = maintenance_type;
        this.description = description;
        this.cost = cost;
        this.maintenance_date = maintenance_date;
        this.created_by = created_by;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }
}

export { VehicleMaintenanceEntity };