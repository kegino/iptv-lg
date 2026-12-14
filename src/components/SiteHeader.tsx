import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-rose-500/20 transition-all duration-300",
        scrolled
          ? "bg-[#0F090C]/95 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(225,29,72,0.32)]"
          : "bg-[#0F090C]/80 backdrop-blur-md",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight shrink-0"
          aria-label="IPTV LG — Página inicial"
        >
          <img
            src="/logo.webp"
            alt="Emblema circular IPTV LG"
            title="IPTV LG — Streaming webOS 4K"
            width={36}
            height={36}
            decoding="async"
            className="size-9 ring-rose-500/50 shadow-[0_0_18px_rgba(225,29,72,0.45)] transition-transform duration-200 hover:scale-105 drop-shadow-sm"
          />
          <span className="flex flex-col leading-none">
            <span className="text-foreground">IPTV LG</span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
              webOS 4K
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden xl:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-rose-500/10 hover:text-foreground"
              activeProps={{
                className: "text-foreground bg-rose-500/15 border border-rose-500/25",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-2 shrink-0">
          <WhatsAppButton
            keyword="Teste Grátis IPTV LG"
            label="Teste"
            variant="secondary"
            size="sm"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinar IPTV LG"
            label="Assinar"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          aria-expanded={open}
          className="xl:hidden inline-flex size-10 items-center justify-center rounded-md border border-rose-500/25 bg-[#1A1015] text-foreground hover:border-rose-400/50"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Subtle crimson bottom glow line */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />

      {open && (
        <div className="xl:hidden border-t border-rose-500/20 bg-[#0F090C]/98 backdrop-blur-xl">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-base font-medium text-muted-foreground hover:bg-rose-500/10 hover:text-foreground"
                activeProps={{ className: "text-foreground bg-rose-500/15" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <WhatsAppButton
                keyword="Teste Grátis IPTV LG"
                label="Teste Grátis"
                variant="secondary"
                size="sm"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinar IPTV LG"
                label="Assinar"
                variant="primary"
                size="sm"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
