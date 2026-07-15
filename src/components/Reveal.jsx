import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { duration, ease, move, prefersReducedMotion } from "../lib/motion";

// Fades + rises a section header/block into view once it crosses into the
// viewport. Single source of the "standard reveal" motion used everywhere
// except grids (see useStaggerReveal) and the Hero/Story text treatments.
export default function Reveal({ as: Tag = "div", direction = "up", delay = 0, className = "", children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    const from = { opacity: 0 };
    if (direction === "up") from.y = move.riseDistance;
    if (direction === "left") from.x = -move.sideDistance;
    if (direction === "right") from.x = move.sideDistance;
    if (direction === "scale") from.scale = 0.94;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        from,
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration: duration.entrance,
          delay,
          ease: ease.entrance,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );
    });

    return () => ctx.revert();
  }, [direction, delay]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
