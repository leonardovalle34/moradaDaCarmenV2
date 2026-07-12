import Image from "next/image";

const distances = [
  { place: "Rosa Norte", value: "1,5 km" },
  { place: "Praia do Ouvidor", value: "1,5 km" },
  { place: "Centrinho do Rosa", value: "1,5 km" },
  { place: "Comércios básicos", value: "a pé" },
];

export default function About() {
  return (
    <section className="about" id="praia">
      <div className="wrap about-grid">
        <div>
          <div className="section-head" style={{ marginBottom: 28 }}>
            <span className="eyebrow">A Praia do Rosa</span>
            <h2>
              Eleita uma das mais bonitas do mundo — e a poucos passos da
              porta de casa
            </h2>
          </div>
          <div className="about-copy">
            <p>
              A Praia do Rosa é conhecida pelas dunas douradas, pela Mata
              Atlântica que desce até a areia e pelo mar aberto onde as
              baleias francas se aproximam da costa todos os invernos. É um
              lugar que ainda respira devagar.
            </p>
            <p>
              A Morada Carmem fica na Estrada Geral de acesso à praia — bem
              localizada para ir a pé, de bike ou de carro até qualquer
              canto do Rosa, sem abrir mão da tranquilidade de um pátio
              privativo, verde e cercado.
            </p>
          </div>
        </div>
        <div>
          <div className="about-photo">
            <Image
              src="/images/varanda.png"
              alt="Varanda de uma das acomodações da Morada Carmem, com vista para o pátio verde"
              fill
              sizes="(max-width: 920px) 100vw, 40vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <ul className="distance-list">
            {distances.map((d) => (
              <li key={d.place}>
                <span>{d.place}</span>
                <span>{d.value}</span>
              </li>
            ))}
          </ul>
          <p className="distance-note">
            Distâncias aproximadas a partir da pousada.
          </p>
        </div>
      </div>
    </section>
  );
}
