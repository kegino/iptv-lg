import { Star, Tv, Radio, Cpu, Clock, CheckCircle2, Layers } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const WEBOS_CHIPS = [
  "webOS 4.0 a 25",
  "OLED evo",
  "QNED",
  "NanoCell",
  "UHD 4K",
];

const PANEL_METRICS = [
  {
    icon: Tv,
    value: "Sem TV Box",
    label: "Player nativo na LG Content Store",
  },
  {
    icon: Radio,
    value: "35.000+ Canais 4K",
    label: "Ao vivo, filmes, séries e PPV",
  },
  {
    icon: Cpu,
    value: "EPG + Magic Remote",
    label: "Navegação fluida pelo ponteiro",
  },
  {
    icon: Clock,
    value: "Ativação 5 min",
    label: "Suporte humano no WhatsApp",
  },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24 border-b border-rose-500/20">
      <img
        src={heroBg}
        alt="Smart TV LG exibindo canais 4K HDR e catálogo IPTV LG em ambiente moderno"
        title="IPTV LG — Streaming 4K nativo para Smart TV LG webOS"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-45"
      />
      {/* Deep burgundy-obsidian editorial vignette */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0F090C] via-[#0F090C]/88 to-[#1A0A12]/70"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0F090C] via-transparent to-[#0F090C]/80"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left 6 cols: Editorial copy + AIDA + webOS chips */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              {WEBOS_CHIPS.map((chip, idx) => (
                <span
                  key={chip}
                  className={
                    idx === 0
                      ? "inline-flex items-center gap-1.5 rounded-sm bg-primary/20 border border-primary/50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-200"
                      : "inline-flex items-center rounded-sm bg-[#1A1015]/90 border border-rose-500/20 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                  }
                >
                  {idx === 0 && (
                    <span className="size-1.5 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                  )}
                  {chip}
                </span>
              ))}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl xl:text-6xl">
              IPTV LG em <span className="gradient-text">4K nativo</span> direto no webOS da sua TV
            </h1>

            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg leading-relaxed">
              Transforme sua Smart TV LG em uma central completa de entretenimento sem comprar TV Box. Mais de{" "}
              <strong className="text-foreground">35.000 canais ao vivo</strong>, filmes, séries e futebol sem travamentos com servidores H.265 a partir de{" "}
              <strong className="text-foreground">R$35</strong>.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                keyword="Teste Grátis IPTV LG"
                label="Fazer Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinar IPTV LG"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-rose-500/20 pt-5">
              <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold" aria-hidden="true" />
                ))}
                <span className="ml-1.5 text-sm font-bold text-foreground">4,9/5</span>
              </div>
              <span className="text-xs sm:text-sm text-muted-foreground">
                Mais de <strong className="text-foreground">9.800 Smart TVs LG ativadas</strong> em todo o Brasil
              </span>
            </div>
          </div>

          {/* Right 6 cols: Translucent dark-crimson "Painel LG Content Store" */}
          <div className="lg:col-span-6">
            <aside className="crimson-panel rounded-lg p-6 sm:p-8 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-primary/20 blur-3xl"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-rose-500/25 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center rounded-md bg-primary/20 border border-primary/40 text-accent">
                    <Layers className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold tracking-tight text-foreground">
                      Painel LG Content Store
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Configuração direta via webOS
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-whatsapp/15 border border-whatsapp/35 px-2.5 py-1 text-[11px] font-semibold text-whatsapp">
                  <span className="size-1.5 rounded-full bg-whatsapp animate-pulse" aria-hidden="true" />
                  CDN H.265 Online
                </span>
              </div>

              <div className="relative mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {PANEL_METRICS.map(({ icon: Icon, value, label }) => (
                  <div
                    key={value}
                    className="rounded-md bg-[#12090D]/85 border border-rose-500/20 p-4 transition-colors hover:border-rose-400/45"
                  >
                    <div className="flex items-center gap-2 text-accent">
                      <Icon className="size-4 shrink-0" aria-hidden="true" />
                      <span className="font-display text-base font-bold text-foreground">
                        {value}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md bg-primary/10 border border-primary/25 px-4 py-3 text-xs">
                <span className="flex items-center gap-1.5 font-medium text-foreground">
                  <CheckCircle2 className="size-4 text-primary shrink-0" aria-hidden="true" />
                  Protocolos inclusos:
                </span>
                <span className="font-mono text-[11px] text-rose-200 tracking-wide">
                  M3U • Xtream • HLS • MPEGTS • RTMP • MAG
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
