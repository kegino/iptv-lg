import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos IPTV LG — Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280";
const DESCRIPTION =
  "Confira os planos IPTV LG para Smart TV LG webOS: Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280. 35.000+ canais 4K, filmes, séries e esportes sem travar.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos IPTV LG",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `IPTV LG Plano ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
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
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos IPTV LG"
          title={
            <>
              O mesmo catálogo 4K completo, <span className="gradient-text">escolha seu ciclo</span>
            </>
          }
          description="Sem fidelidade nem letras miúdas. Todos os planos liberam 35.000+ canais, filmes, séries, esportes e suporte dedicado para Smart TV LG webOS."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Ativação imediata",
              text: "Pagamentos via Pix, cartão ou boleto confirmados rapidamente com liberação da lista em minutos.",
            },
            {
              title: "Zero renovação surpresa",
              text: "Modelo pré-pago transparente: você só renova quando quiser, mantendo favoritos e histórico.",
            },
            {
              title: "Multiplataforma",
              text: "Otimizado para LG webOS (OLED, QNED, NanoCell, UHD) e compatível com Android, iOS, PC e TV Box.",
            },
          ].map((item) => (
            <div key={item.title} className="velvet-card rounded-md p-5 flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 className="font-display text-base font-bold text-foreground">{item.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 crimson-panel rounded-lg p-8 sm:p-10 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Quer validar na sua TV LG antes de contratar?
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-muted-foreground">
            Solicite um teste grátis no WhatsApp, avalie a qualidade em 4K direto na LG Content Store e escolha o plano com melhor economia.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Planos IPTV LG"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar Plano IPTV LG"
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
