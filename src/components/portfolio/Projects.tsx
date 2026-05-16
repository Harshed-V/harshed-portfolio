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
      const totalProjects = PROJECTS.length;
      
      // Main Timeline for Cinematic Storytelling
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          // Extended duration for "breathing room"
          end: () => `+=${window.innerWidth * totalProjects * 2}`,
          pin: true,
          scrub: 1.5,
          invalidateOnRefresh: true,
          // Snap to focus moments
          snap: {
            snapTo: 1 / (totalProjects - 1),
            duration: { min: 0.5, max: 1.2 },
            delay: 0.1,
            ease: "power3.inOut"
          }
        },
      });

      PROJECTS.forEach((_, i) => {
        // Move to project
        if (i > 0) {
          tl.to(wrapper, {
            x: () => -(window.innerWidth * i),
            duration: 1,
            ease: "power2.inOut",
          });
        }

        // Focus Reveal (The "Story Moment")
        tl.fromTo(
          `.project-info-${i}`,
          { opacity: 0, x: 100, filter: "blur(10px)" },
          { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.8, ease: "power4.out" },
          "-=0.5"
        )
        .fromTo(
          `.bg-typo-${i}`,
          { x: 150, opacity: 0 },
          { x: -150, opacity: 0.03, duration: 2, ease: "none" },
          "<"
        )
        .fromTo(
          `.project-img-${i}`,
          { scale: 1.3, filter: "grayscale(100%) brightness(0.5)" },
          { scale: 1, filter: "grayscale(0%) brightness(1)", duration: 1.5, ease: "power2.out" },
          "<"
        );

        // Pause / Breathe moment
        tl.to({}, { duration: 1 });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="horizontal-container bg-background"
    >
      <div ref={wrapperRef} className="horizontal-wrapper">
        {PROJECTS.map((p, i) => (
          <div key={p.title} className="project-panel">
            {/* Giant Background Typography */}
            <div className={`bg-typo-giant bg-typo-${i}`}>{p.bgText}</div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 w-full items-center relative z-10 max-w-[1600px] mx-auto">
              {/* Left Side - Cinematic Image Panel */}
              <div className="lg:col-span-7">
                <div className="cinematic-img-container aspect-[16/9] lg:aspect-[16/10] group">
                  <img
                    src={p.image}
                    alt={p.title}
                    className={`cinematic-img project-img-${i} transition-transform duration-2000`}
                  />
                  <div className="noise-texture" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-90" />
                  
                  {/* Atmospheric Glow Shift */}
                  <div className="absolute inset-0 bg-sakura/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                </div>
              </div>

              {/* Right Side - Editorial Info */}
              <div className={`lg:col-span-5 space-y-8 lg:pr-20 project-info-${i}`}>
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <span className="font-mono-jb text-sakura text-xs tracking-[0.5em] font-bold">
                      {p.no}
                    </span>
                    <div className="h-[1px] w-12 bg-sakura/30" />
                    <span className="font-mono-jb text-on-surface-variant/60 text-[10px] tracking-[0.4em] uppercase">
                      {p.tag}
                    </span>
                  </div>
                  
                  <h3 className="font-headline text-5xl lg:text-8xl font-bold tracking-tighter leading-[0.85] text-balance">
                    {p.title}
                  </h3>
                  
                  <p className="text-on-surface-variant/80 text-xl leading-relaxed max-w-lg font-light text-balance">
                    {p.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {p.chips.map((c) => (
                    <span
                      key={c}
                      className="border border-sakura/10 bg-white/5 px-4 py-2 font-mono-jb text-[9px] tracking-[0.3em] text-on-surface-variant/70 uppercase"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 pt-8">
                  <a href={p.link} className="magnetic-button">
                    <ExternalLink size={14} />
                    <span>View Story</span>
                  </a>
                  <a 
                    href={p.github} 
                    className="flex items-center justify-center w-14 h-14 border border-sakura/20 text-sakura hover:bg-sakura hover:text-background transition-all duration-700 rounded-full group"
                  >
                    <Github size={22} className="group-hover:scale-110 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
