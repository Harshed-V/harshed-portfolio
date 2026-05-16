import { Icon } from "./Icon";

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <div>
          <h2 className="font-headline text-7xl md:text-[10rem] font-extrabold tracking-tighter leading-[0.85]">
            SAY<br />
            <span className="text-sakura italic font-light">HELLO.</span>
          </h2>
          <p className="mt-8 max-w-md text-on-surface-variant leading-relaxed">
            Currently looking for opportunities to build something remarkable. Let's collaborate.
          </p>
          <div className="mt-12 flex gap-6 text-sakura">
            <a href="#" className="hover:scale-110 transition-transform"><Icon name="alternate_email" /></a>
            <a href="#" className="hover:scale-110 transition-transform"><Icon name="terminal" /></a>
            <a href="#" className="hover:scale-110 transition-transform"><Icon name="person" /></a>
          </div>
        </div>
        <form className="space-y-6 glass-premium p-8 md:p-10" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant block mb-2">
              YOUR NAME
            </label>
            <input
              type="text"
              className="w-full bg-transparent border-b border-border focus:border-sakura outline-none py-3 font-body text-foreground transition-colors"
            />
          </div>
          <div>
            <label className="font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant block mb-2">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              placeholder="hello@world.com"
              className="w-full bg-transparent border-b border-border focus:border-sakura outline-none py-3 font-body text-foreground transition-colors placeholder:text-muted-foreground"
            />
          </div>
          <div>
            <label className="font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant block mb-2">
              MESSAGE
            </label>
            <textarea
              rows={4}
              className="w-full bg-transparent border-b border-border focus:border-sakura outline-none py-3 font-body text-foreground transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-sakura text-primary-foreground py-4 font-mono-jb text-xs tracking-[0.4em] hover:bg-sakura/90 transition-all"
          >
            SEND MESSAGE
          </button>
        </form>
      </div>
    </section>
  );
}
