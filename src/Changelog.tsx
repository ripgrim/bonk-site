import { useEffect, useRef, useState } from "react";
import { useChangelog } from "./entries";
import { ChangeList, Footer, Nav, shell } from "./ui";

const focusId = decodeURIComponent(window.location.pathname.split("/")[2] ?? "");

function CopyLink({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <button
      type="button"
      className="text-left text-[15px] leading-6 text-white/45 transition hover:text-white"
      onClick={() => {
        navigator.clipboard?.writeText(`${window.location.origin}/changelog/${id}`).then(() => setCopied(true), () => {});
      }}
    >
      {copied ? "Copied" : "Copy link"}
    </button>
  );
}

export default function Changelog() {
  const entries = useChangelog();
  const focused = entries.find((entry) => entry.id === focusId);
  const scrolled = useRef(false);

  useEffect(() => {
    document.title = focused ? `${focused.title} | Bonk` : "Changelog | Bonk";
    if (focused && !scrolled.current) {
      scrolled.current = true;
      document.getElementById(focused.id)?.scrollIntoView({ block: "start" });
    }
  }, [focused]);

  return (
    <main className="min-h-screen bg-ink font-sans text-white">
      <Nav />
      <header className={`${shell} flex flex-col gap-4 pt-14 pb-16 lg:pt-20 lg:pb-24`}>
        <h1 className="text-[44px] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[56px]">Changelog</h1>
        <p className="text-lg leading-7 text-white/60">Everything that's changed in Bonk, newest first.</p>
      </header>
      <div className={`${shell} flex flex-col gap-20 pb-28 lg:gap-28`}>
        {entries.map((entry) => (
          <article key={entry.id} id={entry.id} className="flex scroll-mt-8 flex-col gap-4 lg:flex-row lg:gap-12">
            <div className="flex flex-col gap-1 lg:sticky lg:top-8 lg:w-[220px] lg:shrink-0 lg:self-start">
              <p className="text-[15px] leading-[34px] text-white/45">{entry.date}</p>
              <CopyLink id={entry.id} />
            </div>
            <div className="flex max-w-[768px] min-w-0 flex-1 flex-col gap-7">
              <h2 className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-balance">
                <a href={`/changelog/${entry.id}`} className="transition hover:text-white/80">
                  {entry.title}
                </a>
              </h2>
              {entry.image && (
                <img
                  src={entry.image.src}
                  alt={entry.image.alt}
                  loading="lazy"
                  className="cut-tr-bl aspect-[768/440] w-full bg-field object-cover object-[50%_55%]"
                />
              )}
              {entry.notes.map((note) => (
                <p key={note} className="text-[15px] leading-6 text-white/70">
                  {note}
                </p>
              ))}
              {entry.changes.length > 0 && <ChangeList changes={entry.changes} />}
            </div>
          </article>
        ))}
      </div>
      <Footer />
    </main>
  );
}
