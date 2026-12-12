import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "FAQ IPTV LG — Perguntas frequentes sobre Smart TV LG e webOS";
const DESCRIPTION =
  "Tire todas as dúvidas sobre o IPTV LG: compatibilidade com OLED, QNED e NanoCell, aplicativos da LG Content Store, velocidade de internet, planos e suporte.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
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
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Central de Dúvidas"
          title={
            <>
              Perguntas frequentes sobre{" "}
              <span className="gradient-text">IPTV LG</span>
            </>
          }
          description="Tudo o que você precisa saber sobre instalação no webOS, modelos LG compatíveis, internet ideal e funcionamento dos planos."
        />

        <div className="mt-12">
          <FaqAccordion items={FULL_FAQ} />
        </div>

        <div className="mt-14 text-center">
          <WhatsAppButton
            keyword="Dúvidas Técnicas IPTV LG"
            label="Falar com Especialista LG no WhatsApp"
            variant="whatsapp"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
