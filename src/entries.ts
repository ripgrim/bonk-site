import { useEffect, useState } from "react";
import bundled from "../content/changelog.md?raw";
import { parse } from "../api/_changelog.ts";

export { shortDate, type Entry } from "../api/_changelog.ts";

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
