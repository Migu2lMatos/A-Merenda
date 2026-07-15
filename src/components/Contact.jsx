import { business } from "../data/content";
import Reveal from "./Reveal";

const { lat, lng } = business.coords;
const bbox = [lng - 0.006, lat - 0.004, lng + 0.006, lat + 0.004].join("%2C");
const mapEmbedSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
const googleMapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;

const infoItems = [
  { label: "Telefone", value: business.phone, href: business.phoneHref },
  { label: "WhatsApp", value: business.whatsapp, href: `https://wa.me/${business.whatsappNumber}` },
  { label: "Email", value: business.email, href: `mailto:${business.email}` },
  { label: "Horário", value: business.hours },
  { label: "Morada", value: business.address, href: googleMapsUrl },
];

export default function Contact() {
  return (
    <section id="contactos" className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-gold-light">05 · Venha visitar-nos</p>
          <h2 className="mt-4 text-balance font-display text-4xl font-medium text-cream sm:text-5xl">Contactos</h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="left">
            <dl className="divide-y divide-cream/10 border-y border-cream/10">
              {infoItems.map((item) => (
                <div key={item.label} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-6">
                  <dt className="w-28 shrink-0 text-sm font-medium uppercase tracking-wide text-cream/45">
                    {item.label}
                  </dt>
                  <dd>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                        className="btn-magnetic link-underline inline-block text-cream/90 hover:text-gold-light"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-cream/90">{item.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {business.amenities.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-cream/15 px-3.5 py-1.5 text-xs font-medium text-cream/65"
                >
                  {a}
                </span>
              ))}
            </div>

            <p className="mt-6 text-sm text-cream/40">Pagamentos: {business.payments}</p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${business.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="btn-magnetic rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink hover:bg-gold-light"
              >
                Encomendar pelo WhatsApp
              </a>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-magnetic rounded-full border border-cream/30 px-7 py-3.5 text-sm font-semibold text-cream hover:border-cream/60"
              >
                Como chegar
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" className="overflow-hidden rounded-2xl border border-cream/10">
            <iframe
              title="Localização da A Merenda em Parede, Cascais"
              src={mapEmbedSrc}
              className="h-96 w-full grayscale-[15%] lg:h-full lg:min-h-[420px]"
              loading="lazy"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
