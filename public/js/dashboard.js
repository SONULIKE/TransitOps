// public/js/dashboard.js
import ApiClient from './api.js';

/**
 * Calculates Fleet KPI metrics and returns data formatted for Chart.js
 */
export async function loadDashboardKpis() {
    try {
        const vehicles = await ApiClient.getVehicles();
        const drivers = await ApiClient.getDrivers();

        // 1. Calculate vehicle status distributions
        const totalVehicles = vehicles.length;
        const availableVehicles = vehicles.filter(v => v.status === 'AVAILABLE').length;
        const onTripVehicles = vehicles.filter(v => v.status === 'ON_TRIP').length;
        const inShopVehicles = vehicles.filter(v => v.status === 'IN_SHOP').length;
        const retiredVehicles = vehicles.filter(v => v.status === 'RETIRED').length;

        // 2. Compute Fleet Utilization (%) = (On Trip / Total Active Fleet) * 100
        const activeFleet = totalVehicles - retiredVehicles;
        const utilizationPercentage = activeFleet > 0 
            ? ((onTripVehicles / activeFleet) * 100).toFixed(2) 
            : 0;

        // 3. Driver availability stats
        const availableDrivers = drivers.filter(d => d.status === 'AVAILABLE').length;
        const onDutyDrivers = drivers.filter(d => d.status === 'ON_TRIP').length;

        console.log(`Fleet Utilization: ${utilizationPercentage}%`);

        // Return structured data for Chart.js and KPI summary cards
        return {
            kpiSummary: {
                totalVehicles,
                availableVehicles,
                onTripVehicles,
                inShopVehicles,
                utilizationPercentage,
                availableDrivers,
                onDutyDrivers
            },
            chartData: {
                labels: ['Available', 'On Trip', 'In Shop', 'Retired'],
                datasets: [{
                    label: 'Fleet Status Distribution',
                    data: [availableVehicles, onTripVehicles, inShopVehicles, retiredVehicles],
                    backgroundColor: ['#10B981', '#3B82F6', '#F59E0B', '#EF4444']
                }]
            }
        };
    } catch (error) {
        console.error("Error loading dashboard KPIs:", error);
        throw error;
    }
}