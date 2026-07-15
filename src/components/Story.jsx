import { useRef } from "react";
import { story } from "../data/content";
import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";
import { useStaggerReveal } from "../hooks/useStaggerReveal";

export default function Story() {
  const quotesRef = useRef(null);
  useStaggerReveal(quotesRef, "p", { stagger: 0.15, y: 16 });

  return (
    <section id="historia" className="bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal direction="left" className="relative">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/Comida/padeiro-tabuleiro.jpg"
              alt="Miguel Florentino com um tabuleiro de pão acabado de sair do forno, na montra da A Merenda"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-48 overflow-hidden rounded-xl border-4 border-cream shadow-xl sm:block md:-right-8 md:w-56">
            <img
              src="/Espaço/interior-balcao-vintage.webp"
              alt="Azulejo decorativo vintage com o nome A Merenda, no interior da loja"
              className="aspect-square w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="flex flex-col justify-center lg:pl-4">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-terracotta">04 · Desde {story.foundedYear}</p>
          <h2 className="mt-4 text-balance font-display text-4xl font-medium text-ink sm:text-5xl">
            A Nossa História
          </h2>

          {story.paragraphs.map((p) => (
            <SplitReveal key={p} className="mt-6 text-lg leading-relaxed text-ink-soft/80">
              {p}
            </SplitReveal>
          ))}

          <div ref={quotesRef} className="mt-10 space-y-6 border-l-2 border-gold-dark/40 pl-6">
            {story.quotes.map((q) => (
              <p key={q} className="font-display text-xl italic leading-snug text-ink/90">
                &ldquo;{q}&rdquo;
              </p>
            ))}
          </div>

          <p className="mt-8 text-sm font-medium tracking-wide text-ink-soft/60">
            Miguel e Rita, pai e filha, a manter viva a tradição.
          </p>
        </div>
      </div>
    </section>
  );
}
