import { siteConfig } from "@/lib/site-config";

export default function CtaReservas() {
  return (
    <section className="cta-band" id="reservas">
      <div className="cta-inner">
        <span className="eyebrow">Reservas</span>
        <h2>Vamos combinar sua estadia no Rosa</h2>
        <p>
          Fale direto com a gente pelo WhatsApp ou acompanhe o dia a dia da
          pousada no Instagram.
        </p>
        <div className="contact-row">
          <a
            className="contact-pill"
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-1.3-.6-2.1-1.1-3-2.5-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4-.1-.1-.5-1.3-.7-1.7-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 4 3.5 1.6.6 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.4-.3Z" />
            </svg>
            {siteConfig.phoneDisplay}
          </a>
          <a
            className="contact-pill"
            href={siteConfig.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
            </svg>
            {siteConfig.instagramHandle}
          </a>
        </div>
        <a
          href={siteConfig.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost-light"
        >
          Enviar mensagem no WhatsApp
        </a>
      </div>
    </section>
  );
}
