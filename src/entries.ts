import { useEffect, useState } from "react";
import bundled from "../content/changelog.md?raw";

export type Entry = {
  id: string;
  title: string;
  date: string;
  image?: { src: string; alt: string };
  notes: string[];
  changes: string[];
};

const contentBase = "https://raw.githubusercontent.com/ripgrim/bonk-site/main/content/";

const resolve = (src: string) => (/^(https?:)?\/\//.test(src) || src.startsWith("/") ? src : contentBase + src);

const slug = (text: string) =>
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

export function useChangelog() {
  const [entries, setEntries] = useState(() => parse(bundled));
  useEffect(() => {
    let alive = true;
    fetch("/api/changelog")
      .then((res) => (res.ok ? res.text() : Promise.reject()))
      .then((text) => {
        const fresh = parse(text);
        if (alive && fresh.length) setEntries(fresh);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return entries;
}
