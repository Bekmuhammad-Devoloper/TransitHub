class OrdersEntity{
    constructor(id,order_number,client_id,pickup_address,pickup_latitude,pickup_longitude,delivery_address,delivery_latitude,delivery_longitude,
        cargo_type,cargo_weight,cargo_valume,pickup_date,delivery_date,distance,status,price,
        assigned_driver_id, assigned_vehicle_id, notes) {
        this.id = id;
        this.order_number = order_number;
        this.client_id = client_id;
        this.pickup_address = pickup_address;
        this.pickup_latitude = pickup_latitude;
        this.pickup_longitude = pickup_longitude;
        this.delivery_address = delivery_address;
        this.delivery_latitude = delivery_latitude;
        this.delivery_longitude = delivery_longitude;
        this.cargo_type = cargo_type;
        this.cargo_weight = cargo_weight;
        this.cargo_valume = cargo_valume;
        this.pickup_date = pickup_date;
        this.delivery_date = delivery_date;
        this.distance = distance;
        this.status = status;
        this.price = price;
        this.assigned_driver_id = assigned_driver_id;
        this.assigned_vehicle_id = assigned_vehicle_id;
        this.notes = notes;
    }
}

export {OrdersEntity};