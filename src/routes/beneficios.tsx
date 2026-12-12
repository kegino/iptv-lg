import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Pointer,
  Store,
  Globe,
  Sparkles,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do IPTV LG — Streaming 4K HDR otimizado para webOS";
const DESCRIPTION =
  "Veja por que o IPTV LG é referência para Smart TV LG: instalação sem TV Box pela LG Content Store, 35.000+ canais em 4K H.265, Magic Remote e suporte humano.";

const BENEFITS = [
  {
    icon: Store,
    t: "Nativo na LG Content Store",
    d: "Baixe o aplicativo direto na loja oficial do webOS sem gastar com TV Box, cabos adicionais ou aparelhos externos.",
  },
  {
    icon: Tv,
    t: "Calibrado para OLED, QNED e NanoCell",
    d: "Streams em 4K, Full HD, HD e SD com alto contraste e compressão H.265 pensados para telas grandes da LG.",
  },
  {
    icon: Pointer,
    t: "Compatível com Magic Remote",
    d: "Navegue pelas categorias de canais, filmes e guia EPG usando o ponteiro e a rodinha de rolagem do controle original.",
  },
  {
    icon: Zap,
    t: "Servidores H.265 sem travamentos",
    d: "Infraestrutura com CDN otimizada no Brasil para manter estabilidade inclusive em finais de campeonato e horários de pico.",
  },
  {
    icon: Film,
    t: "Catálogo completo de Filmes e Séries",
    d: "Lançamentos recentes, clássicos e séries completas com opções dubladas e legendadas atualizadas toda semana.",
  },
  {
    icon: Trophy,
    t: "Futebol, Esportes e Pay-Per-View",
    d: "Cobertura completa de Brasileirão, Libertadores, Champions League, UFC, F1, NBA e canais esportivos dedicados.",
  },
  {
    icon: Globe,
    t: "M3U, Xtream, MAG, HLS, MPEGTS e RTMP",
    d: "Compatibilidade ampla com todos os protocolos usados pelos melhores reprodutores do mercado.",
  },
  {
    icon: ShieldCheck,
    t: "Privacidade e Controle Parental",
    d: "Categoria Adulto (+18) totalmente opcional com proteção por senha PIN ou remoção direta da grade.",
  },
  {
    icon: Headphones,
    t: "Suporte especialista em TV LG",
    d: "Atendimento humano todos os dias no WhatsApp para ajudar com DNS, cache do webOS e escolha do melhor player.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Vantagens IPTV LG"
          title={
            <>
              Projetado para a performance da sua{" "}
              <span className="gradient-text">Smart TV LG</span>
            </>
          }
          description="Mais do que uma lista de canais: entregamos estabilidade em 4K, integração limpa com o webOS e suporte humano que entende do seu aparelho."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="group relative velvet-card rounded-sm p-6 transition-all hover:-translate-y-1 hover:border-primary/60"
            >
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 h-full w-0.5 bg-primary/40 group-hover:bg-primary transition-colors"
              />
              <div className="grid size-10 place-items-center rounded-sm bg-primary/15 border border-primary/35 text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-foreground">{t}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 crimson-panel rounded-lg p-8 sm:p-12 text-center">
          <Sparkles className="mx-auto size-8 text-accent" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-bold">
            Comprove a diferença direto na sua TV LG
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-muted-foreground">
            Peça agora seu teste grátis sem cartão de crédito e valide a fluidez dos canais 4K no webOS em poucos minutos.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Benefícios IPTV LG"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar Benefícios IPTV LG"
              label="Assinar Agora"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
