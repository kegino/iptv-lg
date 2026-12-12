import { Check, Star } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  perMonth: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo em 4K, Full HD, HD e SD",
  "Filmes e Séries VOD atualizados semanalmente",
  "Futebol, Esportes e Pay-Per-View ao vivo",
  "Desenhos, Kids e canais educativos",
  "Conteúdos Dublados e Legendados",
  "Categoria Adulto (+18) opcional com senha",
  "Servidores H.265 sem travamentos no webOS",
  "Guia EPG + suporte ao LG Magic Remote",
  "Protocolos M3U, MAG, HLS, MPEGTS e RTMP",
  "Suporte humano diário pelo WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 mês de acesso total",
    perMonth: "R$35/mês",
    keyword: "Plano Mensal IPTV LG",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$90",
    period: "3 meses de acesso total",
    perMonth: "R$30/mês",
    keyword: "Plano Trimestral IPTV LG",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 meses de acesso total",
    perMonth: "R$28,33/mês",
    keyword: "Plano Semestral IPTV LG",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$280",
    period: "12 meses de acesso total",
    perMonth: "R$23,33/mês",
    keyword: "Plano Anual IPTV LG",
    featured: true,
    badge: "Mais escolhido • -33%",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-lg p-6 transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "bg-gradient-to-b from-[#2E101D] via-[#1A1015] to-[#140B10] border-2 border-primary shadow-glow"
          : "velvet-card hover:border-rose-400/45",
      )}
    >
      {plan.featured && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-primary"
        />
      )}

      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 whitespace-nowrap rounded-sm bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-glow">
          <Star className="size-3 fill-current" aria-hidden="true" /> {plan.badge}
        </span>
      )}

      <header className="border-b border-rose-500/20 pb-5 pt-1 text-left">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-foreground">{plan.name}</h3>
          <span className="rounded-sm bg-rose-500/15 px-2 py-0.5 text-[11px] font-semibold text-accent">
            {plan.perMonth}
          </span>
        </div>
        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">{plan.period}</p>
      </header>

      <ul className="mt-5 flex-1 space-y-2.5 text-xs sm:text-sm">
        {PLAN_FEATURES.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="text-muted-foreground leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-2 pt-4 border-t border-rose-500/15">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "whatsapp"}
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} IPTV LG`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
