// Central place for every value that feeds SEO metadata and structured data.
// Update SITE_URL once the domain is live (currently pointing at the Netlify preview).
export const siteConfig = {
  name: "Morada Carmem",
  shortName: "Morada Carmem",
  tagline: "A sua casa na Praia do Rosa",
  description:
    "Pousada na Praia do Rosa, Imbituba (SC): casas privativas, studios e suítes com piscina compartilhada, espaço para churrasqueira e ambiente petfriendly. A 1,5 km de Rosa Norte, Praia do Ouvidor e do Centrinho.",
  url: "https://www.moradacarmem.com.br", // TODO: trocar pelo domínio definitivo
  locale: "pt_BR",
  phoneDisplay: "+55 48 99632-3266",
  phoneE164: "+5548996323266",
  whatsappLink: "https://wa.me/554896323266",
  instagramHandle: "@moradacarmem",
  instagramLink: "https://instagram.com/moradacarmem",
  address: {
    streetAddress: "Estrada Geral da Praia do Rosa",
    addressLocality: "Imbituba",
    addressRegion: "SC",
    postalCode: "88790-000",
    addressCountry: "BR",
  },
  geo: {
    latitude: -28.1503,
    longitude: -48.6314,
  },
  keywords: [
    "pousada Praia do Rosa",
    "pousada Imbituba SC",
    "hospedagem Praia do Rosa",
    "pousada petfriendly Praia do Rosa",
    "casas com piscina Praia do Rosa",
    "onde ficar na Praia do Rosa",
  ],
};

export type SiteConfig = typeof siteConfig;
