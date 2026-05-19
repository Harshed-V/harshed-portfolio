import { NAV } from "@/lib/constants";

export function Navbar({ scrolled }: { scrolled: boolean }) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-xl bg-background/70 border-b border-border" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-12">
        <a href="#top" className="font-headline text-sm font-semibold tracking-[0.4em]" aria-label="Harshed V - Home">
          HARSHED <span className="text-sakura">V</span>
        </a>
        <ul className="hidden items-center gap-10 md:flex">
          {NAV.map((n) => (
            <li key={n.label}>
              <a
                href={n.href}
                className="font-mono-jb text-[11px] tracking-[0.3em] text-on-surface-variant transition-colors hover:text-sakura"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/Harshed_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="font-mono-jb text-[11px] tracking-[0.25em] text-sakura border border-sakura/30 px-4 py-2 hover:bg-sakura hover:text-primary-foreground transition-all"
        >
          RESUME.PDF
        </a>
      </nav>
    </header>
  );
}
