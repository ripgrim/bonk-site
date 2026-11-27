type Game = { player_count?: unknown; total_instances?: unknown; max_players?: unknown };

const count = (value: unknown) => (typeof value === "number" && Number.isFinite(value) ? value : null);

export async function GET(): Promise<Response> {
  let body = { players: null as number | null, servers: null as number | null, maxPerServer: null as number | null };
  try {
    const res = await fetch("https://playvortex.io/api/games/8500", { signal: AbortSignal.timeout(4000) });
    if (res.ok) {
      const game = (await res.json()) as Game;
      body = { players: count(game.player_count), servers: count(game.total_instances), maxPerServer: count(game.max_players) };
    }
  } catch {}

  return Response.json(body, {
    headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120" },
  });
}
