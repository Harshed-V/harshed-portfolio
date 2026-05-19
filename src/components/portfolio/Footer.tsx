export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border px-6 pt-20 pb-10">
      <div className="absolute inset-x-0 top-0 h-24 pointer-events-none bg-gradient-to-b from-background/70 to-transparent" />
      <div className="absolute inset-x-0 top-2 flex justify-center pointer-events-none">
        <span className="font-japanese text-[10vw] leading-none text-sakura/4 blur-[0.2px] -mt-8">
          精密さと情熱
        </span>
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="text-center mb-10 md:mb-12">
          <p className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter">
            HARSHED <span className="text-sakura italic font-light">V</span>
          </p>
          <p className="mt-3 font-mono-jb text-[9px] tracking-[0.38em] text-on-surface-variant/80">
            "CRAFTED WITH PRECISION, DELIVERED WITH LOGIC."
          </p>
        </div>

        <div className="footer-rail flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border pt-6">
          <p className="font-mono-jb text-[9px] tracking-[0.28em] text-on-surface-variant/80">
            &copy; {year} Harshed V — Crafted with precision.
          </p>
          <div className="flex gap-6">
            <a
              href="https://github.com/Harshed-V"
              target="_blank"
              rel="noreferrer"
              aria-label="Harshed V's GitHub Profile"
              className="font-mono-jb text-[9px] tracking-[0.36em] text-on-surface-variant/80 hover:text-sakura transition-colors"
            >
              GITHUB
            </a>
            <a
              href="https://www.linkedin.com/in/harshed-v4/"
              target="_blank"
              rel="noreferrer"
              aria-label="Harshed V's LinkedIn Profile"
              className="font-mono-jb text-[9px] tracking-[0.36em] text-on-surface-variant/80 hover:text-sakura transition-colors"
            >
              LINKEDIN
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
