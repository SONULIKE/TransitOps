import sql from "../../lib/db.js";

export default async function handler(req, res) {
  try {
    const result = await sql`
            SELECT NOW() AS current_time
        `;

    res.status(200).json({
      success: true,

      database: "Connected",

      time: result[0].current_time,
    });
  } catch (err) {
    res.status(500).json({
      success: false,

      error: err.message,
    });
  }
}
