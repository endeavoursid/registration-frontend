import sql from "mssql";
import { getPool } from "../db/index.js";
import { sendJson } from "../utils/sendJson.js";

/* ======================================================
   SAVE REGISTRATION (PUBLIC API)
====================================================== */
export async function saveRegistration(req, res) {
  let transaction;

  try {
    const { event_id, attending = [], might = [], cant = [] } = req.body;

    /* -------------------------------
       Validate input
    ------------------------------- */
    const eventId = Number(event_id);
    if (!Number.isInteger(eventId) || eventId <= 0) {
      return sendJson(res, 400, { error: "Invalid event_id" });
    }

    const validateMembers = (arr) =>
      Array.isArray(arr) &&
      arr.every(
        (m) =>
          typeof m?.name === "string" &&
          m.name.trim().length > 0 &&
          typeof m?.phone === "string" &&
          m.phone.trim().length > 0
      );

    if (
      !validateMembers(attending) ||
      !validateMembers(might) ||
      !validateMembers(cant)
    ) {
      return sendJson(res, 400, { error: "Invalid member data" });
    }

    /* -------------------------------
       DB + TRANSACTION
    ------------------------------- */
    const pool = await getPool();
    transaction = new sql.Transaction(pool);
    await transaction.begin();

    /* -------------------------------
       Insert registration
    ------------------------------- */
    const regResult = await transaction
      .request()
      .input("eventId", sql.Int, eventId)
      .input("attCount", sql.Int, attending.length)
      .input("mightCount", sql.Int, might.length)
      .input("cant", sql.Bit, cant.length > 0)
      .query(`
        INSERT INTO registrations
          (event_id, attending_count, might_attend_count, cant_attend)
        OUTPUT INSERTED.id
        VALUES
          (@eventId, @attCount, @mightCount, @cant)
      `);

    const registrationId = regResult.recordset[0].id;

    /* -------------------------------
       Insert members
    ------------------------------- */
    const members = [
      ...attending.map((m) => ({ ...m, type: "attending" })),
      ...might.map((m) => ({ ...m, type: "might" })),
      ...cant.map((m) => ({ ...m, type: "cant" })),
    ];

    for (const m of members) {
      await transaction
        .request()
        .input("regId", sql.Int, registrationId)
        .input("eventId", sql.Int, eventId)
        .input("type", sql.VarChar(20), m.type)
        .input("name", sql.NVarChar(150), m.name.trim())
        .input("phone", sql.VarChar(30), m.phone.trim())
        .query(`
          INSERT INTO registration_members
            (registration_id, event_id, attendance_type, full_name, phone)
          VALUES
            (@regId, @eventId, @type, @name, @phone)
        `);
    }

    await transaction.commit();

    return sendJson(res, 201, {
      message: "Registration saved",
      registration_id: registrationId,
    });

  } catch (err) {
    if (transaction) await transaction.rollback();
    console.error("SAVE REGISTRATION ERROR:", err);
    return sendJson(res, 500, { error: "Internal server error" });
  }
}

/* ======================================================
   GET ALL REGISTRATIONS (ADMIN)
====================================================== */
export async function getRegistrations(req, res) {
  try {
    const pool = await getPool();

    const result = await pool.request().query(`
      SELECT
        id,
        event_id,
        attending_count,
        might_attend_count,
        cant_attend,
        created_at
      FROM registrations
      ORDER BY created_at DESC
    `);

    return sendJson(res, 200, result.recordset);

  } catch (err) {
    console.error("GET REGISTRATIONS ERROR:", err);
    return sendJson(res, 500, { error: "Internal server error" });
  }
}

/* ======================================================
   GET REGISTRATION DETAILS (ADMIN)
====================================================== */
export async function getRegistrationDetails(req, res) {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const idParam = url.searchParams.get("id");

    const regId = Number(idParam);
    if (!Number.isInteger(regId) || regId <= 0) {
      return sendJson(res, 400, { error: "Invalid registration id" });
    }

    const pool = await getPool();

    const regResult = await pool
      .request()
      .input("id", sql.Int, regId)
      .query(`
        SELECT
          id,
          event_id,
          attending_count,
          might_attend_count,
          cant_attend,
          created_at
        FROM registrations
        WHERE id = @id
      `);

    if (regResult.recordset.length === 0) {
      return sendJson(res, 404, { error: "Registration not found" });
    }

    const membersResult = await pool
      .request()
      .input("id", sql.Int, regId)
      .query(`
        SELECT
          attendance_type,
          full_name,
          phone
        FROM registration_members
        WHERE registration_id = @id
        ORDER BY id ASC
      `);

    return sendJson(res, 200, {
      registration: regResult.recordset[0],
      members: membersResult.recordset,
    });

  } catch (err) {
    console.error("GET REGISTRATION DETAILS ERROR:", err);
    return sendJson(res, 500, { error: "Internal server error" });
  }
}
