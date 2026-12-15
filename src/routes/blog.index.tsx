import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog IPTV LG — Tutoriais webOS, aplicativos LG Content Store e ajustes 4K";
const DESCRIPTION =
  "Artigos técnicos e tutoriais completos para donos de Smart TV LG: como instalar IPTV no webOS, melhores apps da LG Content Store, ajustes OLED/QNED e DNS.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos do Blog IPTV LG",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Blog IPTV LG"
          title={
            <>
              Guias práticos para sua{" "}
              <span className="gradient-text">Smart TV LG</span>
            </>
          }
          description="Tutoriais de instalação sem TV Box, comparativos de aplicativos na LG Content Store, calibragem 4K HDR e soluções de rede no webOS."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group velvet-card rounded-md overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:border-primary/60"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#160B10]">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  title={post.title}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                  {post.category}
                </span>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-foreground group-hover:text-accent transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2.5 text-sm text-muted-foreground line-clamp-3 flex-1 leading-relaxed">
                  {post.description}
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-rose-500/15 pt-4 text-xs text-muted-foreground">
                  <span>{new Date(post.date + "T12:00:00").toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3.5 text-primary" aria-hidden="true" /> {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
