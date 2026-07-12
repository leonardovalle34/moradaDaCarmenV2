import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <Image
          src="/images/vistaAerea.png"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="season-tag">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M2 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
          <path d="M2 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
          <path d="M14 8c3 0 5-2 5-5-3 0-5 2-5 5Z" />
          <path d="M14 8c-1 3 0 6 3 8" />
        </svg>
        Temporada de baleias: junho a novembro
      </div>

      <div className="hero-inner">
        <span className="eyebrow">Imbituba · Santa Catarina</span>
        {/* Single H1 on the page — front-loads the target keyword "Praia do Rosa" */}
        <h1>
          Pousada na Praia do Rosa
          <span className="script">dias de paz e noites de aconchego</span>
        </h1>
        <p className="lede">
          Casas privativas, studios e suítes em torno de um pátio só nosso —
          piscina compartilhada, churrasqueira e espaço para toda a família,
          incluindo os de quatro patas.
        </p>
        <div className="hero-ctas">
          <a href="#reservas" className="btn btn-primary">
            Consultar disponibilidade
          </a>
          <a href="#acomodacoes" className="btn btn-ghost">
            Ver acomodações
          </a>
        </div>
      </div>

      <div className="hero-scene" aria-hidden="true">
        <svg className="whale" style={{ left: "8%", top: 10, width: 70 }} viewBox="0 0 100 60" fill="none">
          <path
            d="M10 40 Q30 10 55 20 Q45 30 50 40 Q30 45 10 40Z"
            fill="#1E2A47"
            opacity="0.5"
          />
        </svg>
        <svg
          className="dune-row"
          viewBox="0 0 1400 180"
          preserveAspectRatio="none"
          style={{ width: "100%", height: 180 }}
        >
          <path
            d="M0,140 C150,90 300,150 480,110 C650,75 800,130 980,95 C1150,65 1300,120 1400,90 L1400,180 L0,180 Z"
            fill="#B5713F"
            opacity="0.55"
          />
          <path
            d="M0,160 C180,120 360,170 560,140 C750,115 900,165 1100,135 C1250,115 1350,150 1400,140 L1400,180 L0,180 Z"
            fill="#8F5335"
          />
        </svg>
      </div>
    </section>
  );
}
