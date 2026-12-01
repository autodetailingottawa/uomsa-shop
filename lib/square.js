/**
 * Shared Square helpers for the Cloudflare Pages Functions.
 *
 * Cloudflare Pages → uomsa-shop → Settings → Variables and Secrets:
 *   SQUARE_ACCESS_TOKEN   (Secret)  Developer Console → app → Credentials → Production → Access token
 *   SQUARE_APP_ID         (Text)    Developer Console → app → Credentials → Production → Application ID
 *   SQUARE_LOCATION_ID    (Text)    Developer Console → app → Locations → the MSA location ID
 *   SQUARE_ENV            (Text)    optional: "sandbox" to test with fake cards. Default: production.
 */

// Square item name (as in the Square item library, lower case) → product id on the site
export const ITEMS = {
  "green msa hoodie": "hoodie-green",
  "beige msa hoodie 26/27": "hoodie-beige",
  "green quarter zips": "qz-green",
  "black quarter zips": "qz-black",
  "tote bags": "tote", // the one with the stock count (32); "Tote bag price" is only used by the old payment link
};

// Square variation name → size on the site ("Regular" and unknown names are ignored)
export const sizeOf = (name) => {
  const n = String(name || "").toLowerCase().replace(/[-_]/g, " ").replace(/\s+/g, " ").trim();
  const map = {
    "extra small": "XS", xs: "XS", small: "S", s: "S", medium: "M", m: "M", large: "L", l: "L",
    "extra large": "XL", xl: "XL", "2 extra large": "XXL", "2xl": "XXL", xxl: "XXL", "xx large": "XXL",
    "3 extra large": "XXXL", "3xl": "XXXL", xxxl: "XXXL", "xxx large": "XXXL",
  };
  return map[n] || null;
};

export const json = (data, status = 200, cache = "no-store") =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": cache } });

export const host = (env) => (env.SQUARE_ENV === "sandbox" ? "https://connect.squareupsandbox.com" : "https://connect.squareup.com");

export async function square(env, path, init = {}) {
  const res = await fetch(`${host(env)}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${env.SQUARE_ACCESS_TOKEN}`, "Content-Type": "application/json", "Square-Version": "2025-01-23" },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(`Square ${res.status}`), { status: res.status, errors: data.errors || [] });
  return data;
}

/** Catalog: { variationId: { id, size, price, name } } and { "id|size": variationId } */
export async function loadCatalog(env) {
  const byVar = {}, byKey = {};
  let cursor;
  do {
    const q = new URLSearchParams({ types: "ITEM" });
    if (cursor) q.set("cursor", cursor);
    const page = await square(env, `/v2/catalog/list?${q}`);
    for (const o of page.objects || []) {
      if (o.is_deleted) continue;
      const id = ITEMS[(o.item_data?.name || "").toLowerCase().trim()];
      if (!id) continue;
      for (const v of o.item_data.variations || []) {
        const d = v.item_variation_data || {};
        const size = id === "tote" ? "one" : sizeOf(d.name);
        if (!size) continue;
        byVar[v.id] = { id, size, price: d.price_money?.amount ?? null, name: o.item_data.name, tracked: d.track_inventory === true || (d.location_overrides || []).some((x) => x.track_inventory) };
        byKey[`${id}|${size}`] = v.id;
      }
    }
    cursor = page.cursor;
  } while (cursor);
  return { byVar, byKey };
}

/** In-stock counts per variation id (all locations, or one location) */
export async function loadCounts(env, ids, locationId) {
  const qty = {};
  let cursor;
  do {
    const body = { catalog_object_ids: ids, states: ["IN_STOCK"] };
    if (locationId) body.location_ids = [locationId];
    if (cursor) body.cursor = cursor;
    const r = await square(env, "/v2/inventory/counts/batch-retrieve", { method: "POST", body: JSON.stringify(body) });
    for (const c of r.counts || []) qty[c.catalog_object_id] = (qty[c.catalog_object_id] || 0) + Math.max(0, Math.floor(Number(c.quantity) || 0));
    cursor = r.cursor;
  } while (cursor);
  return qty;
}
