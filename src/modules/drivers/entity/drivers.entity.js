import { v4 as uuidv4 } from 'uuid';

class DriversEntity{
    constructor(id, user_id, license_number, license_category, license_expiry, experience_years, raiting, current_status, assigned_vehicle_id, created_at, updated_at) {
        this.id = id || uuidv4();
        this.user_id = user_id;
        this.license_number = license_number;
        this.license_category = license_category;
        this.license_expiry = license_expiry;
        this.experience_years = experience_years;
        this.raiting = raiting;
        this.current_status = current_status;
        this.assigned_vehicle_id = assigned_vehicle_id;
        this.created_at = created_at || new Date().toISOString();
        this.updated_at = updated_at || new Date().toISOString();
    }
}

export { DriversEntity };