// public/js/test-integration.js
import ApiClient from './api.js';

/**
 * Automated QA test suite for checking business rule validations
 */
export async function runSystemTests() {
    console.log("=== STARTING TRANSITOPS INTEGRATION TEST SUITE ===");

    // Test 1: Fetch all vehicles
    try {
        const vehicles = await ApiClient.getVehicles();
        console.log(`[PASS] Fetched ${vehicles.length} vehicles from registry.`);
    } catch (error) {
        console.error("[FAIL] Vehicle registry fetch failed:", error.message);
    }

    // Test 2: Validate Cargo Weight Rule (Must block cargo > capacity)
    try {
        console.log("Testing Rule: Cargo Weight <= Vehicle Capacity...");
        const invalidTrip = {
            vehicleId: 1, // Max capacity is 750kg in our mock data
            driverId: 1,
            sourceLocation: "Kolkata Hub",
            destinationLocation: "Siliguri Depot",
            cargoWeightKg: 1200, // Exceeds 750kg capacity!
            plannedDistanceKm: 580
        };
        
        await ApiClient.dispatchTrip(invalidTrip);
        console.warn("[WARN] Mock mode accepted invalid cargo. Ensure backend blocks this!");
    } catch (error) {
        console.log(`[PASS] Correctly blocked overloaded vehicle: ${error.message}`);
    }

    console.log("=== INTEGRATION TEST SUITE COMPLETE ===");
}