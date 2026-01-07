-- Drop existing drivers table if exists
DROP TABLE IF EXISTS drivers CASCADE;

-- Create drivers table with UUID
CREATE TABLE drivers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    license_number VARCHAR(100) UNIQUE NOT NULL,
    license_category VARCHAR(50) NOT NULL,
    license_expiry DATE NOT NULL,
    experience_years INT NOT NULL DEFAULT 0,
    raiting DECIMAL(3,2) DEFAULT 0.00 CHECK (raiting >= 0 AND raiting <= 5),
    current_status VARCHAR(20) NOT NULL CHECK (current_status IN ('available', 'on_trip', 'off_duty')) DEFAULT 'available',
    assigned_vehicle_id INT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_drivers_user_id ON drivers(user_id);
CREATE INDEX idx_drivers_license_number ON drivers(license_number);
CREATE INDEX idx_drivers_current_status ON drivers(current_status);
CREATE INDEX idx_drivers_assigned_vehicle ON drivers(assigned_vehicle_id);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_drivers_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_drivers_updated_at
BEFORE UPDATE ON drivers
FOR EACH ROW
EXECUTE FUNCTION update_drivers_updated_at();
