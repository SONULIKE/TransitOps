import sql from "../../lib/db.js";

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const rows = await sql`

                SELECT

                    d.driver_id,

                    d.driver_name,

                    d.license_number,

                    d.license_category,

                    d.license_expiry,

                    d.phone,

                    d.safety_score,

                    ds.status_name

                FROM transitops.drivers d

                JOIN transitops.driver_statuses ds

                ON d.status_id=ds.status_id

                ORDER BY d.driver_name;

            `;

      return res.json(rows);
    }

    res.status(405).end();
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
}
