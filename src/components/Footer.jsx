import { useState } from "react";
import { business } from "../data/content";
import PrivacyPolicyModal from "./PrivacyPolicyModal";

const year = new Date().getFullYear();

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="bg-ink-soft py-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="font-display text-lg text-cream">{business.name}</p>
            <p className="mt-1 text-xs text-cream/40">
              © {year} A Merenda — Padaria &amp; Pastelaria. Todos os direitos reservados.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={business.instagram.url}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-cream/60 hover:text-gold-light"
            >
              Instagram
            </a>
            <a
              href={business.facebook.url}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-cream/60 hover:text-gold-light"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-cream/10 pt-6 text-xs text-cream/35 md:flex-row md:justify-between md:text-left">
          <p className="text-center leading-relaxed md:text-left">
            Código Postal {business.postalCode} · {business.phoneDisplay} ·{" "}
            <a href={`mailto:${business.email}`} className="hover:text-cream/60">
              {business.email}
            </a>{" "}
            · NIF {business.nif}
          </p>

          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="link-underline text-cream/45 hover:text-cream/70"
          >
            Política de Privacidade
          </button>
        </div>
      </div>

      <PrivacyPolicyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </footer>
  );
}
