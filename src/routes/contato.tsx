import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato IPTV LG — Suporte humano para Smart TV LG no WhatsApp";
const DESCRIPTION =
  "Fale com o atendimento oficial do IPTV LG pelo WhatsApp. Suporte técnico para webOS, solicitação de teste grátis, assinatura e renovação todos os dias.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "IPTV LG",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Oficial"
          title={
            <>
              Fale com a equipe{" "}
              <span className="gradient-text">IPTV LG</span>
            </>
          }
          description="Atendimento humano especializado em Smart TVs LG webOS todos os dias pelo WhatsApp. Selecione o motivo do contato abaixo."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Assinatura e Teste Grátis",
              d: "Quer experimentar 35.000+ canais na sua TV LG ou assinar seu plano agora mesmo? Receba acesso em poucos minutos.",
              k: "Assinatura e Teste IPTV LG",
            },
            {
              icon: Clock,
              t: "Renovação de Plano",
              d: "Seu período está vencendo? Renove sem interromper a programação e mantenha sua lista e favoritos preservados.",
              k: "Renovação IPTV LG",
            },
            {
              icon: Shield,
              t: "Suporte Técnico webOS",
              d: "Precisa escolher o melhor app da LG Content Store, ajustar DNS ou migrar para outra TV LG? Nosso time orienta passo a passo.",
              k: "Suporte Técnico IPTV LG",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="velvet-card rounded-md p-7 flex flex-col">
              <div className="grid size-11 place-items-center rounded-sm bg-primary/15 border border-primary/35 text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-foreground">{t}</h2>
              <p className="mt-2 text-sm text-muted-foreground flex-1 leading-relaxed">{d}</p>
              <div className="mt-5">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 crimson-panel rounded-lg p-8 sm:p-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Atendimento humano • Todos os dias
          </p>
          <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-foreground">
            WhatsApp Oficial: {WHATSAPP_DISPLAY}
          </p>
        </div>
      </section>
    </div>
  );
}
