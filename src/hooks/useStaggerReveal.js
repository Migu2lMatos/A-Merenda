import { useEffect } from "react";
import { gsap } from "../lib/gsap";
import { duration, ease, move, stagger as staggerConfig, prefersReducedMotion } from "../lib/motion";

// Staggers every element matching `selector` inside containerRef as the
// container enters the viewport. Used for the product grid and the award
// badge sequence — anywhere a set of siblings should reveal as one gesture.
export function useStaggerReveal(containerRef, selector, options = {}) {
  const { stagger = staggerConfig.cards, y = move.riseDistance } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion()) return undefined;

    const items = container.querySelectorAll(selector);
    if (!items.length) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: duration.entrance,
          ease: ease.entrance,
          stagger,
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        },
      );
    }, container);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, selector, stagger, y]);
}
