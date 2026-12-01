/** GET /api/config → tells the site whether on-site payment is ready (public IDs only, never the token) */
import { json } from "../../lib/square.js";

export async function onRequestGet({ env }) {
  const ready = Boolean(env.SQUARE_ACCESS_TOKEN && env.SQUARE_APP_ID && env.SQUARE_LOCATION_ID);
  if (!ready) return json({ checkout: false });
  return json({
    checkout: true,
    appId: env.SQUARE_APP_ID,
    locationId: env.SQUARE_LOCATION_ID,
    sandbox: env.SQUARE_ENV === "sandbox",
  }, 200, "public, max-age=60");
}
