import { PROJECTS } from "@/lib/constants";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Github } from "lucide-react";

export function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    if (!section || !wrapper) return;

    let ctx = gsap.context(() => {
      // Horizontal Scroll
      gsap.to(wrapper, {
        x: () => -(wrapper.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${wrapper.scrollWidth}`,
          pin: true,
          scrub: 1.5, // Heavier scrub for cinematic feel
          invalidateOnRefresh: true,
        },
      });

      // Parallax for images and background text
      PROJECTS.forEach((_, i) => {
        gsap.fromTo(
          `.bg-typo-${i}`,
          { x: 100 },
          {
            x: -200,
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${wrapper.scrollWidth}`,
              scrub: 2,
            },
          }
        );

        gsap.to(`.project-img-${i}`, {
          scale: 1.25,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${wrapper.scrollWidth}`,
            scrub: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="horizontal-container bg-background pt-20 lg:pt-24"
    >
      <div ref={wrapperRef} className="horizontal-wrapper">
        {PROJECTS.map((p, i) => (
          <div key={p.title} className="project-panel group/panel pt-32 pb-20 lg:pt-36 lg:pb-20">
            {/* Giant Background Typography */}
            <div className={`bg-typo-giant bg-typo-${i}`}>{p.bgText}</div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 w-full items-start relative z-10 max-w-[1600px] mx-auto px-4 lg:px-6">
              {/* Cinematic Image Panel */}
              <div className="lg:col-span-6 relative self-start">
                {/* Subtle Ambient Glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-sakura/20 via-sakura/5 to-transparent rounded-2xl blur-2xl opacity-40 group-hover/panel:opacity-80 transition-all duration-1000 -z-10" />
                
                <div className="cinematic-img-container aspect-[16/9] lg:aspect-[16/10] group rounded-2xl border border-white/10 group-hover/panel:border-sakura/30 transition-all duration-700 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.9)]">
                  <img
                    src={p.image}
                    alt={`${p.title} - Project by Harshed V`}
                    className={`cinematic-img project-img-${i} group-hover:scale-105 transition-transform duration-1000 ease-out`}
                  />
                  <div className="noise-texture opacity-[0.03]" />
                  {/* Premium Cinematic Lighting Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background/50 opacity-40" />
                  <div className="absolute inset-0 bg-sakura/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Subtle Glass Reflection Border */}
                  <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none group-hover:border-white/20 transition-colors duration-700" />
                </div>
              </div>

              {/* Editorial Info */}
              <div className="lg:col-span-6 flex flex-col justify-start h-full min-h-[38rem] gap-8 lg:pl-8 xl:pl-12">
                <div className="space-y-5 lg:max-w-[30rem]">
                  <div className="flex items-center gap-4 lg:gap-6">
                    <span className="font-mono-jb text-sakura text-xs tracking-[0.5em] font-bold">
                      {p.no}
                    </span>
                    <div className="h-[1px] w-8 lg:w-12 bg-sakura/30" />
                    <span className="font-mono-jb text-on-surface-variant/60 text-[10px] tracking-[0.4em] uppercase">
                      {p.tag}
                    </span>
                  </div>
                  
                  <h3 className="font-headline text-4xl lg:text-6xl xl:text-6xl font-bold tracking-tight leading-[0.98] text-foreground group-hover/panel:text-sakura/90 transition-colors duration-700">
                    {p.title}
                  </h3>
                  
                  <p className="text-on-surface-variant/80 text-base lg:text-lg xl:text-xl leading-relaxed max-w-lg font-light tracking-wide">
                    {p.desc}
                  </p>
                </div>

                <div className="project-details flex flex-col gap-6 -mt-2 lg:-mt-4">
                  <div className="flex flex-wrap gap-2.5 xl:gap-3 pt-2">
                    {p.chips.map((c) => (
                      <span
                        key={c}
                        className="project-chip border border-sakura/10 bg-white/[0.03] hover:bg-white/[0.08] transition-colors px-4 py-2 rounded-full font-mono-jb text-[9px] tracking-[0.3em] text-on-surface-variant/70 uppercase backdrop-blur-sm"
                      >
                        {c}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-2 lg:pt-4">
                    <a href={p.link} target="_blank" rel="noreferrer" className="magnetic-button min-w-[13rem]" aria-label={`View ${p.title} Project by Harshed V`}>
                      <ExternalLink size={14} className="group-hover:rotate-12 transition-transform" />
                      <span>View Project</span>
                    </a>
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${p.title} GitHub Repository by Harshed V`}
                      className="flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 border border-sakura/20 text-sakura hover:bg-sakura hover:text-background transition-all duration-500 rounded-full group"
                    >
                      <Github size={20} className="group-hover:scale-110 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
