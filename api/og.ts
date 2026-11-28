import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { createElement as h, type CSSProperties, type ReactNode } from "react";
import { ImageResponse } from "@vercel/og";
import { loadChangelog, pick, type Entry } from "./_changelog.js";

const root = process.cwd();
const asset = (path: string) => readFile(join(root, path));

const assets = Promise.all([
  asset("public/img/og.jpg"),
  asset("public/logo.svg"),
  asset("api/_fonts/instrument-sans-500.woff"),
  asset("api/_fonts/instrument-sans-600.woff"),
]);

const INK = "#0E0F11";
const VOLT = "#B151FF";
const DRAWABLE = /\.(jpe?g|png)$/i;
const MIME: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png" };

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

function clip(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,.;:]+$/, "")}…`;
}

const dataUri = (bytes: Buffer, mime: string) => `data:${mime};base64,${bytes.toString("base64")}`;

async function entryPhoto(entry: Entry, origin: string): Promise<string | null> {
  const src = entry.image?.src;
  if (!src) return null;
  const absolute = new URL(src, origin).toString();
  const candidates = DRAWABLE.test(absolute) ? [absolute] : [absolute.replace(/\.[a-z0-9]+$/i, ".jpg")];
  for (const candidate of candidates) {
    try {
      const res = await fetch(candidate, { signal: AbortSignal.timeout(3000) });
      if (!res.ok) continue;
      const ext = (candidate.match(/\.([a-z0-9]+)$/i)?.[1] ?? "jpg").toLowerCase();
      return dataUri(Buffer.from(await res.arrayBuffer()), MIME[ext] ?? "image/jpeg");
    } catch {}
  }
  return null;
}

const shade = (backgroundImage: string) =>
  box({ position: "absolute", top: 0, left: 0, width: 1200, height: 630, backgroundImage });

function homeCard(photo: string, logo: string, live: number | null) {
  return box(
    { width: 1200, height: 630, position: "relative", backgroundColor: INK, fontFamily: "Instrument Sans", color: "#fff" },
    h("img", { src: photo, width: 1200, height: 675, style: { position: "absolute", left: 260, top: -10, width: 1200, height: 675 } }),
    shade("linear-gradient(90deg, #0E0F11 0%, #0E0F11 21%, rgba(14,15,17,0.82) 38%, rgba(14,15,17,0.3) 57%, rgba(14,15,17,0) 72%)"),
    shade("linear-gradient(180deg, rgba(14,15,17,0.5) 0%, rgba(14,15,17,0) 24%, rgba(14,15,17,0) 66%, rgba(14,15,17,0.9) 100%)"),
    box(
      { position: "absolute", top: 0, left: 0, width: 1200, height: 630, flexDirection: "column", justifyContent: "space-between", padding: "60px 72px 68px" },
      h("img", { src: logo, width: 137, height: 66, style: { width: 137, height: 66, marginLeft: -4 } }),
      box(
        { flexDirection: "column", alignItems: "flex-start", gap: 30 },
        box({ width: 600, fontSize: 66, fontWeight: 600, lineHeight: 1.02, letterSpacing: "-0.035em" }, "Bonk your friends into the sky"),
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
          box({ width: 12, height: 12, borderRadius: 6, backgroundColor: VOLT, boxShadow: "0 0 14px rgba(177,81,255,0.9)" }),
          label(live),
        ),
      ),
    ),
  );
}

function entryCard(entry: Entry, photo: string, logo: string) {
  const changes = (entry.changes.length ? entry.changes : entry.notes).slice(0, 3);
  return box(
    { width: 1200, height: 630, position: "relative", backgroundColor: INK, fontFamily: "Instrument Sans", color: "#fff" },
    h("img", { src: photo, width: 840, height: 630, style: { position: "absolute", left: 360, top: 0, width: 840, height: 630, objectFit: "cover" } }),
    shade("linear-gradient(90deg, #0E0F11 0%, #0E0F11 30%, rgba(14,15,17,0.9) 44%, rgba(14,15,17,0.45) 62%, rgba(14,15,17,0.1) 80%)"),
    shade("linear-gradient(180deg, rgba(14,15,17,0.45) 0%, rgba(14,15,17,0) 22%, rgba(14,15,17,0) 70%, rgba(14,15,17,0.75) 100%)"),
    box(
      { position: "absolute", top: 0, left: 0, width: 1200, height: 630, flexDirection: "column", justifyContent: "space-between", padding: "56px 72px 64px" },
      h("img", { src: logo, width: 112, height: 54, style: { width: 112, height: 54, marginLeft: -3 } }),
      box(
        { flexDirection: "column", alignItems: "flex-start", gap: 26 },
        box(
          { flexDirection: "column", gap: 12 },
          box({ width: 640, fontSize: 58, fontWeight: 600, lineHeight: 1.04, letterSpacing: "-0.035em" }, clip(entry.title, 48)),
          entry.date ? box({ fontSize: 24, fontWeight: 500, color: "rgba(255,255,255,0.55)" }, entry.date) : null,
        ),
        box(
          { flexDirection: "column", gap: 14, width: 620 },
          ...changes.map((change) =>
            box(
              { alignItems: "flex-start", gap: 16, fontSize: 24, fontWeight: 500, lineHeight: 1.3, color: "rgba(255,255,255,0.86)" },
              box({ width: 9, height: 9, borderRadius: 5, marginTop: 11, flexShrink: 0, backgroundColor: VOLT }),
              box({ width: 595 }, clip(change, 92)),
            ),
          ),
        ),
      ),
    ),
  );
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const wanted = url.searchParams.get("entry");
  const [[photo, logo, sans500, sans600], live, entries] = await Promise.all([
    assets,
    wanted ? Promise.resolve(null) : players(),
    wanted ? loadChangelog() : Promise.resolve([]),
  ]);
  const logoUri = dataUri(logo, "image/svg+xml");
  const fallback = dataUri(photo, "image/jpeg");
  const entry = wanted ? pick(entries, wanted) : undefined;

  const image = entry
    ? entryCard(entry, (await entryPhoto(entry, url.origin)) ?? fallback, logoUri)
    : homeCard(fallback, logoUri, live);

  const res = new ImageResponse(image, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Instrument Sans", data: sans500, weight: 500, style: "normal" },
      { name: "Instrument Sans", data: sans600, weight: 600, style: "normal" },
    ],
  });
  res.headers.set(
    "Cache-Control",
    entry ? "public, max-age=300, s-maxage=300, stale-while-revalidate=3600" : "public, max-age=60, s-maxage=60, stale-while-revalidate=300",
  );
  return res;
}
