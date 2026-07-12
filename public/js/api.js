// CONFIGURATION: Change USE_MOCK_DATA to false when Samarpan's Spring Boot backend is live on Port 8080
const USE_MOCK_DATA = true;
const BASE_URL = 'http://localhost:8080/api';

// MOCK SEED DATA FOR HOUR 1 & 2 FRONTEND TESTING
const mockVehicles = [
    { vehicleId: 1, registrationNumber: "WB-04-E-1234", model: "Tata Ace", vehicleType: "MINI_TRUCK", maxCapacityKg: 750, odometerKm: 12500, acquisitionCost: 450000, status: "AVAILABLE" },
    { vehicleId: 2, registrationNumber: "WB-19-J-9876", model: "Ashok Leyland", vehicleType: "HEAVY_TRUCK", maxCapacityKg: 5000, odometerKm: 84000, acquisitionCost: 1800000, status: "ON_TRIP" },
    { vehicleId: 3, registrationNumber: "WB-01-A-1111", model: "Mahindra Bolero", vehicleType: "PICKUP", maxCapacityKg: 1200, odometerKm: 45000, acquisitionCost: 750000, status: "IN_SHOP" }
];

const mockDrivers = [
    { driverId: 1, fullName: "Rajesh Sharma", licenseNumber: "DL-1420110012345", licenseCategory: "HEAVY", licenseExpiryDate: "2028-05-20", contactNumber: "9830012345", safetyScore: 98.5, status: "AVAILABLE" },
    { driverId: 2, fullName: "Amit Kumar", licenseNumber: "WB-0420150098765", licenseCategory: "LIGHT", licenseExpiryDate: "2025-11-10", contactNumber: "9123456780", safetyScore: 88.0, status: "ON_TRIP" }
];

// API CLIENT WRAPPER (Using standard property-function assignment to prevent colon errors)
const ApiClient = {
    getVehicles: async () => {
        if (USE_MOCK_DATA) {
            return Promise.resolve([...mockVehicles]);
        }
        const response = await fetch(`${BASE_URL}/vehicles`);
        return await response.json();
    },

    getDrivers: async () => {
        if (USE_MOCK_DATA) {
            return Promise.resolve([...mockDrivers]);
        }
        const response = await fetch(`${BASE_URL}/drivers`);
        return await response.json();
    },

    dispatchTrip: async (tripData) => {
        if (USE_MOCK_DATA) {
            console.log("Mock Trip Dispatched:", tripData);
            return Promise.resolve({ status: 201, message: "Trip Dispatched Successfully" });
        }
        const response = await fetch(`${BASE_URL}/trips/dispatch`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(tripData)
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || "Business Rule Violation");
        }
        return await response.json();
    }
};

export default ApiClient;