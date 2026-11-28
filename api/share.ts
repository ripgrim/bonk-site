import { loadChangelog, pick, summary, type Entry } from "./_changelog.js";

const DESCRIPTION = "Bonk your friends into the sky. A platform brawler on Vortex.";
const IMAGE_ALT = "Bonk your friends into the sky, with the number of people playing right now.";

const attr = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const meta = (html: string, key: string, value: string) =>
  html.replace(new RegExp(`(<meta (?:property|name)="${key}" content=")[^"]*(")`), `$1${attr(value)}$2`);

function forEntry(html: string, entry: Entry, origin: string, version: number) {
  const title = `${entry.title} | Bonk`;
  const description = summary(entry) || DESCRIPTION;
  const alt = `${entry.title}, ${entry.date}`.replace(/, $/, "");
  const image = `/api/og?entry=${encodeURIComponent(entry.id)}&v=${version}`;
  let page = html
    .replace(/<title>[^<]*<\/title>/, `<title>${attr(title)}</title>`)
    .replaceAll('/api/og"', `${image}"`)
    .replace(`"description": ${JSON.stringify(IMAGE_ALT)}`, `"description": ${JSON.stringify(alt)}`)
    .replaceAll(DESCRIPTION, attr(description))
    .replaceAll(IMAGE_ALT, attr(alt));
  page = meta(page, "og:title", title);
  page = meta(page, "twitter:title", title);
  page = meta(page, "og:url", `${origin}/changelog/${entry.id}`);
  page = meta(page, "og:type", "article");
  return page;
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const [page, entries] = await Promise.all([
    fetch(new URL("/index.html", request.url)),
    url.searchParams.has("entry") ? loadChangelog() : Promise.resolve([]),
  ]);
  if (!page.ok) return new Response("Unavailable", { status: 502 });

  const version = Math.floor(Date.now() / 300000);
  const html = await page.text();
  const entry = url.searchParams.has("entry") ? pick(entries, url.searchParams.get("entry")) : undefined;
  const body = entry ? forEntry(html, entry, url.origin, version) : html.replaceAll('/api/og"', `/api/og?v=${version}"`);

  return new Response(body, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, s-maxage=60" },
  });
}
