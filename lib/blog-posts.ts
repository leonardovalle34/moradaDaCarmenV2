export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readTime: string;
  tag: string;
  image: string;
  imageAlt: string;
  content: string[]; // paragraphs
};

export const blogPosts: BlogPost[] = [
  {
    slug: "baleias-na-praia-do-rosa",
    title: "Baleias na Praia do Rosa: quando e onde ver",
    excerpt:
      "De julho a novembro, baleias-francas se aproximam da costa para parir e amamentar os filhotes. Um guia prático de quando ir e onde ficar de olho no horizonte.",
    date: "2026-06-15",
    readTime: "5 min",
    tag: "Natureza",
    image: "/blog-img/baleia-no-rosa.jpg",
    imageAlt:
      "Baleia-franca e seu filhote vistos de cima na Praia do Rosa, Imbituba",
    content: [
      "Imbituba carrega, desde 2000, o título de Capital Nacional da Baleia Franca — e não é força de expressão. Entre julho e novembro, baleias-francas-austrais (Eubalaena australis) deixam as águas geladas da Antártida e se aproximam da costa catarinense para parir e amamentar seus filhotes, muitas vezes a poucas centenas de metros da areia.",
      "O pico da temporada costuma acontecer entre agosto e setembro, quando é comum avistar mães nadando devagar ao lado dos filhotes recém-nascidos. Diferente de outras espécies, a baleia-franca não tem nadadeira dorsal e passa longos períodos na superfície — o que torna o avistamento surpreendentemente fácil a olho nu, sem precisar de barco.",
      "Na Praia do Rosa, os melhores pontos de observação por terra são os mirantes acima da praia e os costões nas duas pontas — Rosa Norte e Rosa Sul. Dias de mar calmo e céu limpo aumentam bastante as chances: procure pelo borrifo característico em forma de V, que pode ser visto de longe antes mesmo da baleia aparecer.",
      "Hospedando-se na Morada Carmem durante a temporada, a dica é reservar pelo menos dois ou três dias na região — quanto mais tempo de frente para o mar, maior a chance de flagrar o espetáculo. E se não rolar de ver de perto, ainda sobra a piscina compartilhada e a rede na varanda para curtir o clima do inverno no Rosa.",
    ],
  },
  {
    slug: "kitesurf-lagoa-de-ibiraquera",
    title: "Kitesurf na Lagoa de Ibiraquera: guia para iniciantes e avançados",
    excerpt:
      "A poucos minutos da Praia do Rosa, a Lagoa de Ibiraquera é considerada um dos melhores spots de kitesurf do Brasil — água rasa, vento o ano inteiro e escolas para todos os níveis.",
    date: "2026-05-28",
    readTime: "6 min",
    tag: "Esportes",
    image: "/blog-img/kite-ibira.jpg",
    imageAlt:
      "Pipas de kitesurf no céu sobre a Lagoa de Ibiraquera, próxima à Praia do Rosa",
    content: [
      "A cerca de 15 minutos de carro da Morada Carmem, a Lagoa de Ibiraquera é um nome conhecido entre kitesurfistas de fora do Brasil — águas rasas (entre 0,5 e 1,7 metro), praticamente sem obstáculos e vento presente boa parte do ano, o que a tornou um dos points de kite mais respeitados do litoral sul.",
      "O vento sopra com mais consistência entre setembro e março, geralmente de nordeste, com rajadas que passam de 20 nós na primavera. No inverno, o vento sul é mais forte, porém mais irregular — por isso a alta temporada de kite na lagoa é justamente o verão, quando a maioria dos viajantes já está por aqui atrás de sol.",
      "Para quem está começando, a lagoa é ideal: fundo raso, água calma e escolas locais que alugam equipamento e dão aula particular. Quem já tem experiência costuma buscar a Barra de Ibiraquera, um point break de ondas que já revelou nomes do windsurf mundial — mas que exige leitura de mar e bagagem técnica.",
      "Depois de um dia de vento, a volta para a Morada Carmem é rápida — chega dar tempo de tirar a areia do kite antes do pôr do sol na piscina compartilhada.",
    ],
  },
  {
    slug: "surf-na-praia-do-rosa",
    title: "Surf na Praia do Rosa: onde pegar onda",
    excerpt:
      "Descoberta pelos surfistas nos anos 70, a Praia do Rosa segue sendo um dos picos mais procurados do litoral catarinense — com escolinhas para quem está começando e ondas de até 2 metros para quem já manja.",
    date: "2026-04-20",
    readTime: "4 min",
    tag: "Esportes",
    image: "/blog-img/surf-rosa.jpg",
    imageAlt:
      "Criança correndo na beira-mar ao entardecer na Praia do Rosa, Imbituba",
    content: [
      "Foi nos anos 70 que os primeiros surfistas descobriram a Praia do Rosa, e desde então o pico virou parada obrigatória de quem viaja o litoral sul atrás de onda. As ondas são constantes ao longo do ano, chegando a 2 metros nas ondulações maiores — o suficiente para atrair surfistas de vários lugares do Brasil e também gente que está pegando a primeira onda na vida.",
      "Rosa Sul concentra a maior parte da estrutura: escolinhas de surf, aluguel de prancha e mais movimento. É ali que a maioria dos iniciantes começa. Rosa Norte é mais tranquila, com menos gente na água e um clima mais contemplativo — boa opção pra quem já tem experiência e prefere sem fila de espera.",
      "Quem quiser variar o cenário sem sair da região tem opções a poucos minutos: a Praia do Silveira, em Garopaba, é conhecida pelas ondas fortes e pelo nascer do sol; a Barra de Ibiraquera funciona bem em swell de sul, com ondas de ponta que atraem surfistas mais experientes.",
      "Depois de um dia inteiro na água, nada como voltar pro pátio da Morada Carmem, tomar um banho quente e relaxar na rede — sem pressa nenhuma de ir embora do Rosa.",
    ],
  },
  {
    slug: "piscinas-naturais-do-rosa",
    title: "Piscinas naturais do Rosa: onde encontrar e quando ir",
    excerpt:
      "Entre as pedras do Rosa Norte, formações rochosas criam piscinas naturais de água cristalina — mas elas só aparecem na maré baixa. Veja como não perder a janela certa.",
    date: "2026-03-10",
    readTime: "4 min",
    tag: "Passeios",
    image: "/blog-img/piscinas-naturais.jpg",
    imageAlt: "Piscina natural formada entre as pedras do Rosa Norte, Imbituba",
    content: [
      "Um dos passeios mais procurados da região não aparece o tempo todo: as piscinas naturais do Rosa só se formam quando a maré está baixa e o mar está calmo. Nos costões de pedra do Rosa Norte, a água do mar fica presa entre as rochas e cria pequenos aquários naturais, com fundo visível e cardumes pequenos circulando entre os pés.",
      "O acesso mais fácil é pela trilha que sai do Rosa Norte em direção à Praia Vermelha — em poucos minutos de caminhada já é possível avistar a piscina principal, cercada de pedra. Quem seguir a trilha completa chega até a Praia do Ouvidor, com paisagens que valem a caminhada inteira.",
      "Antes de sair, vale a pena checar a tábua de marés: em dias de ondulação maior ou maré cheia, o mar invade a piscina e o passeio deixa de ser seguro. A época mais indicada costuma ser o verão, entre dezembro e março, quando o clima ajuda e as marés costumam favorecer passeios pela manhã.",
      "Leve calçado que não escorregue nas pedras, protetor solar e água — não há comércio no caminho. E se a maré não colaborar no dia, a piscina compartilhada da Morada Carmem resolve sem depender de tábua nenhuma.",
    ],
  },
  {
    slug: "verao-no-rosa",
    title: "O verão no Rosa: o que fazer",
    excerpt:
      "Mar mais quente, dias longos e a vila cheia de vida — um roteiro de verão pela Praia do Rosa, entre praia, trilha, lagoa e o pátio de casa.",
    date: "2026-01-08",
    readTime: "5 min",
    tag: "Roteiro",
    image: "/blog-img/verao-no-rosa.jpg",
    imageAlt:
      "Criança correndo na beira-mar ao entardecer na Praia do Rosa, Imbituba",
    content: [
      "Dezembro a março é quando a Praia do Rosa mostra sua cara mais movimentada: mar mais quente, dias longos, restaurantes e barzinhos cheios até tarde. É também a melhor época para as piscinas naturais do Rosa Norte e para o kitesurf na Lagoa de Ibiraquera, que ganha vento mais forte e consistente justamente nesses meses.",
      "Um roteiro de verão que funciona bem: manhã de praia em Rosa Sul (com aula de surf, se quiser aprender), tarde de trilha até a Praia Vermelha passando pelas piscinas naturais — sempre de olho na maré — e fim de tarde reservado pro pôr do sol, seja na areia ou na Lagoa de Ibiraquera, um dos mais bonitos do litoral catarinense.",
      "Quem prefere um verão mais devagar tem opção também: a Morada Carmem fica a 1,5 km dos principais pontos do Rosa, então dá pra alternar entre sair e ficar no pátio, sem depender de carro pra nada essencial. Piscina compartilhada, rede, churrasqueira e ar-condicionado seguram bem os dias mais quentes.",
      "Uma dica de quem já veio: reserve com antecedência. Dezembro e janeiro lotam rápido, e a vila — pequena e sem grandes avenidas — fica ainda mais gostosa quando não está lotada de carros.",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
