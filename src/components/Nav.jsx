import { useEffect, useRef, useState } from "react";
import { business } from "../data/content";

const links = [
  { href: "#premios", label: "Prémios" },
  { href: "#produtos", label: "Produtos" },
  { href: "#galeria", label: "Galeria" },
  { href: "#historia", label: "A Nossa História" },
  { href: "#imprensa", label: "Imprensa" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#contactos", label: "Contactos" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  // Starts hidden: the landing frame belongs to the brand, not the menu.
  const [hidden, setHidden] = useState(true);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const lastY = useRef(0);

  // The landing frame stays clean: the bar only exists after the visitor
  // scrolls past most of the first screen. From then on it hides on scroll
  // down and returns on scroll up, the moment they look for it.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const threshold = window.innerHeight * 0.55;
      setScrolled(y > 32);
      setHidden(y < threshold || (y > lastY.current && y > threshold + 120));
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = links.map((l) => document.getElementById(l.href.slice(1))).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ink/95 shadow-[0_2px_24px_rgba(0,0,0,0.25)] backdrop-blur-md" : "bg-gradient-to-b from-ink/70 to-transparent"
      } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-semibold text-cream">A Merenda</span>
          <span className="hidden text-xs tracking-[0.2em] text-gold-light/80 uppercase sm:inline">desde 1987</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex lg:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`link-underline text-sm font-medium tracking-wide transition ${
                active === l.href.slice(1) ? "text-gold" : "text-cream/80 hover:text-gold"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={`https://wa.me/${business.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="btn-magnetic rounded-full bg-gold px-5 py-2 text-sm font-semibold text-ink hover:bg-gold-light"
          >
            Encomendar
          </a>
        </nav>

        <button
          type="button"
          aria-label="Abrir menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-cream md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            {open ? (
              <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <>
                <path d="M2 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M2 11h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M2 16h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      <div
        className={`grid bg-ink transition-all duration-400 ease-out md:hidden ${
          open ? "grid-rows-[1fr] border-t border-cream/10 opacity-100" : "grid-rows-[0fr] border-t border-transparent opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 overflow-hidden px-5 pb-6 pt-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-2 py-3 text-base ${active === l.href.slice(1) ? "text-gold" : "text-cream/85"}`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={`https://wa.me/${business.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="btn-magnetic mt-3 rounded-full bg-gold px-5 py-3 text-center text-sm font-semibold text-ink"
          >
            Encomendar
          </a>
        </nav>
      </div>
    </header>
  );
}
