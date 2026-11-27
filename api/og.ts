import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { createElement as h, type CSSProperties, type ReactNode } from "react";
import { ImageResponse } from "@vercel/og";

const root = process.cwd();
const asset = (path: string) => readFile(join(root, path));

const assets = Promise.all([
  asset("public/img/og.jpg"),
  asset("public/logo.svg"),
  asset("api/_fonts/instrument-sans-500.woff"),
  asset("api/_fonts/instrument-sans-600.woff"),
]);

async function players(): Promise<number | null> {
  try {
    const res = await fetch("https://playvortex.io/api/games/8500", { signal: AbortSignal.timeout(2500) });
    if (!res.ok) return null;
    const game = (await res.json()) as { player_count?: unknown };
    return typeof game.player_count === "number" ? game.player_count : null;
  } catch {
    return null;
  }
}

function label(n: number | null) {
  if (!n) return "Play free on Vortex";
  if (n === 1) return "1 person playing now";
  return `${n.toLocaleString("en-US")} playing now`;
}

const box = (style: CSSProperties, ...children: ReactNode[]) => h("div", { style: { display: "flex", ...style } }, ...children);

export async function GET(): Promise<Response> {
  const [[photo, logo, sans500, sans600], live] = await Promise.all([assets, players()]);

  const image = box(
    { width: 1200, height: 630, position: "relative", backgroundColor: "#0E0F11", fontFamily: "Instrument Sans", color: "#fff" },
    h("img", {
      src: `data:image/jpeg;base64,${photo.toString("base64")}`,
      width: 1200,
      height: 675,
      style: { position: "absolute", left: 260, top: -10, width: 1200, height: 675 },
    }),
    box({
      position: "absolute",
      top: 0,
      left: 0,
      width: 1200,
      height: 630,
      backgroundImage: "linear-gradient(90deg, #0E0F11 0%, #0E0F11 21%, rgba(14,15,17,0.82) 38%, rgba(14,15,17,0.3) 57%, rgba(14,15,17,0) 72%)",
    }),
    box({
      position: "absolute",
      top: 0,
      left: 0,
      width: 1200,
      height: 630,
      backgroundImage: "linear-gradient(180deg, rgba(14,15,17,0.5) 0%, rgba(14,15,17,0) 24%, rgba(14,15,17,0) 66%, rgba(14,15,17,0.9) 100%)",
    }),
    box(
      { position: "absolute", top: 0, left: 0, width: 1200, height: 630, flexDirection: "column", justifyContent: "space-between", padding: "60px 72px 68px" },
      h("img", { src: `data:image/svg+xml;base64,${logo.toString("base64")}`, width: 137, height: 66, style: { width: 137, height: 66, marginLeft: -4 } }),
      box(
        { flexDirection: "column", alignItems: "flex-start", gap: 30 },
        box(
          { width: 600, fontSize: 66, fontWeight: 600, lineHeight: 1.02, letterSpacing: "-0.035em" },
          "Bonk your friends into the sky",
        ),
        box(
          {
            alignItems: "center",
            gap: 14,
            padding: "14px 24px 14px 20px",
            borderRadius: 999,
            backgroundColor: "rgba(36,38,42,0.78)",
            fontSize: 26,
            fontWeight: 500,
            color: "rgba(255,255,255,0.88)",
          },
          box({ width: 12, height: 12, borderRadius: 6, backgroundColor: "#B151FF", boxShadow: "0 0 14px rgba(177,81,255,0.9)" }),
          label(live),
        ),
      ),
    ),
  );

  const res = new ImageResponse(image, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Instrument Sans", data: sans500, weight: 500, style: "normal" },
      { name: "Instrument Sans", data: sans600, weight: 600, style: "normal" },
    ],
  });
  res.headers.set("Cache-Control", "public, max-age=60, s-maxage=60, stale-while-revalidate=300");
  return res;
}
