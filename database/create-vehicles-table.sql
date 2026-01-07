-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Drop existing table if you want to recreate with UUID
-- DROP TABLE IF EXISTS vehicles CASCADE;

-- Create vehicles table with UUID
CREATE TABLE IF NOT EXISTS vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_number VARCHAR(15) UNIQUE NOT NULL,
    vehicle_type VARCHAR(20) NOT NULL,
    brand VARCHAR(30) NOT NULL,
    model VARCHAR(30) NOT NULL,
    year INTEGER NOT NULL,
    capacity INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'available',
    fuel_type VARCHAR(20) NOT NULL,
    current_driver_id UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (vehicle_type IN ('bus', 'truck', 'van', 'car')),
    CHECK (status IN ('available', 'busy', 'maintenance')),
    CHECK (fuel_type IN ('diesel', 'petrol', 'electric', 'hybrid')),
    CHECK (year >= 1900 AND year <= EXTRACT(YEAR FROM CURRENT_DATE)),
    CHECK (capacity > 0),
    FOREIGN KEY (current_driver_id) REFERENCES drivers(id) ON DELETE SET NULL
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_vehicles_status ON vehicles(status);
CREATE INDEX IF NOT EXISTS idx_vehicles_driver ON vehicles(current_driver_id);
CREATE INDEX IF NOT EXISTS idx_vehicles_type ON vehicles(vehicle_type);

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_vehicles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_vehicles_timestamp
BEFORE UPDATE ON vehicles
FOR EACH ROW
EXECUTE FUNCTION update_vehicles_updated_at();

COMMENT ON TABLE vehicles IS 'Stores all vehicles in the fleet';
COMMENT ON COLUMN vehicles.vehicle_number IS 'Unique vehicle registration/license plate number';
COMMENT ON COLUMN vehicles.status IS 'Vehicle status: available, busy, maintenance';
