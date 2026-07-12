import sql from "../../lib/db.js";

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const vehicles = await sql`
                SELECT
                    v.vehicle_id,
                    v.registration_number,
                    v.vehicle_name,
                    vt.type_name,
                    v.max_capacity_kg,
                    v.odometer_km,
                    v.acquisition_cost,
                    vs.status_name
                FROM transitops.vehicles v
                JOIN transitops.vehicle_types vt
                    ON v.type_id = vt.type_id
                JOIN transitops.vehicle_statuses vs
                    ON v.status_id = vs.status_id
                ORDER BY v.vehicle_id DESC;
            `;

      return res.status(200).json(vehicles);
    }

    if (req.method === "POST") {
      const {
        registration_number,
        vehicle_name,
        type_id,
        max_capacity_kg,
        odometer_km,
        acquisition_cost,
        status_id,
        created_by,
      } = req.body;

      await sql`
                INSERT INTO transitops.vehicles
                (
                    registration_number,
                    vehicle_name,
                    type_id,
                    max_capacity_kg,
                    odometer_km,
                    acquisition_cost,
                    status_id,
                    created_by
                )
                VALUES
                (
                    ${registration_number},
                    ${vehicle_name},
                    ${type_id},
                    ${max_capacity_kg},
                    ${odometer_km},
                    ${acquisition_cost},
                    ${status_id},
                    ${created_by}
                );
            `;

      return res.json({ success: true });
    }

    return res.status(405).end();
  } catch (err) {
    console.error(err);

    res.status(500).json({ message: err.message });
  }
}
