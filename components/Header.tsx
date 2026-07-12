"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const links = [
  { href: "/#praia", label: "A Praia do Rosa" },
  { href: "/#diferenciais", label: "Diferenciais" },
  { href: "/#acomodacoes", label: "Acomodações" },
  { href: "/#localizacao", label: "Localização" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Lock body scroll while the full-screen menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape for keyboard users
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header>
        <div className="header-row">
          <a href="/#top" className="logo" onClick={() => setOpen(false)}>
            <span className="logo-mark">
              <Image src="/images/logo.png" alt="" width={36} height={36} />
            </span>
            Morada Carmem <small>Praia do Rosa</small>
          </a>

          <nav className="main-nav main-nav--desktop">
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href="/#reservas" className="btn btn-primary">
              Reservar
            </a>
          </nav>

          <button
            className={`burger ${open ? "burger--open" : ""}`}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Rendered as a sibling of <header>, not a child: <header> is
          position:sticky, which would otherwise become the containing
          block for this position:fixed panel and clip it to the
          header's own height instead of the full viewport. */}
      <div
        id="mobile-nav"
        className={`mobile-nav ${open ? "mobile-nav--open" : ""}`}
        role="dialog"
        aria-modal="true"
      >
        <nav>
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              style={{ transitionDelay: `${i * 40}ms` }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#reservas"
            className="btn btn-primary"
            style={{ transitionDelay: `${links.length * 40}ms` }}
            onClick={() => setOpen(false)}
          >
            Reservar
          </a>
        </nav>
        <div className="mobile-nav-footer">
          <a href="https://wa.me/554896323266" target="_blank" rel="noopener noreferrer">
            +55 48 99632-3266
          </a>
          <a href="https://instagram.com/moradacarmem" target="_blank" rel="noopener noreferrer">
            @moradacarmem
          </a>
        </div>
      </div>
    </>
  );
}
