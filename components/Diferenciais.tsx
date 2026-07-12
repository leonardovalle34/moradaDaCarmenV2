const items = [
  {
    title: "Piscina compartilhada",
    text: "Um pátio comum cercado, só para os hóspedes das casas, studios e suítes.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
        <path d="M4 20V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12" />
        <path d="M4 12h16" />
      </svg>
    ),
  },
  {
    title: "Ambiente petfriendly",
    text: "Seus companheiros de quatro patas são bem-vindos em todo o espaço.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 4c-1.5 0-2.5 1.2-2.5 2.5S10.5 9 12 9s2.5-1.2 2.5-2.5S13.5 4 12 4Z" />
        <path d="M5 10c-1 0-2 1-2 2.2S4 14 5 14" />
        <path d="M19 10c1 0 2 1 2 2.2s-1 1.8-2 1.8" />
        <path d="M7.5 8.5C6.7 8.5 6 9.3 6 10.3s.7 1.8 1.5 1.8" />
        <path d="M16.5 8.5c.8 0 1.5.8 1.5 1.8s-.7 1.8-1.5 1.8" />
        <path d="M12 11c-3 0-5 2-5 5v3h10v-3c0-3-2-5-5-5Z" />
      </svg>
    ),
  },
  {
    title: "Espaço churrasqueira",
    text: "Rede de descanso, área coberta e churrasqueira para reunir todo mundo.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 20h16" />
        <path d="M6 20V10l6-6 6 6v10" />
        <path d="M10 20v-6h4v6" />
      </svg>
    ),
  },
  {
    title: "Ambiente familiar",
    text: "Casas privativas com toda a estrutura para ficar em família com conforto.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="8" r="3" />
        <path d="M6 21c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <circle cx="4" cy="10" r="2" />
        <circle cx="20" cy="10" r="2" />
        <path d="M2 21c0-2 1.2-3.6 3-4.2" />
        <path d="M22 21c0-2-1.2-3.6-3-4.2" />
      </svg>
    ),
  },
  {
    title: "Ar-condicionado",
    text: "Conforto térmico em todas as acomodações, o ano inteiro.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="6" width="18" height="12" rx="1.5" />
        <path d="M7 18v2M17 18v2" />
        <path d="M7 10h10" />
      </svg>
    ),
  },
  {
    title: "Localização privilegiada",
    text: "Acesso fácil pela Estrada Geral, a 1,5 km dos principais pontos do Rosa.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.3" />
      </svg>
    ),
  },
];

export default function Diferenciais() {
  return (
    <section className="diff" id="diferenciais">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Diferenciais</span>
          <h2>Tudo pensado para a família — de qualquer tamanho e espécie</h2>
        </div>
        <div className="diff-grid">
          {items.map((item) => (
            <div className="diff-card" key={item.title}>
              {item.icon}
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
