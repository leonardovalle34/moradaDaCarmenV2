import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/blog-posts";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Baleias, kitesurf, surf, piscinas naturais e o verão na Praia do Rosa — histórias e guias práticos da Morada Carmem sobre a região de Imbituba, SC.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog | ${siteConfig.name}`,
    description:
      "Baleias, kitesurf, surf, piscinas naturais e o verão na Praia do Rosa.",
    url: `${siteConfig.url}/blog`,
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function BlogIndex() {
  return (
    <>
      <section className="blog-hero">
        <div className="wrap">
          <span className="eyebrow">Blog</span>
          <h1>Histórias e guias da Praia do Rosa</h1>
          <p className="lede" style={{ margin: "18px 0 0" }}>
            Baleias, kitesurf, surf, piscinas naturais e os ritmos das
            estações no Rosa — escrito por quem vive aqui.
          </p>
        </div>
      </section>

      <section className="blog-list">
        <div className="wrap">
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <Link
                href={`/blog/${post.slug}`}
                key={post.slug}
                className="blog-card"
              >
                <div className="blog-card-media">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 920px) 100vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                  <span>{post.tag}</span>
                </div>
                <div className="blog-card-body">
                  <span className="blog-card-meta">
                    {formatDate(post.date)} · {post.readTime} de leitura
                  </span>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <span className="blog-card-link">
                    Ler mais{" "}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
