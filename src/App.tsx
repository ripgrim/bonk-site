import { useEffect, useState, type FormEvent } from "react";
import { links, update } from "./site";

const shell = "mx-auto w-full max-w-[1200px] px-6 lg:px-0";

function usePlayers() {
  const [players, setPlayers] = useState<number | null>(null);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch("/api/players");
        const data = await res.json();
        if (alive) setPlayers(typeof data.players === "number" ? data.players : null);
      } catch {
        if (alive) setPlayers(null);
      }
    };
    load();
    const timer = setInterval(load, 30000);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, []);
  return players;
}

function PlayIcon() {
  return (
    <svg width="14" height="16" viewBox="0 0 18 20" aria-hidden="true">
      <path d="M3 1.8v16.4c0 .8.9 1.3 1.6.9l13-8.2c.6-.4.6-1.4 0-1.8l-13-8.2C3.9.5 3 1 3 1.8Z" fill="currentColor" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const darkButton =
  "push inline-flex items-center gap-2 rounded-[14px] bg-raised/90 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_0_1px_rgba(0,0,0,0.5),0_4px_0_#0a0b0c] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_0_1px_rgba(0,0,0,0.5),0_1px_0_#0a0b0c]";

function Nav() {
  return (
    <nav className={`${shell} relative z-10 flex items-center justify-between py-6`}>
      <a href="/" className="block shrink-0">
        <img src="/logo.svg" alt="Bonk" width={79} height={38} className="h-8 w-auto sm:h-[38px]" />
      </a>
      <div className="flex items-center gap-5 text-sm font-medium text-white/70 sm:gap-8">
        <a className="transition hover:text-white" href="#updates">Changelog</a>
        <a className="transition hover:text-white" href="#bugs">Report a bug</a>
        <a className="transition hover:text-white" href={links.discord} target="_blank" rel="noreferrer">Discord</a>
      </div>
    </nav>
  );
}

function Hero({ players }: { players: number | null }) {
  return (
    <header className="relative flex min-h-[640px] flex-col overflow-hidden lg:h-[760px]">
      <img src="/img/hero.webp" alt="" className="absolute inset-0 h-full w-full object-cover object-[62%_40%]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,15,17,0.94)_0%,rgba(14,15,17,0.7)_36%,rgba(14,15,17,0)_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,15,17,0.55)_0%,rgba(14,15,17,0)_22%,rgba(14,15,17,0)_70%,#0E0F11_100%)]" />
      <Nav />
      <div className={`${shell} relative mt-auto flex flex-col items-start gap-5 pb-20 lg:pb-28`}>
        <h1 className="max-w-[580px] text-[44px] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[64px]">
          Bonk your friends into the sky
        </h1>
        <p className="max-w-[460px] text-lg leading-7 text-balance text-white/70">The more you hit them, the farther they fly.</p>
        <div className="flex flex-wrap gap-3 pt-3">
          <a
            href={links.play}
            target="_blank"
            rel="noreferrer"
            className="push inline-flex h-[52px] items-center gap-2.5 rounded-[14px] bg-[linear-gradient(180deg,#BC63FF_0%,#A544F7_100%)] pr-[26px] pl-[22px] text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_0_1px_#6D1EA3,0_4px_0_#5A168A,0_14px_19px_-16px_rgba(177,81,255,0.7)] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_0_1px_#6D1EA3,0_1px_0_#5A168A]"
          >
            <PlayIcon />
            Quick Join
          </a>
          <a href={links.discord} target="_blank" rel="noreferrer" className={`${darkButton} h-[52px] px-[22px] text-[15px]`}>
            Join the Discord
          </a>
        </div>
        {players !== null && players > 0 && (
          <p className="flex items-center gap-2 text-sm text-white/55">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-volt opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-volt" />
            </span>
            {players === 1 ? "1 player online now" : `${players} players online now`}
          </p>
        )}
      </div>
    </header>
  );
}

function Feature() {
  return (
    <section className={`${shell} flex flex-col-reverse items-center gap-10 pt-6 pb-24 lg:flex-row lg:gap-16 lg:pb-30`}>
      <div className="flex w-full flex-col gap-4 lg:w-[400px] lg:shrink-0">
        <h2 className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-balance">Fight the whole server at once</h2>
        <p className="text-[15px] leading-6 text-white/60">
          Bonk Arena puts up to 50 players on one island, and every KO you land counts toward the in-game leaderboard.
        </p>
        <p className="text-[15px] leading-6 text-white/60">Got beef with someone? Queue a duel and settle it one on one.</p>
      </div>
      <img
        src="/img/feature.webp"
        alt="Two players trading hits on the island"
        loading="lazy"
        className="cut-tl-br aspect-[736/480] w-full bg-field object-cover lg:ml-auto lg:w-[736px]"
      />
    </section>
  );
}

function Updates() {
  return (
    <section id="updates" className={`${shell} flex scroll-mt-8 flex-col items-center gap-10 pb-24 lg:flex-row lg:gap-14 lg:pb-30`}>
      <div className="cut-tr-bl relative aspect-[768/440] w-full shrink-0 overflow-hidden bg-field lg:w-[768px]">
        <img src="/img/update.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_55%]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,15,17,0)_40%,rgba(14,15,17,0.85)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-[22px] leading-7 font-semibold tracking-[-0.02em] sm:text-[28px] sm:leading-[34px]">What's new</h2>
            <p className="text-[15px] leading-[22px] text-white/70">
              {update.name}, {update.date}
            </p>
          </div>
          <a href={links.discord} target="_blank" rel="noreferrer" className={`${darkButton} h-11 shrink-0 px-[18px] text-[15px] max-sm:hidden`}>
            See every update
            <Arrow />
          </a>
        </div>
      </div>
      <div className="flex w-full flex-col items-start gap-8 lg:w-[376px]">
        <ul className="flex w-full flex-col gap-[18px]">
          {update.changes.map((change) => (
            <li key={change} className="flex items-start gap-3 text-[15px] leading-6 text-white/80">
              <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-volt" />
              {change}
            </li>
          ))}
        </ul>
        <a href={links.discord} target="_blank" rel="noreferrer" className={`${darkButton} h-11 px-[18px] text-[15px] sm:hidden`}>
          See every update
          <Arrow />
        </a>
      </div>
    </section>
  );
}

type Status = "idle" | "sending" | "sent" | "error";

function BugReport() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!message.trim() || status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, website: form.get("website") }),
      });
      if (!res.ok) throw new Error();
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const note =
    status === "sent"
      ? "Got it, thanks for the report."
      : status === "error"
        ? "That didn't send. Try again or drop it in the Discord."
        : "Tell us what happened and we'll fix it.";

  return (
    <section id="bugs" className={`${shell} flex scroll-mt-8 flex-col gap-6 pb-24 lg:flex-row lg:items-center lg:justify-between lg:gap-12`}>
      <div className="flex flex-col gap-1">
        <h2 className="text-lg leading-6 font-semibold">Found a bug?</h2>
        <p className={`text-[15px] leading-[22px] ${status === "error" ? "text-white/80" : "text-white/50"}`} aria-live="polite">
          {note}
        </p>
      </div>
      <form onSubmit={submit} className="flex w-full gap-2.5 lg:w-auto">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <input
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            if (status !== "idle" && status !== "sending") setStatus("idle");
          }}
          maxLength={1000}
          placeholder="What happened?"
          aria-label="What happened?"
          className="h-12 min-w-0 flex-1 rounded-xl bg-field px-4 text-[15px] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] outline-none placeholder:text-white/35 focus:shadow-[inset_0_0_0_1px_rgba(177,81,255,0.7)] lg:w-[420px] lg:flex-none"
        />
        <button type="submit" disabled={status === "sending"} className={`${darkButton} h-12 cursor-pointer px-5 text-[15px] disabled:opacity-60`}>
          {status === "sending" ? "Sending" : "Send"}
        </button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className={`${shell} flex items-center justify-between pb-12`}>
      <img src="/logo.svg" alt="Bonk" width={50} height={24} loading="lazy" className="h-6 w-auto" />
      <span className="text-sm text-white/40">Bonk is a game on Vortex.</span>
    </footer>
  );
}

export default function App() {
  const players = usePlayers();
  return (
    <main className="min-h-screen bg-ink font-sans text-white">
      <Hero players={players} />
      <Feature />
      <Updates />
      <BugReport />
      <Footer />
    </main>
  );
}
