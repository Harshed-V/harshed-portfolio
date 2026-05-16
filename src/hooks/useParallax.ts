import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useParallax(speed: number = 0.1) {
  const ref = useRef<any>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const movement = element.offsetHeight * speed;

    const anim = gsap.to(element, {
      y: movement,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      anim.kill();
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [speed]);

  return ref;
}
