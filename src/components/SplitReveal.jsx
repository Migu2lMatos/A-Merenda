import { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap } from "../lib/gsap";
import { duration, ease, stagger, prefersReducedMotion } from "../lib/motion";

// Line-by-line masked text reveal (SplitType + GSAP ScrollTrigger), used for
// the História prose where reading rhythm matters more than a single block fade.
export default function SplitReveal({ as: Tag = "p", className = "", children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    const split = new SplitType(el, { types: "lines", lineClass: "split-line" });
    const inners = (split.lines ?? []).map((line) => {
      line.style.overflow = "hidden";
      line.style.display = "block";
      const inner = document.createElement("span");
      inner.style.display = "inline-block";
      inner.style.willChange = "transform";
      while (line.firstChild) inner.appendChild(line.firstChild);
      line.appendChild(inner);
      return inner;
    });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inners,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: duration.entrance,
          ease: ease.entrance,
          stagger: stagger.lines,
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
        },
      );
    });

    return () => {
      ctx.revert();
      split.revert();
    };
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
