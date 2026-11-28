export type Entry = {
  id: string;
  title: string;
  date: string;
  image?: { src: string; alt: string };
  notes: string[];
  changes: string[];
};

export const contentBase = "https://raw.githubusercontent.com/ripgrim/bonk-site/main/content/";

const resolve = (src: string) => (/^(https?:)?\/\//.test(src) || src.startsWith("/") ? src : contentBase + src);

export const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function parse(markdown: string): Entry[] {
  const entries: Entry[] = [];
  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trim();
    const heading = line.match(/^#\s+(.+)/);
    if (heading) {
      entries.push({ id: slug(heading[1]), title: heading[1], date: "", notes: [], changes: [] });
      continue;
    }
    const entry = entries.at(-1);
    if (!entry || !line) continue;
    const image = line.match(/^!\[(.*)\]\((.+)\)$/);
    const change = line.match(/^[-*]\s+(.+)/);
    if (image) entry.image = { alt: image[1], src: resolve(image[2]) };
    else if (change) entry.changes.push(change[1]);
    else if (!entry.date) entry.date = line;
    else entry.notes.push(line);
  }
  return entries;
}

export const shortDate = (date: string) => date.replace(/,?\s+\d{4}$/, "");

export function summary(entry: Entry, count = 3) {
  return (entry.notes.length ? entry.notes : entry.changes).slice(0, count).join(" ");
}

export async function loadChangelog(): Promise<Entry[]> {
  try {
    const res = await fetch(`${contentBase}changelog.md?t=${Date.now()}`, { signal: AbortSignal.timeout(4000) });
    return res.ok ? parse(await res.text()) : [];
  } catch {
    return [];
  }
}

export function pick(entries: Entry[], id: string | null) {
  if (!id || id === "latest") return entries[0];
  return entries.find((entry) => entry.id === id);
}
