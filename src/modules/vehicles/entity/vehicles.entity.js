class VehicleEntity {
    constructor(id,vehicle_number,vehicle_type,brand,model,year,capacity,status,fuel_type,current_driver_id) {
        this.id = id;
        this.vehicle_number = vehicle_number;
        this.vehicle_type = vehicle_type;
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.capacity = capacity;
        this.status = status;
        this.fuel_type = fuel_type;
        this.current_driver_id = current_driver_id;
        this.created_at = new Date().toLocaleString('sv-SE');
        this.updated_at = new Date().toLocaleString('sv-SE');
    }
}

export { VehicleEntity }