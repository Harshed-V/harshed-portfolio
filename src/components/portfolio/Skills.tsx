import { SKILLS } from "@/lib/constants";
import { Icon } from "./Icon";
import { useParallax } from "@/hooks/useParallax";

export function Skills() {
  const bgRef = useParallax(-0.1);
  return (
    <section id="skills" className="relative px-6 py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-center mb-20">
          <p className="font-mono-jb text-[10px] tracking-[0.5em] text-sakura mb-4">— TECHNICAL ARSENAL</p>
          <h2 className="font-headline text-6xl md:text-7xl font-bold tracking-tight">EXPERTISE</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {SKILLS.map((s) => (
            <div
              key={s.label}
              className="glass-premium aspect-square flex flex-col items-center justify-center gap-4 p-6"
            >
              <Icon name={s.icon} className="text-sakura !text-4xl" />
              <span className="font-mono-jb text-[10px] tracking-[0.3em] text-center">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
