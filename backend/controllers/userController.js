import { sendJson } from '../utils/sendJson.js';
import { getPool } from '../db/index.js';

export async function getMe(req, res) {
  const userId = Number(req.user?.sub);
  if (!userId) return sendJson(res, 400, { message: 'Bad user in token' });

  const ps = (await getPool).request();
  ps.input('id', userId);
  const result = await ps.query(`
    SELECT id, email, full_name
    FROM users
    WHERE id = @id
  `);

  const user = result.recordset?.[0];
  return sendJson(res, 200, { user: user || null });
}
