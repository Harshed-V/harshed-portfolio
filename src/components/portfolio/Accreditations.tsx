import { ACCREDITATIONS } from "@/lib/constants";

export function Accreditations() {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-headline text-3xl font-light tracking-[0.3em] mb-12 text-on-surface-variant">
          ACCREDITATIONS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ACCREDITATIONS.map((a) => (
            <div key={a.title} className="glass-premium p-8">
              <p className="font-mono-jb text-[10px] tracking-[0.4em] text-sakura mb-6">{a.issuer}</p>
              <h3 className="font-headline text-2xl font-bold mb-2">{a.title}</h3>
              <p className="font-mono-jb text-[10px] tracking-[0.3em] text-on-surface-variant">
                {a.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
