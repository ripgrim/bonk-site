import { useEffect } from "react";
import { useChangelog } from "./entries";
import { ChangeList, Footer, Nav, shell } from "./ui";

export default function Changelog() {
  const entries = useChangelog();

  useEffect(() => {
    document.title = "Changelog | Bonk";
  }, []);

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
            <p className="text-[15px] leading-[34px] text-white/45 lg:sticky lg:top-8 lg:w-[220px] lg:shrink-0 lg:self-start">{entry.date}</p>
            <div className="flex max-w-[768px] min-w-0 flex-1 flex-col gap-7">
              <h2 className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-balance">{entry.title}</h2>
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
