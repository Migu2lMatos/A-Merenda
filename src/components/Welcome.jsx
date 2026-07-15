import { business } from "../data/content";
import { TrophyIcon } from "./icons";
import Reveal from "./Reveal";

// First scroll beat after the brand frame: the interior opens up and the
// practical layer arrives — award badge, promise, and the two ways to act.
export default function Welcome() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <img
        src="/Espaço/interior-montra-pao.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/55 to-ink" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-28 md:px-8 md:py-40">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ink/60 px-4 py-2 backdrop-blur-sm">
            <TrophyIcon className="h-4 w-4 text-gold-light" />
            <span className="text-sm font-medium text-gold-light">Melhor Bolo-Rei de Portugal</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-7 max-w-3xl text-balance font-display text-4xl font-medium leading-[1.1] text-cream sm:text-5xl md:text-6xl">
            Quase quatro décadas a fazer o pão como se fazia antigamente.
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-balance text-lg text-cream/75">
            Um negócio de família em Parede, do forno à montra, todos os dias.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`https://wa.me/${business.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="btn-magnetic rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink hover:bg-gold-light"
            >
              Encomendar pelo WhatsApp
            </a>
            <a
              href="#produtos"
              className="btn-magnetic rounded-full border border-cream/30 px-7 py-3.5 text-sm font-semibold text-cream hover:border-cream/60"
            >
              Ver produtos
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
