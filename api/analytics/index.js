import sql from "../../lib/db.js";

export default async function handler(req, res) {
  try {
    const fuel = await sql`

            SELECT
                COALESCE(SUM(actual_distance_km),0) AS distance,
                COALESCE(SUM(fuel_used_liters),0) AS fuel
            FROM transitops.trips

            WHERE fuel_used_liters IS NOT NULL;

        `;

    const active = await sql`

            SELECT COUNT(*)::int count
            FROM transitops.vehicles
            WHERE status_id = 2;

        `;

    const total = await sql`

            SELECT COUNT(*)::int count
            FROM transitops.vehicles;

        `;

    const fuelCost = await sql`

            SELECT COALESCE(SUM(amount),0) total
            FROM transitops.fuel_logs;

        `;

    const maintenance = await sql`

            SELECT COALESCE(SUM(cost),0) total
            FROM transitops.maintenance_logs;

        `;

    const expense = await sql`

            SELECT COALESCE(SUM(amount),0) total
            FROM transitops.expenses;

        `;

    const acquisition = await sql`

            SELECT COALESCE(SUM(acquisition_cost),0) total
            FROM transitops.vehicles;

        `;

    const revenue = await sql`

            SELECT
                COALESCE(SUM(revenue),0) total
            FROM transitops.trips;

        `;

    const distance = Number(fuel[0].distance);

    const litres = Number(fuel[0].fuel);

    const fuelEfficiency = litres === 0 ? 0 : (distance / litres).toFixed(1);

    const fleetUtilization =
      total[0].count === 0
        ? 0
        : ((active[0].count / total[0].count) * 100).toFixed(1);

    const operationalCost =
      Number(fuelCost[0].total) +
      Number(maintenance[0].total) +
      Number(expense[0].total);

    const vehicleROI =
      Number(acquisition[0].total) === 0
        ? 0
        : (
            ((Number(revenue[0].total) - operationalCost) /
              Number(acquisition[0].total)) *
            100
          ).toFixed(1);

    return res.json({
      success: true,

      analytics: {
        fuelEfficiency,

        fleetUtilization,

        operationalCost,

        vehicleROI,
      },
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,

      message: err.message,
    });
  }
}
