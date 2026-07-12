import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <span className="logo-mark">
                <Image src="/images/logo.png" alt="" width={36} height={36} />
              </span>
              <span>
                Morada Carmem
                <span className="script" style={{ display: "block" }}>
                  a sua casa no Rosa
                </span>
              </span>
            </div>
          </div>
          <div className="footer-cols">
            <div className="footer-col">
              <h4>Navegação</h4>
              <a href="/#praia">A Praia do Rosa</a>
              <a href="/#diferenciais">Diferenciais</a>
              <a href="/#acomodacoes">Acomodações</a>
              <a href="/#localizacao">Localização</a>
              <a href="/blog">Blog</a>
            </div>
            <div className="footer-col">
              <h4>Contato</h4>
              <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer">
                {siteConfig.phoneDisplay}
              </a>
              <a href={siteConfig.instagramLink} target="_blank" rel="noopener noreferrer">
                {siteConfig.instagramHandle}
              </a>
              {/* <address> is semantic HTML that search engines associate with the business location */}
              <address style={{ fontStyle: "normal", marginTop: 6 }}>
                {siteConfig.address.streetAddress}
                <br />
                {siteConfig.address.addressLocality} — {siteConfig.address.addressRegion}
              </address>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {year} {siteConfig.name} — {siteConfig.address.addressLocality},{" "}
            {siteConfig.address.addressRegion}
          </span>
          <span>Site desenvolvido por Nexus Tecnologia</span>
        </div>
      </div>
    </footer>
  );
}
