import { whatsappOrderLink } from "../data/content";

export function ProductCard({ product }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-[0_1px_2px_rgba(36,26,18,0.06)] transition hover:shadow-[0_20px_40px_-16px_rgba(36,26,18,0.25)]">
      <div className="img-hover-zoom aspect-[4/3] overflow-hidden">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl text-ink">{product.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft/75">{product.description}</p>
        <a
          href={whatsappOrderLink(product.name)}
          target="_blank"
          rel="noreferrer"
          className="link-underline mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta"
        >
          Encomendar
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}

export function ProductRow({ product }) {
  return (
    <div className="group flex items-start justify-between gap-4 border-b border-ink/10 py-6 transition-colors first:pt-0 last:border-0 last:pb-0 hover:border-terracotta/30">
      <div>
        <h4 className="font-display text-lg text-ink transition-colors group-hover:text-terracotta">
          {product.name}
        </h4>
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink-soft/70">{product.description}</p>
      </div>
      <a
        href={whatsappOrderLink(product.name)}
        target="_blank"
        rel="noreferrer"
        className="link-underline shrink-0 whitespace-nowrap pt-1 text-sm font-semibold text-terracotta"
      >
        Encomendar →
      </a>
    </div>
  );
}
