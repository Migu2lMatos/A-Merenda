import { press } from "../data/content";
import Reveal from "./Reveal";

export default function Press() {
  return (
    <section id="imprensa" className="border-y border-ink/10 bg-paper py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal direction="scale">
          <p className="text-center text-sm font-medium uppercase tracking-[0.3em] text-ink-soft/50">
            Destacado por
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-16 gap-y-6">
            {press.map((p) => (
              <span key={p.outlet} className="font-display text-2xl tracking-wide text-ink-soft/70 sm:text-3xl">
                {p.outlet}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
