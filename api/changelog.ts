const source = "https://raw.githubusercontent.com/ripgrim/bonk-site/main/content/changelog.md";

export async function GET(): Promise<Response> {
  try {
    const res = await fetch(`${source}?t=${Date.now()}`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error();
    return new Response(await res.text(), {
      headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, s-maxage=30, stale-while-revalidate=300" },
    });
  } catch {
    return new Response("", { status: 502 });
  }
}
