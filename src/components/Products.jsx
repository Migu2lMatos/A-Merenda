import { useRef } from "react";
import { products, whatsappOrderLink } from "../data/content";
import { ProductCard, ProductRow } from "./ProductCard";
import Reveal from "./Reveal";
import { useStaggerReveal } from "../hooks/useStaggerReveal";
import { TrophyIcon } from "./icons";

export default function Products() {
  const gridRef = useRef(null);
  useStaggerReveal(gridRef, ":scope > *");

  const [boloRei, ...others] = products.featured;

  return (
    <section id="produtos" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-terracotta">02 · Fabrico artesanal</p>
          <h2 className="mt-4 text-balance font-display text-4xl font-medium text-ink sm:text-5xl">Produtos</h2>
          <p className="mt-4 text-ink-soft/70">
            Não publicamos preços de propósito. Fale connosco e tratamos da sua encomenda.
          </p>
        </Reveal>

        <Reveal
          direction="scale"
          className="mt-12 grid overflow-hidden rounded-3xl bg-ink shadow-[0_40px_80px_-32px_rgba(36,26,18,0.5)] lg:grid-cols-[1.2fr_1fr]"
        >
          <div className="img-hover-zoom group aspect-[4/3] overflow-hidden lg:aspect-auto">
            <img
              src={boloRei.image}
              alt="Bolo-Rei premiado da A Merenda, sobre prato dourado com o logótipo da marca"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5">
              <TrophyIcon className="h-3.5 w-3.5 text-gold-light" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-light">
                O melhor de Portugal · 2023
              </span>
            </span>
            <h3 className="mt-6 font-display text-3xl text-cream md:text-4xl">{boloRei.name}</h3>
            <p className="mt-4 leading-relaxed text-cream/70">{boloRei.description}</p>
            <p className="mt-3 text-sm leading-relaxed text-cream/50">
              Na época e por encomenda, o ano inteiro. É o bolo que trouxe quatro prémios para Parede.
            </p>
            <a
              href={whatsappOrderLink(boloRei.name)}
              target="_blank"
              rel="noreferrer"
              className="btn-magnetic mt-8 w-fit rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink hover:bg-gold-light"
            >
              Encomendar o Bolo-Rei
            </a>
          </div>
        </Reveal>

        <div ref={gridRef} className="mt-8 grid gap-8 sm:grid-cols-2">
          {others.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal direction="left">
            <h3 className="font-display text-2xl text-ink">Também os nossos clássicos</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft/60">
              Sempre na montra, com a receita de sempre. As fotografias ainda vêm aí.
            </p>
          </Reveal>
          <Reveal direction="right" className="rounded-2xl border border-ink/10 bg-cream/40 px-6 md:px-8">
            {products.classics.map((p) => (
              <ProductRow key={p.id} product={p} />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
