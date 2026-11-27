export async function GET(request: Request): Promise<Response> {
  const page = await fetch(new URL("/index.html", request.url));
  if (!page.ok) return new Response("Unavailable", { status: 502 });

  const version = Math.floor(Date.now() / 300000);
  const html = (await page.text()).replaceAll('/api/og"', `/api/og?v=${version}"`);

  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, s-maxage=60" },
  });
}
