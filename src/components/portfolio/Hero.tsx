export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center px-6 pt-32">
      <div className="absolute inset-0 japanese-grid opacity-60" />
      <div className="fog-layer" />
      <div className="absolute inset-y-0 left-6 hidden md:flex flex-col justify-between py-32">
        <span className="vertical-text font-japanese text-xs tracking-[0.5em] text-sakura/70">
          建築 · ARCHITECTURE
        </span>
        <span className="font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant">
          EST · 2024
        </span>
      </div>
      <div className="absolute inset-y-0 right-6 hidden md:flex flex-col items-end justify-between py-32">
        <span className="font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant">
          INDEX / 001
        </span>
        <span className="vertical-text font-japanese text-xs tracking-[0.5em] text-sakura/70">
          創造 · CREATION
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="font-mono-jb text-[10px] tracking-[0.6em] text-sakura mb-8">
          ─── ARCHITECTING THE FUTURE ───
        </p>
        <h1 className="font-headline text-[18vw] md:text-[12rem] leading-[0.9] font-extrabold tracking-tighter text-balance">
          HARSHED <span className="text-sakura italic font-light">V</span>
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-sm md:text-base text-on-surface-variant text-balance">
          Full-stack developer focused on <span className="text-sakura">cinematic digital experiences</span> and robust algorithmic architectures.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#work"
            className="bg-sakura text-primary-foreground px-8 py-3 font-mono-jb text-xs tracking-[0.3em] hover:bg-sakura/90 transition-all"
          >
            EXPLORE PORTFOLIO
          </a>
          <a
            href="#contact"
            className="border border-sakura/30 text-foreground px-8 py-3 font-mono-jb text-xs tracking-[0.3em] hover:border-sakura transition-all"
          >
            GET IN TOUCH
          </a>
        </div>
      </div>
    </section>
  );
}
