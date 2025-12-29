import { parse } from 'url';
import { routes } from './router.js';
import { cors } from './middleware/cors.js';
import { bodyParser } from './middleware/bodyParser.js';
import { sendJson } from './utils/sendJson.js';

export async function requestHandler(req, res) {
  // CORS preflight + headers
  if (!cors(req, res)) return; // handled OPTIONS

  const { pathname } = parse(req.url, true);
  const method = req.method.toUpperCase();

  // parse JSON body when needed
  await bodyParser(req, res);

  const match = routes.find(r => r.method === method && r.path === pathname);
  if (!match) {
    return sendJson(res, 404, { message: 'Not Found' });
  }
  return match.handler(req, res);
}
