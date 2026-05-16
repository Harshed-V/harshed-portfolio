import { useParallax } from "@/hooks/useParallax";

export function Bio() {
  const imgRef = useParallax(0.15);
  return (
    <section id="bio" className="relative px-6 py-32 md:py-48">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-1 hidden md:flex flex-col gap-8 items-center">
          <span className="vertical-text font-japanese text-xl text-sakura/60">デジタル職人</span>
          <span className="vertical-text font-japanese text-xl text-on-surface-variant/40">創造性</span>
        </div>
        <div className="md:col-span-6 space-y-8">
          <div>
            <p className="font-mono-jb text-[10px] tracking-[0.5em] text-sakura mb-4">— INTRO</p>
            <h2 className="font-headline text-6xl md:text-7xl font-bold tracking-tight">BIO</h2>
          </div>
          <p className="text-on-surface-variant leading-relaxed text-lg">
            Based in India, I bridge the gap between high-performance systems and aesthetic user interfaces. My approach is rooted in the discipline of Java/DSA and the fluidity of modern web technologies.
          </p>
          <p className="text-on-surface-variant leading-relaxed">
            Currently pursuing Computer Science, I dedicate my time to building scalable digital ecosystems that prioritize both logic and visual storytelling.
          </p>
        </div>
        <div className="md:col-span-5 relative aspect-[4/5] glass-premium overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 japanese-grid opacity-30" />
          <span className="font-japanese text-[12rem] text-sakura/20 leading-none">魂</span>
          <span className="absolute bottom-4 left-4 font-mono-jb text-[10px] tracking-[0.4em] text-on-surface-variant">
            SOUL · 魂
          </span>
          <span className="absolute top-4 right-4 font-mono-jb text-[10px] tracking-[0.3em] text-sakura/60">
            N° 002
          </span>
        </div>
      </div>
    </section>
  );
}
