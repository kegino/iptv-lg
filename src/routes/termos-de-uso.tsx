import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — IPTV LG";
const DESCRIPTION =
  "Termos de Uso do serviço IPTV LG (iptvlg.site): regras de contratação, vigência dos planos, suporte técnico e uso responsável das credenciais.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Termos de Uso", item: `${SITE_URL}/termos-de-uso` },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Termos de Uso</h1>
        <p className="mt-4 text-sm text-muted-foreground">Última atualização: 10 de maio de 2026</p>

        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <section className="velvet-card rounded-md p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              1. Concordância com os termos
            </h2>
            <p className="mt-2">
              Ao solicitar um teste gratuito ou contratar qualquer plano do IPTV LG (iptvlg.site), o usuário declara ter lido e aceito integralmente estes Termos de Uso e a nossa Política de Privacidade.
            </p>
          </section>

          <section className="velvet-card rounded-md p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              2. Escopo do serviço
            </h2>
            <p className="mt-2">
              O IPTV LG fornece acesso a listas de reprodução de streaming compatíveis com aplicativos da LG Content Store e players multiplataforma, pelo período contratado (mensal, trimestral, semestral ou anual). O IPTV LG é um serviço independente e não possui vínculo institucional com a fabricante LG Electronics.
            </p>
          </section>

          <section className="velvet-card rounded-md p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              3. Uso pessoal e intransferível
            </h2>
            <p className="mt-2">
              As credenciais geradas destinam-se ao uso individual do assinante conforme a quantidade de telas contratada. O compartilhamento simultâneo não autorizado pode gerar bloqueio temporário de segurança pelo servidor.
            </p>
          </section>

          <section className="velvet-card rounded-md p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              4. Pagamento, ativação e renovação
            </h2>
            <p className="mt-2">
              A ativação ocorre após a confirmação do pagamento no gateway. Não existe cobrança recorrente automática: ao encerrar o ciclo contratado, a renovação depende exclusivamente da manifestação do cliente.
            </p>
          </section>

          <section className="velvet-card rounded-md p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              5. Requisitos técnicos e suporte
            </h2>
            <p className="mt-2">
              O desempenho em 4K depende de conexão de internet estável e de um aplicativo compatível instalado no dispositivo. Nosso suporte técnico auxilia gratuitamente na configuração do player e otimização de rede via WhatsApp.
            </p>
          </section>

          <section className="velvet-card rounded-md p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              6. Atualizações deste documento
            </h2>
            <p className="mt-2">
              Estes termos podem ser atualizados para refletir melhorias operacionais ou exigências legais, passando a vigorar a partir de sua publicação nesta página.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
