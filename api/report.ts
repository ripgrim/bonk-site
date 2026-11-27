export async function POST(request: Request): Promise<Response> {
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) return Response.json({ ok: false, error: "not configured" }, { status: 503 });

  let body: { message?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad request" }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.length > 0) return Response.json({ ok: true });

  const message = typeof body.message === "string" ? body.message.trim().slice(0, 1000) : "";
  if (message.length < 3) return Response.json({ ok: false, error: "empty" }, { status: 400 });

  const sent = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: "Bonk bug reports",
      allowed_mentions: { parse: [] },
      embeds: [{ title: "Bug report", description: message, color: 0xb151ff, timestamp: new Date().toISOString() }],
    }),
  });

  if (!sent.ok) return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  return Response.json({ ok: true });
}
