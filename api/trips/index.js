import sql from "../../lib/db.js";

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const trips = await sql`

            SELECT
                t.*,
                d.driver_name,
                v.registration_number,
                ts.status_name

            FROM transitops.trips t

            JOIN transitops.drivers d
            ON t.driver_id=d.driver_id

            JOIN transitops.vehicles v
            ON t.vehicle_id=v.vehicle_id

            JOIN transitops.trip_statuses ts
            ON t.status_id=ts.status_id

            ORDER BY t.trip_id DESC

            `;

      return res.json(trips);
    }

    if (req.method === "POST") {
      const {
        vehicle_id,

        driver_id,

        source,

        destination,

        cargo_weight,

        planned_distance_km,

        dispatch_date,
      } = req.body;

      await sql`

            INSERT INTO transitops.trips(

                vehicle_id,

                driver_id,

                source,

                destination,

                cargo_weight,

                planned_distance_km,

                status_id,

                dispatch_date

            )

            VALUES(

                ${vehicle_id},

                ${driver_id},

                ${source},

                ${destination},

                ${cargo_weight},

                ${planned_distance_km},

                2,

                ${dispatch_date}

            )

            `;

      return res.json({
        success: true,
      });
    }

    res.status(405).end();
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
}
