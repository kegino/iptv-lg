import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Tv,
  Sparkles,
  Pointer,
  Store,
  Trophy,
  Headphones,
  ArrowRight,
  CheckCircle2,
  Download,
  MessageSquareText,
  PlayCircle,
  Clock,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "IPTV LG — Streaming 4K nativo para Smart TV LG webOS sem TV Box";
const DESCRIPTION =
  "IPTV LG otimizado para Smart TV LG webOS (OLED evo, QNED, NanoCell e UHD 4K). 35.000+ canais, filmes, séries e esportes sem travar. Teste grátis pelo WhatsApp.";

const FEATURES = [
  {
    icon: Store,
    tag: "LG Content Store",
    title: "Apps direto na loja oficial",
    desc: "Instale IPTV Smarters, IBO Player ou SmartOne na LG Content Store sem TV Box, sem adaptadores e sem ocupar entradas HDMI.",
  },
  {
    icon: Tv,
    tag: "OLED • QNED • NanoCell",
    title: "Imagem 4K HDR e Dolby",
    desc: "Sinal limpo em H.265 (HEVC) preparado para extrair pretos infinitos nas TVs LG OLED evo e brilho máximo nos painéis QNED e UHD.",
  },
  {
    icon: Pointer,
    tag: "Controle nativo",
    title: "Navegação com Magic Remote",
    desc: "Troque de canal, role o guia EPG e pesquise filmes usando o ponteiro e a rodinha central do controle original da sua Smart TV LG.",
  },
  {
    icon: Sparkles,
    tag: "webOS 4.0 a 25",
    title: "Otimizado para o webOS",
    desc: "Listas organizadas em categorias enxutas para carregar rápido na memória da TV LG, evitando lentidão ao abrir o catálogo VOD.",
  },
  {
    icon: Trophy,
    tag: "CDN no Brasil",
    title: "Futebol e 35.000+ canais sem travar",
    desc: "Brasileirão, Libertadores, Champions, UFC, F1 e pay-per-view em servidores redundantes feitos para segurar picos de audiência.",
  },
  {
    icon: Headphones,
    tag: "Atendimento real",
    title: "Suporte humano especialista em LG",
    desc: "Equipe treinada nas particularidades do webOS, ajustes de DNS e players da LG — atendimento diário pelo WhatsApp em poucos minutos.",
  },
];

const SETUP_STEPS = [
  {
    step: "01",
    icon: Download,
    title: "Baixe o app na LG Content Store",
    desc: "Pressione Home no controle da sua TV LG, abra a LG Content Store (ou Apps) e instale gratuitamente o player indicado para seu webOS.",
  },
  {
    step: "02",
    icon: MessageSquareText,
    title: "Receba a lista no WhatsApp",
    desc: "Fale com nosso time, escolha seu teste grátis ou plano e receba sua lista M3U/Xtream configurada em menos de 5 minutos.",
  },
  {
    step: "03",
    icon: PlayCircle,
    title: "Assista em 4K com o Magic Remote",
    desc: "Abra o aplicativo com a grade EPG carregada e curta 35.000+ canais, filmes e esportes ao vivo direto na tela da sua LG.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "IPTV LG — Assinatura Streaming 4K para Smart TV LG webOS",
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: "IPTV LG" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "9830",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `IPTV LG Plano ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Guias e tutoriais oficiais IPTV LG",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* 3x2 Sharp-Cornered Crimson-Accented Feature Grid */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Engenharia para webOS"
            title={
              <>
                Feito sob medida para extrair o máximo da sua{" "}
                <span className="gradient-text">Smart TV LG</span>
              </>
            }
            description="Nada de adaptações improvisadas: lista otimizada para a loja oficial da LG, decodificação 4K HDR e controle fluido pelo Magic Remote."
          />

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, tag, title, desc }) => (
              <article
                key={title}
                className="group relative velvet-card rounded-sm p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-full w-0.5 bg-primary/40 transition-colors group-hover:bg-primary"
                />
                <div className="flex items-center justify-between gap-3">
                  <div className="grid size-10 place-items-center rounded-sm bg-primary/15 border border-primary/35 text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section with Crimson-Rimmed Cards + webOS Callout Bar */}
      <section id="planos" className="py-20 sm:py-24 border-t border-rose-500/20 bg-[#120A0E]/60">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos IPTV LG"
            title={
              <>
                Assinatura transparente, <span className="gradient-text">sem fidelidade</span>
              </>
            }
            description="Todos os planos incluem os mesmos 35.000+ canais, filmes, séries em 4K e suporte dedicado para webOS. Escolha o ciclo ideal para economizar."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          {/* Quick webOS Compatibility Callout Bar */}
          <div className="mt-10 rounded-md border border-primary/35 bg-gradient-to-r from-[#260D18] via-[#1A1015] to-[#260D18] p-5 sm:px-7 sm:py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-display font-bold text-foreground">
                  Compatibilidade validada em toda a linha LG Smart TV
                </p>
                <p className="mt-0.5 text-muted-foreground">
                  webOS 4.0, 4.5, 5.0, 6.0, 22, 23, 24 e 25 • Séries OLED evo (C/G/B), QNED MiniLED, NanoCell, UT/UR/UQ/UP UHD 4K e também celulares, PC e TV Box.
                </p>
              </div>
            </div>
            <Link
              to="/planos"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-rose-500/35 bg-primary/15 px-4 py-2 text-xs font-semibold text-rose-100 hover:bg-primary/25 transition-colors"
            >
              Comparar planos <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step LG Content Store Setup Row */}
      <section className="py-20 sm:py-24 border-t border-rose-500/20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Instalação sem TV Box"
            title="Pronto na sua TV LG em 3 passos"
            description="Em menos de cinco minutos você sai da tela inicial do webOS para a grade completa em 4K."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {SETUP_STEPS.map(({ step, icon: Icon, title, desc }) => (
              <div
                key={step}
                className="relative velvet-card rounded-md p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-rose-500/20 pb-4">
                    <span className="font-display text-3xl font-bold gradient-text">{step}</span>
                    <span className="grid size-10 place-items-center rounded-sm bg-primary/15 text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-foreground">{title}</h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-rose-300 transition-colors"
            >
              Ver guia detalhado de instalação na Smart TV LG{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Recent LG Guides Preview */}
      <section className="py-20 sm:py-24 border-t border-rose-500/20 bg-[#120A0E]/50">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Central Técnica webOS"
              title="Tutoriais exclusivos para Smart TV LG"
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              Ver todos os guias <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group velvet-card rounded-md overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:border-primary/55"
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
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-foreground group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground line-clamp-2 flex-1">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="size-3.5 text-primary" aria-hidden="true" />
                    <span>{post.readTime} de leitura</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Velvet Crimson CTA Card */}
      <section className="py-20 sm:py-24 border-t border-rose-500/20">
        <div className="container-page">
          <div className="crimson-panel rounded-lg relative overflow-hidden p-8 sm:p-14 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(225,29,72,0.28),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(251,113,133,0.16),transparent_50%)]"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                Teste grátis sem compromisso
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-5xl leading-tight">
                Valide a qualidade 4K na sua <span className="gradient-text">TV LG hoje</span>
              </h2>
              <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                Receba seu acesso de avaliação pelo WhatsApp, confira a estabilidade nos canais ao vivo e só assine depois de aprovar na própria tela da sua Smart TV LG.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton
                  keyword="Teste Grátis IPTV LG"
                  label="Quero Testar Grátis na TV LG"
                  variant="whatsapp"
                  size="lg"
                />
                <WhatsAppButton
                  href={CHECKOUT_URL}
                  keyword="Assinar IPTV LG Agora"
                  label="Assinar Agora"
                  variant="primary"
                  size="lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion with Rose-Crimson Active Styling */}
      <section className="py-20 sm:py-24 border-t border-rose-500/20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas sobre IPTV LG"
            title="Perguntas frequentes sobre webOS e assinatura"
            description="Respostas diretas sobre compatibilidade de modelos LG, aplicativos da loja oficial, internet recomendada e planos."
          />
          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Quer conferir todas as perguntas técnicas?{" "}
              <Link to="/faq" className="font-semibold text-accent hover:underline">
                Acesse o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-accent hover:underline">
                fale com nossa equipe
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
