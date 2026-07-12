import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Diferenciais from "@/components/Diferenciais";
import Acomodacoes from "@/components/Acomodacoes";
import Localizacao from "@/components/Localizacao";
import CtaReservas from "@/components/CtaReservas";
import Footer from "@/components/Footer";
import WhatsappFloat from "@/components/WhatsappFloat";
import Horizon from "@/components/Horizon";
import SceneBreak from "@/components/SceneBreak";
import BlogPreview from "@/components/BlogPreview";
import { getLodgingBusinessSchema, getBreadcrumbSchema } from "@/lib/schema";

export default function Home() {
  const lodgingSchema = getLodgingBusinessSchema();
  const breadcrumbSchema = getBreadcrumbSchema();

  return (
    <>
      {/* Structured data: tells Google this is a LodgingBusiness with amenities,
          address and coordinates, which is what unlocks map-pack / rich results. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Header />

      <main>
        <Hero />
        <Horizon background="var(--paper)" />
        <About />
        <Horizon background="var(--navy)" />
        <Diferenciais />
        <SceneBreak />
        <Acomodacoes />
        <Localizacao />
        <BlogPreview />
        <CtaReservas />
      </main>

      <Footer />
      <WhatsappFloat />
    </>
  );
}
