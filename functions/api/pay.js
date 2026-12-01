/**
 * POST /api/pay
 * body: { items: [{ id, size, qty }], sourceId, verificationToken?, buyer: { name, email, phone }, idempotencyKey }
 * → { ok: true, orderId, receiptUrl, total, items: [{ id, size, qty, price }] }
 *
 * Prices and stock come from Square, never from the browser.
 */
import { json, square, loadCatalog, loadCounts } from "../../lib/square.js";

const ERRORS = {
  CARD_DECLINED: "declined", GENERIC_DECLINE: "declined", INSUFFICIENT_FUNDS: "declined", CVV_FAILURE: "cvv",
  INVALID_EXPIRATION: "expiry", ADDRESS_VERIFICATION_FAILURE: "postal", INVALID_POSTAL_CODE: "postal",
  VERIFY_CVV_FAILURE: "cvv", VERIFY_AVS_FAILURE: "postal", CARD_EXPIRED: "expiry", INVALID_CARD: "card",
};

export async function onRequestPost({ request, env }) {
  if (!env.SQUARE_ACCESS_TOKEN || !env.SQUARE_LOCATION_ID) return json({ ok: false, error: "not_configured" }, 503);

  let b;
  try { b = await request.json(); } catch { return json({ ok: false, error: "bad_request" }, 400); }

  const buyer = {
    name: String(b?.buyer?.name || "").trim().slice(0, 80),
    email: String(b?.buyer?.email || "").trim().toLowerCase().slice(0, 120),
    phone: String(b?.buyer?.phone || "").replace(/\D/g, "").replace(/^1(?=\d{10}$)/, ""),
  };
  if (!buyer.name) return json({ ok: false, error: "name" }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(buyer.email)) return json({ ok: false, error: "email" }, 400);
  if (buyer.phone && !/^\d{10}$/.test(buyer.phone)) return json({ ok: false, error: "phone" }, 400);
  if (typeof b?.sourceId !== "string" || !b.sourceId) return json({ ok: false, error: "card" }, 400);

  // merge lines (a donation is a free amount, between $1 and $5,000)
  const want = new Map();
  let donation = 0;
  for (const it of (Array.isArray(b.items) ? b.items : []).slice(0, 20)) {
    if (it?.id === "donation") {
      const a = parseInt(it.amount, 10);
      if (!(a >= 100 && a <= 500000)) return json({ ok: false, error: "donation_amount" }, 400);
      donation = a; continue;
    }
    const id = String(it?.id || ""), size = String(it?.size || "one");
    const qty = Math.max(1, Math.min(10, parseInt(it?.qty, 10) || 1));
    const k = `${id}|${size}`;
    want.set(k, (want.get(k) || 0) + qty);
  }
  if (!want.size && !donation) return json({ ok: false, error: "empty" }, 400);

  try {
    const { byVar, byKey } = want.size ? await loadCatalog(env) : { byVar: {}, byKey: {} };
    const lines = [];
    for (const [k, qty] of want) {
      const vid = byKey[k];
      if (!vid) return json({ ok: false, error: "unknown_item", key: k }, 400);
      lines.push({ vid, qty, ...byVar[vid] });
    }

    // stock check
    const counts = lines.length ? await loadCounts(env, lines.map((l) => l.vid), env.SQUARE_LOCATION_ID) : {};
    for (const l of lines) {
      const have = counts[l.vid] ?? (l.tracked ? 0 : Infinity);
      if (have < l.qty) return json({ ok: false, error: "out_of_stock", id: l.id, size: l.size, available: Number.isFinite(have) ? have : 0 }, 409);
    }

    // 1. order (Square sets the prices and lowers stock once paid)
    const key = (typeof b.idempotencyKey === "string" && /^[\w-]{8,64}$/.test(b.idempotencyKey)) ? b.idempotencyKey : crypto.randomUUID();
    const recipient = { display_name: buyer.name, email_address: buyer.email };
    if (buyer.phone) recipient.phone_number = `+1${buyer.phone}`;
    const { order } = await square(env, "/v2/orders", {
      method: "POST",
      body: JSON.stringify({
        idempotency_key: `o-${key}`,
        order: {
          location_id: env.SQUARE_LOCATION_ID,
          reference_id: "uomsa-web",
          line_items: [
            ...lines.map((l) => ({ catalog_object_id: l.vid, quantity: String(l.qty) })),
            ...(donation ? [{ name: "Donation to the MSA", quantity: "1", base_price_money: { amount: donation, currency: "CAD" } }] : []),
          ],
          ...(lines.length ? { fulfillments: [{
            type: "PICKUP",
            state: "PROPOSED",
            pickup_details: { recipient, schedule_type: "ASAP", note: "Pickup on campus. Buyer books a time on Calendly." },
          }] } : {}),
        },
      }),
    });

    // 2. payment
    const pay = {
      idempotency_key: `p-${key}`,
      source_id: b.sourceId,
      amount_money: order.total_money,
      order_id: order.id,
      location_id: env.SQUARE_LOCATION_ID,
      buyer_email_address: buyer.email,
      autocomplete: true,
      note: `UOMSA web ${lines.length ? "shop" : "donation"}, ${buyer.name}`,
    };
    if (typeof b.verificationToken === "string" && b.verificationToken) pay.verification_token = b.verificationToken;
    let payment;
    try {
      ({ payment } = await square(env, "/v2/payments", { method: "POST", body: JSON.stringify(pay) }));
    } catch (err) {
      const code = err.errors?.[0]?.code;
      console.error("payment", code, JSON.stringify(err.errors || ""));
      return json({ ok: false, error: ERRORS[code] || "payment_failed" }, 402);
    }

    const priceOf = Object.fromEntries((order.line_items || []).map((li) => [li.catalog_object_id, li.base_price_money?.amount]));
    return json({
      ok: true,
      orderId: order.id,
      receiptUrl: payment.receipt_url || null,
      receiptNumber: payment.receipt_number || null,
      total: order.total_money?.amount,
      items: [
        ...lines.map((l) => ({ id: l.id, size: l.size, qty: l.qty, price: priceOf[l.vid] ?? l.price })),
        ...(donation ? [{ id: "donation", size: "one", qty: 1, amount: donation, price: donation }] : []),
      ],
    });
  } catch (err) {
    console.error("pay", err.message, JSON.stringify(err.errors || ""));
    return json({ ok: false, error: "server" }, 502);
  }
}

