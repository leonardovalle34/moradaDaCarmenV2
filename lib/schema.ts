import { siteConfig } from "./site-config";

// LodgingBusiness is the Schema.org type Google recommends for pousadas/inns.
// This powers rich results (map pack, knowledge panel eligibility, star display).
export function getLodgingBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${siteConfig.url}/#pousada`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phoneE164,
    priceRange: "$$",
    image: [`${siteConfig.url}/og-image.jpg`],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    sameAs: [siteConfig.instagramLink],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Piscina compartilhada", value: true },
      { "@type": "LocationFeatureSpecification", name: "Petfriendly", value: true },
      { "@type": "LocationFeatureSpecification", name: "Espaço para churrasqueira", value: true },
      { "@type": "LocationFeatureSpecification", name: "Ar-condicionado", value: true },
      { "@type": "LocationFeatureSpecification", name: "Estacionamento", value: true },
    ],
    petsAllowed: true,
    hasMap: `https://www.google.com/maps?q=Praia+do+Rosa,+Imbituba,+SC`,
  };
}

// BreadcrumbList helps Google understand this is the homepage of a single-location business.
export function getBreadcrumbSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: siteConfig.url,
      },
    ],
  };
}
