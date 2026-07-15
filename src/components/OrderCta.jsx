import { business } from "../data/content";
import Reveal from "./Reveal";

// Emotional close before the practical Contacts section: one real photo of
// the bread wall, one invitation, two ways to act.
export default function OrderCta() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <img
        src="/Comida/montra-pao.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />

      <div className="relative mx-auto max-w-3xl px-5 py-28 text-center md:px-8 md:py-36">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-gold-light">Encomendas</p>
          <h2 className="mt-4 text-balance font-display text-4xl font-medium text-cream sm:text-5xl md:text-6xl">
            Todos os dias, a partir das 7h15, a porta está aberta.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-balance text-cream/70">
            Diga-nos o que precisa — do pão de cada dia ao bolo da próxima festa — e tratamos de tudo
            com o cuidado de sempre.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`https://wa.me/${business.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="btn-magnetic rounded-full bg-gold px-8 py-4 text-sm font-semibold text-ink hover:bg-gold-light"
            >
              Encomendar pelo WhatsApp
            </a>
            <a
              href={business.phoneHref}
              className="btn-magnetic rounded-full border border-cream/30 px-8 py-4 text-sm font-semibold text-cream hover:border-cream/60"
            >
              Ligar {business.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
