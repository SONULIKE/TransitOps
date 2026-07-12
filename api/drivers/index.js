import sql from "../../lib/db.js";

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const drivers = await sql`

                SELECT
                    d.*,
                    ds.status_name
                FROM transitops.drivers d
                JOIN transitops.driver_statuses ds
                ON d.status_id=ds.status_id

            `;

      return res.json(drivers);
    }

    res.status(405).end();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
