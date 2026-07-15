import { manifesto } from "../data/content";
import Reveal from "./Reveal";

// The founder's words as a full-width typographic pause between sections —
// one sentence, given the same weight as any photograph on the page.
export default function Manifesto() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 md:py-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 font-display text-[16rem] leading-none text-cream/[0.03] select-none md:text-[26rem]"
      >
        &ldquo;
      </span>

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <Reveal>
          <blockquote className="text-balance font-display text-4xl font-light italic leading-[1.15] text-cream sm:text-5xl md:text-6xl">
            &ldquo;{manifesto.quote}&rdquo;
          </blockquote>
          <p className="mt-10 text-xs font-medium uppercase tracking-[0.4em] text-gold-light">
            {manifesto.author} · {manifesto.role}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
