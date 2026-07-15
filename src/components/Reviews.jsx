import { reviews } from "../data/content";
import Reveal from "./Reveal";

function Star({ fill }) {
  return (
    <svg viewBox="0 0 20 20" className="h-6 w-6" aria-hidden="true">
      <defs>
        <linearGradient id={`star-fill-${fill}`}>
          <stop offset={`${fill * 100}%`} stopColor="#c79a49" />
          <stop offset={`${fill * 100}%`} stopColor="transparent" />
        </linearGradient>
      </defs>
      <path
        d="M10 1.5l2.59 5.25 5.79.84-4.19 4.08.99 5.77L10 14.77l-5.18 2.67.99-5.77L1.62 7.59l5.79-.84z"
        fill={`url(#star-fill-${fill})`}
        stroke="#c79a49"
        strokeWidth="1"
      />
    </svg>
  );
}

export default function Reviews() {
  const full = Math.floor(reviews.rating);
  const remainder = reviews.rating - full;

  return (
    <section id="avaliacoes" className="bg-cream py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <Reveal direction="scale">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-terracotta">A opinião de quem visita</p>
          <h2 className="mt-4 font-display text-4xl font-medium text-ink sm:text-5xl">Avaliações</h2>

          <div className="mt-8 flex items-center justify-center gap-3">
            <span className="font-display text-5xl text-ink">{reviews.rating.toFixed(1)}</span>
            <div>
              <div className="flex gap-0.5">
                {Array.from({ length: reviews.scale }).map((_, i) => (
                  <Star key={i} fill={i < full ? 1 : i === full ? remainder : 0} />
                ))}
              </div>
              <p className="mt-1 text-sm text-ink-soft/60">de {reviews.scale}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {reviews.themes.map((t) => (
              <span
                key={t}
                className="rounded-full border border-ink/10 bg-paper px-4 py-2 text-sm font-medium text-ink-soft/75"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
