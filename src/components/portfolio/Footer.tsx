export function Footer() {
  return (
    <footer className="relative px-6 pt-32 pb-12 border-t border-border overflow-hidden">
      <div className="absolute inset-x-0 top-0 flex justify-center pointer-events-none">
        <span className="font-japanese text-[14vw] text-sakura/5 leading-none -mt-12">
          精密さと情熱
        </span>
      </div>
      <div className="relative mx-auto max-w-[1400px]">
        <div className="text-center mb-16">
          <p className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter">
            HARSHED <span className="text-sakura italic font-light">V</span>
          </p>
          <p className="mt-4 font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant">
            "CRAFTED WITH PRECISION, DELIVERED WITH LOGIC."
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="font-mono-jb text-[10px] tracking-[0.3em] text-on-surface-variant">
            © 2024 PORTFOLIO SYSTEM. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant hover:text-sakura">
              GITHUB
            </a>
            <a href="#" className="font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant hover:text-sakura">
              LINKEDIN
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
