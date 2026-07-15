import { useEffect, useRef } from "react";

const LAST_UPDATED = "julho de 2026";

export default function PrivacyPolicyModal({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Fechar política de privacidade"
        onClick={onClose}
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-title"
        tabIndex={-1}
        className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-paper shadow-2xl outline-none sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-ink/10 px-6 py-5 sm:px-8">
          <div>
            <h2 id="privacy-title" className="font-display text-2xl text-ink">
              Política de Privacidade
            </h2>
            <p className="mt-1 text-xs text-ink-soft/50">Última atualização: {LAST_UPDATED}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="btn-magnetic shrink-0 rounded-full border border-ink/15 p-2 text-ink-soft/60 hover:border-ink/30 hover:text-ink"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 text-sm leading-relaxed text-ink-soft/80 sm:px-8">
          <p>
            Esta política explica, de forma simples e direta, que dados o site d&apos;<strong>A Merenda</strong> lida
            e como pode contactar-nos sobre eles. Não copiámos um modelo genérico: o texto abaixo descreve apenas
            o que este site realmente faz.
          </p>

          <h3 className="mt-6 font-display text-lg text-ink">1. Quem trata os seus dados</h3>
          <p className="mt-2">
            A responsável pelo tratamento de dados é a A Merenda — Padaria &amp; Pastelaria, com morada na Rua
            Sampaio Bruno 127, lojas 10/11, 2775-279 Parede, Portugal, NIF 501965009. Para qualquer questão sobre
            esta política ou sobre os seus dados, pode escrever para{" "}
            <a href="mailto:amerendapt@gmail.com" className="link-underline text-terracotta">
              amerendapt@gmail.com
            </a>{" "}
            ou ligar para +351 21 457 3108.
          </p>

          <h3 className="mt-6 font-display text-lg text-ink">2. Este site não tem formulários</h3>
          <p className="mt-2">
            Não existe nenhum formulário de contacto neste site. Os botões de &ldquo;Encomendar&rdquo; e de
            contacto abrem diretamente o WhatsApp, o seu email ou o marcador de chamadas do seu telemóvel — nunca
            enviam dados para nós através deste site. Isto significa que só recebemos os dados que decide
            partilhar diretamente connosco nessas conversas (por exemplo, o seu nome e o que pretende encomendar),
            da mesma forma que aconteceria numa chamada ou numa mensagem enviada por sua iniciativa.
          </p>
          <p className="mt-2">
            Quando usa o WhatsApp para nos contactar, essa conversa é gerida pela própria aplicação, ao abrigo da
            política de privacidade da WhatsApp/Meta, e não deste site.
          </p>

          <h3 className="mt-6 font-display text-lg text-ink">3. Cookies e o mapa incorporado</h3>
          <p className="mt-2">
            Este site não usa cookies de publicidade nem ferramentas de analítica ou de rastreio. A única
            funcionalidade de terceiros incluída é o mapa da secção de Contactos, fornecido pelo OpenStreetMap, que
            pode definir os seus próprios cookies técnicos ao carregar — geridos pela OpenStreetMap Foundation, não
            por nós.
          </p>

          <h3 className="mt-6 font-display text-lg text-ink">4. Conservação dos dados</h3>
          <p className="mt-2">
            Como não recolhemos dados através do site, não mantemos nenhuma base de dados de visitantes. Os dados
            que nos enviar diretamente por WhatsApp, telefone ou email são conservados apenas pelo tempo necessário
            para responder ao seu pedido ou cumprir obrigações legais, nomeadamente fiscais e contabilísticas.
          </p>

          <h3 className="mt-6 font-display text-lg text-ink">5. Os seus direitos</h3>
          <p className="mt-2">
            Ao abrigo do Regulamento Geral sobre a Proteção de Dados (RGPD), tem direito a aceder, retificar,
            apagar ou limitar os dados que partilhou connosco, a opor-se ao seu tratamento e a solicitar a sua
            portabilidade. Pode exercer qualquer um destes direitos escrevendo para{" "}
            <a href="mailto:amerendapt@gmail.com" className="link-underline text-terracotta">
              amerendapt@gmail.com
            </a>
            . Tem também o direito de apresentar reclamação junto da Comissão Nacional de Proteção de Dados (CNPD).
          </p>

          <h3 className="mt-6 font-display text-lg text-ink">6. Alterações a esta política</h3>
          <p className="mt-2">
            Se este site vier a adicionar novas funcionalidades que envolvam dados pessoais — como um formulário
            de contacto ou uma ferramenta de analítica — esta página será atualizada antes disso acontecer, com a
            data de revisão indicada no topo.
          </p>
        </div>
      </div>
    </div>
  );
}
