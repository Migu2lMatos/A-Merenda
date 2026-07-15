import { useEffect, useRef, useState } from "react";
import { gallery } from "../data/content";
import Reveal from "./Reveal";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { ease, prefersReducedMotion } from "../lib/motion";

export default function Gallery() {
  const frameRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = gallery[activeIndex];

  useEffect(() => {
    const frames = frameRefs.current.filter(Boolean);
    if (!frames.length) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(frames, { opacity: 1, x: 0, rotate: 0, scale: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      frames.forEach((frame, i) => {
        const rest = gallery[i].rotate ?? 0;
        const from = i % 2 === 0 ? -7 : 7;

        gsap.set(frame, { opacity: 0, x: 70, rotate: rest + from, scale: 0.94 });

        gsap.to(frame, {
          opacity: 1,
          x: 0,
          rotate: rest,
          scale: 1,
          duration: 1.1,
          ease: ease.entrance,
          scrollTrigger: { trigger: frame, start: "top 85%", toggleActions: "play none none none" },
        });

        ScrollTrigger.create({
          trigger: frame,
          start: "top 55%",
          end: "bottom 45%",
          onToggle: (self) => {
            if (self.isActive) setActiveIndex(i);
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="galeria" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <Reveal>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-terracotta">03 · Um olhar por dentro</p>
              <h2 className="mt-4 text-balance font-display text-4xl font-medium text-ink sm:text-5xl">Galeria</h2>
              <p className="mt-4 max-w-sm text-ink-soft/70">
                Pouca coisa mudou desde 1987. E é por isso que gostamos de a mostrar.
              </p>
            </Reveal>

            <div className="mt-10 hidden border-t border-ink/10 pt-8 lg:block">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-terracotta">{active.eyebrow}</p>
              <p className="mt-3 font-display text-2xl text-ink">{active.title}</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft/70">{active.caption}</p>

              <div className="mt-6 flex gap-2">
                {gallery.map((item, i) => (
                  <span
                    key={item.id}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === activeIndex ? "w-8 bg-terracotta" : "w-3 bg-ink/15"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-24 lg:gap-36">
            {gallery.map((item, i) => (
              <figure
                key={item.id}
                ref={(el) => {
                  frameRefs.current[i] = el;
                }}
                className="will-change-transform"
              >
                <div className="overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgba(36,26,18,0.35)]">
                  <img src={item.image} alt={item.title} className="aspect-[4/5] w-full object-cover" loading="lazy" />
                </div>
                <figcaption className="mt-4 lg:hidden">
                  <p className="text-xs font-medium uppercase tracking-[0.25em] text-terracotta">{item.eyebrow}</p>
                  <p className="mt-2 font-display text-xl text-ink">{item.title}</p>
                  <p className="mt-1 text-sm text-ink-soft/70">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
