/** GET /api/applepay → registers this site's domain for Apple Pay with Square (safe to call again) */
import { json, square } from "../../lib/square.js";

export async function onRequestGet({ env, request }) {
  if (!env.SQUARE_ACCESS_TOKEN) return json({ ok: false, reason: "no_token" }, 503);
  const domain = new URL(request.url).hostname;
  if (!/(^|\.)uomsa-shop\.pages\.dev$|uomsa\.ca$/.test(domain) || /^[0-9a-f]{8}\./.test(domain))
    return json({ ok: false, reason: "wrong_domain", domain }, 400);
  try {
    const out = await square(env, "/v2/apple-pay/domains", { method: "POST", body: JSON.stringify({ domain_name: domain }) });
    return json({ ok: true, domain, status: out.status }, 200, "no-store");
  } catch (err) {
    return json({ ok: false, domain, errors: err.errors || err.message }, 502, "no-store");
  }
}
