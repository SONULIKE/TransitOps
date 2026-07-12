import sql from "../../lib/db.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      message: "Method Not Allowed",
    });
  }

  try {
    const [
      activeVehicles,
      availableVehicles,
      vehiclesInShop,
      activeTrips,
      pendingTrips,
      driversOnDuty,
      totalVehicles,
    ] = await Promise.all([
      sql`
                SELECT COUNT(*)::int AS count
                FROM transitops.vehicles
                WHERE status_id = 2;
            `,

      sql`
                SELECT COUNT(*)::int AS count
                FROM transitops.vehicles
                WHERE status_id = 1;
            `,

      sql`
                SELECT COUNT(*)::int AS count
                FROM transitops.vehicles
                WHERE status_id = 3;
            `,

      sql`
                SELECT COUNT(*)::int AS count
                FROM transitops.trips
                WHERE status_id = 2;
            `,

      sql`
                SELECT COUNT(*)::int AS count
                FROM transitops.trips
                WHERE status_id = 1;
            `,

      sql`
                SELECT COUNT(*)::int AS count
                FROM transitops.drivers
                WHERE status_id = 2;
            `,

      sql`
                SELECT COUNT(*)::int AS count
                FROM transitops.vehicles;
            `,
    ]);

    const utilization =
      totalVehicles[0].count === 0
        ? 0
        : ((activeVehicles[0].count / totalVehicles[0].count) * 100).toFixed(1);

    return res.status(200).json({
      success: true,

      dashboard: {
        activeVehicles: activeVehicles[0].count,

        availableVehicles: availableVehicles[0].count,

        vehiclesInShop: vehiclesInShop[0].count,

        activeTrips: activeTrips[0].count,

        pendingTrips: pendingTrips[0].count,

        driversOnDuty: driversOnDuty[0].count,

        fleetUtilization: utilization,
      },
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,

      message: err.message,
    });
  }
}
