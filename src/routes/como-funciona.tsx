import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como instalar IPTV na Smart TV LG (webOS) — Passo a passo completo";
const DESCRIPTION =
  "Veja como funciona o IPTV LG e aprenda a instalar na sua Smart TV LG sem TV Box: download na LG Content Store, envio da lista no WhatsApp e uso com Magic Remote.";

const STEPS = [
  {
    n: "01",
    t: "Abra a LG Content Store no webOS",
    d: "Pressione o botão Home no seu controle Magic Remote e abra a loja oficial LG Content Store (ou menu Apps em TVs webOS 22 a 25).",
  },
  {
    n: "02",
    t: "Instale o player compatível",
    d: "Baixe o aplicativo recomendado para a geração do seu webOS — como IPTV Smarters Pro, IBO Player, SmartOne IPTV ou SS IPTV.",
  },
  {
    n: "03",
    t: "Solicite o teste ou escolha seu plano",
    d: "Chame nossa equipe pelo WhatsApp ou finalize a assinatura (Mensal R$35, Trimestral R$90, Semestral R$170 ou Anual R$280).",
  },
  {
    n: "04",
    t: "Receba os dados ou ativação remota",
    d: "Enviamos login Xtream, URL M3U ou fazemos o carregamento remoto via endereço MAC para você não precisar digitar links longos.",
  },
  {
    n: "05",
    t: "Sincronize a grade EPG e favoritos",
    d: "Em segundos o aplicativo carrega os 35.000+ canais, filmes, séries e a programação em tempo real pronta para 4K HDR.",
  },
  {
    n: "06",
    t: "Conte com suporte contínuo para LG",
    d: "Qualquer ajuste de DNS, troca de player ou renovação é acompanhado pelo nosso suporte humano no WhatsApp todos os dias.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como instalar e ativar o IPTV LG na Smart TV LG webOS",
          description: DESCRIPTION,
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFuncionaPage,
});

function ComoFuncionaPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Passo a Passo webOS"
          title={
            <>
              Instalação na Smart TV LG{" "}
              <span className="gradient-text">em menos de 5 minutos</span>
            </>
          }
          description="Sem precisar de técnico em casa nem comprar TV Box. Siga seis passos simples com o acompanhamento ao vivo da nossa equipe."
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="velvet-card rounded-md p-7">
              <div className="flex items-center justify-between border-b border-rose-500/20 pb-3">
                <span className="font-display text-3xl font-bold gradient-text">{s.n}</span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Etapa {Number(s.n)}
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-foreground">{s.t}</h2>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ajuda para Instalar IPTV LG"
            label="Ativar com Suporte no WhatsApp"
            variant="whatsapp"
            size="lg"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinar IPTV LG Como Funciona"
            label="Assinar Agora"
            variant="primary"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
