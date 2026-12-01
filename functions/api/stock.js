/** GET /api/stock → { live: true, stock: { "hoodie-green": { M: 3, L: 7 }, tote: { one: 43 } } } */
import { json, loadCatalog, loadCounts } from "../../lib/square.js";

export async function onRequestGet({ env }) {
  if (!env.SQUARE_ACCESS_TOKEN) return json({ live: false, reason: "no_token" });
  try {
    const { byVar } = await loadCatalog(env);
    const ids = Object.keys(byVar);
    if (!ids.length) return json({ live: false, reason: "no_matching_items" });
    const qty = await loadCounts(env, ids, env.SQUARE_LOCATION_ID);
    const stock = {};
    for (const [vid, { id, size }] of Object.entries(byVar)) {
      stock[id] = stock[id] || {};
      stock[id][size] = (stock[id][size] || 0) + (qty[vid] || 0);
    }
    return json({ live: true, stock, updated: new Date().toISOString() }, 200, "public, max-age=20");
  } catch (err) {
    console.error("stock", err.message, JSON.stringify(err.errors || ""));
    return json({ live: false, reason: "square_error" });
  }
}
