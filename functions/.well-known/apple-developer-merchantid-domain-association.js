// Apple Pay domain verification: serve Square's current file (it changes from time to time)
export async function onRequestGet() {
  const r = await fetch("https://app.squareup.com/digital-wallets/apple-pay/apple-developer-merchantid-domain-association");
  if (!r.ok) return new Response("unavailable", { status: 502 });
  return new Response(await r.arrayBuffer(), {
    headers: { "Content-Type": "application/octet-stream", "Cache-Control": "public, max-age=3600" },
  });
}
