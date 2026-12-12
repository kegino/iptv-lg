import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — IPTV LG";
const DESCRIPTION =
  "Política de Privacidade do portal IPTV LG (iptvlg.site): transparência no tratamento de dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]}
        />
      </div>

      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Política de Privacidade</h1>
        <p className="mt-4 text-sm text-muted-foreground">Última atualização: 10 de maio de 2026</p>

        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <section className="velvet-card rounded-md p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              1. Dados coletados
            </h2>
            <p className="mt-2">
              Coletamos exclusivamente as informações mínimas necessárias para atender e ativar o serviço IPTV LG: nome, telefone de WhatsApp, modelo aproximado da Smart TV LG (quando informado para suporte) e o comprovante de pagamento processado pelo gateway externo. Não armazenamos dados bancários ou números de cartão de crédito.
            </p>
          </section>

          <section className="velvet-card rounded-md p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              2. Finalidade do uso
            </h2>
            <p className="mt-2">
              Os dados são empregados estritamente para envio das credenciais de acesso, liberação de testes gratuitos, suporte técnico de instalação no webOS e avisos sobre vencimento do plano contratado. Jamais vendemos ou compartilhamos informações pessoais com terceiros para fins publicitários.
            </p>
          </section>

          <section className="velvet-card rounded-md p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              3. Cookies e métricas
            </h2>
            <p className="mt-2">
              Utilizamos cookies essenciais para carregamento das páginas e métricas agregadas e anônimas de desempenho e audiência, visando aprimorar nossos tutoriais e velocidade de navegação.
            </p>
          </section>

          <section className="velvet-card rounded-md p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              4. Direitos do titular (LGPD)
            </h2>
            <p className="mt-2">
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar confirmação, correção, portabilidade ou eliminação dos seus dados cadastrais a qualquer momento pelo nosso canal oficial.
            </p>
          </section>

          <section className="velvet-card rounded-md p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              5. Canal de contato
            </h2>
            <p className="mt-2">
              Para qualquer dúvida sobre privacidade ou solicitações relacionadas à LGPD, entre em contato pelo WhatsApp oficial {WHATSAPP_DISPLAY}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
