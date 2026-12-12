import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Tv } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis IPTV LG — Avalie na sua Smart TV LG pelo WhatsApp";
const DESCRIPTION =
  "Solicite seu teste grátis de IPTV LG agora mesmo pelo WhatsApp. Experimente 35.000+ canais 4K, filmes, séries e futebol na sua Smart TV LG webOS sem cartão.";

const INCLUDES = [
  "Liberação rápida em menos de 5 minutos pelo WhatsApp",
  "Acesso aos 35.000+ canais ao vivo em 4K, Full HD, HD e SD",
  "Filmes e séries atualizados com áudio dublado e legendado",
  "Futebol, UFC, F1 e pay-per-view sem travamentos",
  "Compatível direto na LG Content Store (webOS 4.0 a 25)",
  "Auxílio humano na instalação sem pedir cartão de crédito",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Avaliação Sem Compromisso"
              title={
                <>
                  Teste o IPTV LG grátis{" "}
                  <span className="gradient-text">na sua Smart TV LG</span>
                </>
              }
              description="Antes de escolher seu plano, confira na prática a nitidez em 4K, o tempo de troca de canais e o funcionamento com o seu controle Magic Remote."
              center={false}
            />

            <ul className="mt-8 space-y-3">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis IPTV LG Smart TV"
                label="Solicitar Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinar IPTV LG Teste"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>
          </div>

          <aside className="lg:col-span-5 crimson-panel rounded-lg p-7 sm:p-9">
            <div className="flex items-center gap-2.5 text-accent">
              <Tv className="size-5" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.2em]">
                Como receber seu teste
              </p>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-foreground">
              3 passos rápidos pelo WhatsApp
            </h2>
            <ol className="mt-6 space-y-4 text-sm text-muted-foreground">
              <li className="rounded-md bg-[#12090D]/80 border border-rose-500/20 p-4">
                <strong className="text-foreground">1. Toque em "Solicitar Teste Grátis"</strong>
                <p className="mt-1">
                  O WhatsApp abre com a mensagem pronta para o atendimento especializado em TVs LG.
                </p>
              </li>
              <li className="rounded-md bg-[#12090D]/80 border border-rose-500/20 p-4">
                <strong className="text-foreground">2. Informe seu player ou versão do webOS</strong>
                <p className="mt-1">
                  Indicamos o melhor app da LG Content Store e enviamos sua lista M3U/Xtream configurada.
                </p>
              </li>
              <li className="rounded-md bg-[#12090D]/80 border border-rose-500/20 p-4">
                <strong className="text-foreground">3. Aproveite e teste os canais em 4K</strong>
                <p className="mt-1">
                  Confira esportes ao vivo, filmes e séries sem travamentos antes de decidir pelo seu plano.
                </p>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
