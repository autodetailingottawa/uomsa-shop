/**
 * GET /api/stock  →  { live: true, stock: { "hoodie-green": { M: 3, L: 7, ... }, tote: { one: 43 } } }
 * Reads the real stock from Square so the site always matches it.
 *
 * Needs ONE Cloudflare Pages secret (Settings → Variables and Secrets):
 *   SQUARE_ACCESS_TOKEN   Square Developer Console → your app → Credentials → Production access token
 * Without it, the site falls back to the numbers in shop/products.js.
 */

// Square item name (exactly as in the Square item library) → product id on the site
const ITEMS = {
  "green msa hoodie": "hoodie-green",
  "beige msa hoodie 26/27": "hoodie-beige",
  "green quarter zips": "qz-green",
  "black quarter zips": "qz-black",
  "tote bag price": "tote",
  "tote bag": "tote",
};

// Square variation name → size shown on the site
const SIZE = (name) => {
  const n = name.toLowerCase().replace(/[-_]/g, " ").replace(/\s+/g, " ").trim();
  const map = {
    "extra small": "XS", xs: "XS", small: "S", s: "S", medium: "M", m: "M", large: "L", l: "L",
    "extra large": "XL", xl: "XL", "2 extra large": "XXL", "2xl": "XXL", xxl: "XXL",
    "3 extra large": "XXXL", "3xl": "XXXL", xxxl: "XXXL",
  };
  return map[n] || null; // "Regular" and other names are ignored
};

const json = (data, status = 200, cache = "public, max-age=30") =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": cache } });

async function square(token, path, init = {}) {
  const res = await fetch(`https://connect.squareup.com${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "Square-Version": "2025-01-23" },
  });
  if (!res.ok) throw new Error(`Square ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

export async function onRequestGet({ env }) {
  const token = env.SQUARE_ACCESS_TOKEN;
  if (!token) return json({ live: false, reason: "no_token" }, 200, "no-store");

  try {
    // 1. catalog: items + their variations
    const varToSize = {}; // variationId → { id, size }
    let cursor;
    do {
      const q = new URLSearchParams({ types: "ITEM" });
      if (cursor) q.set("cursor", cursor);
      const page = await square(token, `/v2/catalog/list?${q}`);
      for (const o of page.objects || []) {
        const id = ITEMS[(o.item_data?.name || "").toLowerCase().trim()];
        if (!id) continue;
        for (const v of o.item_data.variations || []) {
          const size = id === "tote" ? "one" : SIZE(v.item_variation_data?.name || "");
          if (size) varToSize[v.id] = { id, size, tracked: !!v.item_variation_data?.track_inventory };
        }
      }
      cursor = page.cursor;
    } while (cursor);

    const ids = Object.keys(varToSize);
    if (!ids.length) return json({ live: false, reason: "no_matching_items" }, 200, "no-store");

    // 2. inventory counts (all locations added together)
    const qty = {};
    let c2;
    do {
      const body = { catalog_object_ids: ids, states: ["IN_STOCK"] };
      if (c2) body.cursor = c2;
      const r = await square(token, "/v2/inventory/counts/batch-retrieve", { method: "POST", body: JSON.stringify(body) });
      for (const c of r.counts || []) qty[c.catalog_object_id] = (qty[c.catalog_object_id] || 0) + Math.max(0, Math.floor(Number(c.quantity) || 0));
      c2 = r.cursor;
    } while (c2);

    const stock = {};
    for (const [vid, { id, size }] of Object.entries(varToSize)) {
      stock[id] = stock[id] || {};
      stock[id][size] = (stock[id][size] || 0) + (qty[vid] || 0);
    }
    return json({ live: true, stock, updated: new Date().toISOString() });
  } catch (err) {
    console.error(err.message);
    return json({ live: false, reason: "square_error" }, 200, "no-store");
  }
}
