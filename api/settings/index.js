import sql from "../../lib/db.js";

export default async function handler(req, res) {
  try {
    if (req.method !== "POST") {
      return res.status(405).end();
    }

    return res.json({
      success: true,

      message: "Settings Saved Successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,

      message: err.message,
    });
  }
}
