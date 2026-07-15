import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/motion";

// The landing frame IS the brand moment: the real façade breathing slowly
// behind the wordmark. No buttons, no noise — those arrive on scroll,
// starting with the Welcome section right below.
export default function Hero() {
  const bgRef = useRef(null);
  const eyebrowRef = useRef(null);
  const titleRef = useRef(null);
  const lineRef = useRef(null);
  const sinceRef = useRef(null);
  const cueRef = useRef(null);

  useEffect(() => {
    const beats = [eyebrowRef.current, titleRef.current, lineRef.current, sinceRef.current];

    if (prefersReducedMotion()) {
      gsap.set([...beats, cueRef.current], { opacity: 1, y: 0, scaleX: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.set(bgRef.current, { scale: 1.16 });
      gsap.set([eyebrowRef.current, titleRef.current, sinceRef.current], { opacity: 0 });
      gsap.set(lineRef.current, { scaleX: 0 });
      gsap.set(cueRef.current, { opacity: 0 });

      const tl = gsap.timeline();

      tl.to(bgRef.current, { scale: 1.05, duration: 13, ease: "none" }, 0)
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
          0.35,
        )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 26, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out" },
          0.6,
        )
        .to(lineRef.current, { scaleX: 1, duration: 0.9, ease: "power3.inOut" }, 1.1)
        .fromTo(
          sinceRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          1.3,
        )
        .to(cueRef.current, { opacity: 1, duration: 0.8, ease: "power2.out" }, 2.1);
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink">
      <img
        ref={bgRef}
        src="/Espaço/fachada-loja.jpg"
        alt="Fachada da A Merenda, Padaria & Pastelaria, em Parede"
        className="absolute inset-0 h-full w-full object-cover opacity-50 will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/35 to-ink/85" />

      <div className="relative z-10 px-6 text-center">
        <p ref={eyebrowRef} className="text-xs font-medium uppercase tracking-[0.45em] text-gold-light/90 sm:text-sm">
          Padaria &amp; Pastelaria artesanal
        </p>
        <h1 ref={titleRef} className="mt-6 font-display text-6xl font-medium text-cream sm:text-7xl md:text-8xl">
          A Merenda
        </h1>
        <span ref={lineRef} className="mx-auto mt-8 block h-px w-24 origin-center bg-gold/70 sm:w-32" />
        <p ref={sinceRef} className="mt-6 text-sm tracking-[0.35em] text-cream/70 uppercase">
          Parede · desde 1987
        </p>
      </div>

      <div
        ref={cueRef}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-cream/50">Descubra</span>
        <span className="scroll-cue-line block h-8 w-px bg-cream/40" />
      </div>
    </section>
  );
}
