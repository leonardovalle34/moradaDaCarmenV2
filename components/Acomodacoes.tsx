import Image from "next/image";

const stays = [
  {
    title: "Casas privativas",
    capacity: "Até 6 pessoas",
    text: "Casa completa com cozinha própria, área externa e rede — ideal para famílias e grupos que querem espaço de sobra.",
    image: "/images/chales.png",
    alt: "Casa privativa com varanda e rede na Morada Carmem, Praia do Rosa",
  },
  {
    title: "Studios",
    capacity: "Até 3 pessoas",
    text: "Compactos e funcionais, com tudo à mão — perfeitos para casais ou quem viaja mais leve.",
    image: "/images/quarto.png",
    alt: "Quarto de studio na Morada Carmem, Praia do Rosa",
  },
  {
    title: "Suítes",
    capacity: "Até 2 pessoas",
    text: "Aconchegantes, com acesso direto ao pátio compartilhado — o jeito mais simples de estar no Rosa.",
    image: "/images/chale.png",
    alt: "Chalé com acesso ao pátio compartilhado na Morada Carmem, Praia do Rosa",
  },
];

export default function Acomodacoes() {
  return (
    <section className="stays" id="acomodacoes">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Acomodações</span>
          <h2>Três formas de ficar no Rosa</h2>
          <p>
            Cada acomodação tem sua própria privacidade — e todas
            compartilham o pátio, a piscina e o clima de casa.
          </p>
        </div>
        <div className="stays-grid">
          {stays.map((stay) => (
            <article className="stay-card" key={stay.title}>
              <div className="stay-media">
                <Image
                  src={stay.image}
                  alt={stay.alt}
                  fill
                  sizes="(max-width: 920px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
                <span>{stay.capacity}</span>
              </div>
              <div className="stay-body">
                <h3>{stay.title}</h3>
                <p>{stay.text}</p>
                <a href="#reservas">
                  Consultar disponibilidade{" "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
