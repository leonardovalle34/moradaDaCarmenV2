export default function Localizacao() {
  return (
    <section className="locale" id="localizacao">
      <div className="wrap locale-grid">
        <div className="map-frame">
          <iframe
            src="https://www.google.com/maps?q=Praia+do+Rosa,+Imbituba,+SC&output=embed"
            loading="lazy"
            title="Mapa da Praia do Rosa, Imbituba, SC"
          />
        </div>
        <div className="locale-copy">
          <span className="eyebrow">Localização</span>
          <h2 style={{ marginTop: 14, fontSize: "1.6rem" }}>
            Estrada Geral de acesso à Praia do Rosa
          </h2>
          <p>
            Imbituba, Santa Catarina — a 1,5 km de Rosa Norte, Praia do
            Ouvidor e do Centrinho, e a poucos passos de mercados,
            restaurantes e passeios.
          </p>
          <div className="locale-tags">
            <span>Rosa Norte · 1,5 km</span>
            <span>Praia do Ouvidor · 1,5 km</span>
            <span>Centrinho · 1,5 km</span>
            <span>Comércio local · a pé</span>
          </div>
        </div>
      </div>
    </section>
  );
}
