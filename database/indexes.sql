SET search_path TO transitops;

-- USERS
CREATE INDEX idx_users_email
ON users(email);

-- VEHICLES
CREATE INDEX idx_vehicle_registration
ON vehicles(registration_number);

CREATE INDEX idx_vehicle_status
ON vehicles(status_id);

CREATE INDEX idx_vehicle_type
ON vehicles(type_id);

-- DRIVERS
CREATE INDEX idx_driver_license
ON drivers(license_number);

CREATE INDEX idx_driver_status
ON drivers(status_id);

-- TRIPS
CREATE INDEX idx_trip_vehicle
ON trips(vehicle_id);

CREATE INDEX idx_trip_driver
ON trips(driver_id);

CREATE INDEX idx_trip_status
ON trips(status_id);

-- MAINTENANCE
CREATE INDEX idx_maintenance_vehicle
ON maintenance_logs(vehicle_id);

-- FUEL
CREATE INDEX idx_fuel_vehicle
ON fuel_logs(vehicle_id);

CREATE INDEX idx_fuel_trip
ON fuel_logs(trip_id);

-- EXPENSES
CREATE INDEX idx_expense_vehicle
ON expenses(vehicle_id);

CREATE INDEX idx_expense_trip
ON expenses(trip_id);