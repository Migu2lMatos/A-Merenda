import { useRef } from "react";
import { awards, goldMedal } from "../data/content";
import Reveal from "./Reveal";
import { useStaggerReveal } from "../hooks/useStaggerReveal";
import { stagger } from "../lib/motion";
import { MedalIcon } from "./icons";

export default function Awards() {
  const listRef = useRef(null);
  useStaggerReveal(listRef, ":scope > div", { stagger: stagger.badges, y: 16 });

  return (
    <section id="premios" className="relative border-t border-cream/5 bg-ink py-24 md:py-32">
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-gold-light">01 · Reconhecimento nacional</p>
          <h2 className="mt-4 text-balance font-display text-4xl font-medium text-cream sm:text-5xl">Prémios</h2>
          <p className="mt-4 text-cream/70">
            Quatro anos seguidos a subir ao pódio com o nosso Bolo-Rei, a receita que nos levou muito
            para além de Parede.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal direction="left" className="group relative overflow-hidden rounded-2xl">
            <img
              src="/Comida/bolo-rei.jpg"
              alt="Bolo-Rei premiado da A Merenda, sobre prato dourado com o logótipo da marca"
              className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
              <div className="rounded-xl border border-gold/40 bg-ink/70 px-4 py-3 backdrop-blur-sm">
                <p className="font-display text-lg font-medium text-gold-light">1º lugar nacional</p>
                <p className="text-xs text-cream/70">Melhor Bolo-Rei de Portugal · 2023</p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-3">
            <div ref={listRef} className="flex flex-col divide-y divide-cream/10">
              {awards.map((a) => (
                <div key={a.year} className="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-5 py-5 first:pt-0 last:pb-0 sm:grid-cols-[4.5rem_1fr]">
                  <span
                    className={`font-display text-2xl tabular-nums sm:text-3xl ${
                      a.highlight ? "text-gold-light" : "text-cream/35"
                    }`}
                  >
                    {a.year}
                  </span>
                  <div>
                    <p className={`leading-snug ${a.highlight ? "font-medium text-cream" : "text-cream/75"}`}>{a.title}</p>
                    {a.note && <p className="mt-1 text-sm text-cream/45">{a.note}</p>}
                  </div>
                </div>
              ))}
            </div>

            <Reveal
              delay={0.15}
              className="mt-4 flex items-center gap-4 rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/10 to-transparent p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light">
                <MedalIcon />
              </span>
              <div>
                <p className="font-display text-lg text-gold-light">{goldMedal.title}</p>
                <p className="text-sm text-cream/70">{goldMedal.description}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
