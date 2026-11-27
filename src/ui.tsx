import { links } from "./site";

export const shell = "mx-auto w-full max-w-[1200px] px-6 lg:px-0";

export function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const darkButton =
  "push inline-flex items-center gap-2 rounded-[14px] bg-raised/90 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_0_1px_rgba(0,0,0,0.5),0_4px_0_#0a0b0c] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_0_1px_rgba(0,0,0,0.5),0_1px_0_#0a0b0c]";

export function Nav() {
  const onChangelog = window.location.pathname.startsWith("/changelog");
  return (
    <nav className={`${shell} relative z-10 flex items-center justify-between py-6`}>
      <a href="/" className="block shrink-0">
        <img src="/logo.svg" alt="Bonk" width={79} height={38} className="h-8 w-auto sm:h-[38px]" />
      </a>
      <div className="flex items-center gap-5 text-sm font-medium text-white/70 sm:gap-8">
        <a
          className={`transition hover:text-white ${onChangelog ? "text-white" : ""}`}
          href="/changelog"
          aria-current={onChangelog ? "page" : undefined}
        >
          Changelog
        </a>
        <a className="transition hover:text-white" href="/#bugs">Report a bug</a>
        <a className="transition hover:text-white" href={links.discord} target="_blank" rel="noreferrer">Discord</a>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className={`${shell} flex items-center justify-between pb-12`}>
      <img src="/logo.svg" alt="Bonk" width={50} height={24} loading="lazy" className="h-6 w-auto" />
      <span className="text-sm text-white/40">Bonk is a game on Vortex.</span>
    </footer>
  );
}

export function ChangeList({ changes }: { changes: string[] }) {
  return (
    <ul className="flex w-full flex-col gap-[18px]">
      {changes.map((change) => (
        <li key={change} className="flex items-start gap-3 text-[15px] leading-6 text-white/80">
          <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-volt" />
          {change}
        </li>
      ))}
    </ul>
  );
}
