import sql from "mssql";
import { getPool } from "../db/index.js";
import { sendJson } from "../utils/sendJson.js";

export async function getEvent(req, res) {
  try {
    /* ================================
       Parse & validate query param
    ================================ */
    const url = new URL(req.url, `http://${req.headers.host}`);
    const idParam = url.searchParams.get("id");

    if (!idParam) {
      return sendJson(res, 400, { error: "Event ID is required" });
    }

    const eventId = Number(idParam);
    if (!Number.isInteger(eventId) || eventId <= 0) {
      return sendJson(res, 400, { error: "Invalid event ID" });
    }

    /* ================================
       Get DB pool (safe & reusable)
    ================================ */
    const pool = await getPool();

    /* ================================
       Fetch event
    ================================ */
    const eventResult = await pool
      .request()
      .input("id", sql.Int, eventId)
      .query(`
        SELECT 
          id,
          name,
          quotes,
          created_at
        FROM events
        WHERE id = @id
      `);

    if (eventResult.recordset.length === 0) {
      return sendJson(res, 404, { error: "Event not found" });
    }

    const event = eventResult.recordset[0];

    /* ================================
       Fetch event schedule
    ================================ */
    const scheduleResult = await pool
      .request()
      .input("event_id", sql.Int, eventId)
      .query(`
        SELECT
          event_date,
          CONVERT(VARCHAR(5), start_time, 108) AS start_time,
          CONVERT(VARCHAR(5), end_time, 108) AS end_time,
          venue
        FROM event_schedule
        WHERE event_id = @event_id
        ORDER BY day_number ASC
      `);

    /* ================================
       Final response
    ================================ */
    return sendJson(res, 200, {
      id: event.id,
      name: event.name,
      quotes: event.quotes,
      schedule: scheduleResult.recordset,
    });

  } catch (err) {
    console.error("GET EVENT ERROR:", err);
    return sendJson(res, 500, { error: "Internal server error" });
  }
}
