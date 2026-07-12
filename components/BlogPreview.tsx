import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/blog-posts";

export default function BlogPreview() {
  const latest = blogPosts.slice(0, 3);

  return (
    <section className="blog-list" id="blog">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Do blog</span>
          <h2>Baleias, ondas e vento — histórias do Rosa</h2>
          <p>
            Guias práticos sobre a região, escritos por quem vive aqui todo
            dia.
          </p>
        </div>
        <div className="blog-grid">
          {latest.map((post) => (
            <Link href={`/blog/${post.slug}`} key={post.slug} className="blog-card">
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
                <h2 style={{ fontSize: "1.15rem" }}>{post.title}</h2>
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
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <Link href="/blog" className="btn btn-ghost">
            Ver todos os posts
          </Link>
        </div>
      </div>
    </section>
  );
}
