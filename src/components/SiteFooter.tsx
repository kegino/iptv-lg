import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-rose-500/25 bg-[#0A0508]">
      <div className="container-page py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 font-display text-xl font-bold">
            <img
              src="/logo.webp"
              alt="Logo oficial IPTV LG"
              title="IPTV LG"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 ring-rose-500/45 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>IPTV LG</span>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
            Streaming 4K nativo para Smart TV LG com webOS (OLED evo, QNED, NanoCell e UHD). Mais de 35.000 canais ao vivo, filmes, séries e futebol sem travamentos — direto pela LG Content Store, sem TV Box.
          </p>
          <p className="mt-3 text-xs text-accent font-medium">
            Suporte humano no WhatsApp todos os dias: {WHATSAPP_DISPLAY}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <WhatsAppButton
              keyword="Atendimento IPTV LG"
              label="Falar no WhatsApp"
              variant="whatsapp"
              size="sm"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV LG Rodapé"
              label="Assinar Agora"
              variant="primary"
              size="sm"
            />
          </div>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold tracking-[0.2em] text-accent uppercase">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/planos" className="hover:text-foreground transition-colors">
                Planos IPTV LG
              </Link>
            </li>
            <li>
              <Link to="/beneficios" className="hover:text-foreground transition-colors">
                Benefícios webOS
              </Link>
            </li>
            <li>
              <Link to="/como-funciona" className="hover:text-foreground transition-colors">
                Como Instalar na TV LG
              </Link>
            </li>
            <li>
              <Link to="/teste" className="hover:text-foreground transition-colors">
                Teste Grátis 4K
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-foreground transition-colors">
                Blog & Tutoriais LG
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-foreground transition-colors">
                Perguntas Frequentes
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold tracking-[0.2em] text-accent uppercase">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/contato" className="hover:text-foreground transition-colors">
                Central de Contato
              </Link>
            </li>
            <li>
              <Link to="/politica-de-privacidade" className="hover:text-foreground transition-colors">
                Política de Privacidade
              </Link>
            </li>
            <li>
              <Link to="/termos-de-uso" className="hover:text-foreground transition-colors">
                Termos de Uso
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-rose-500/15">
        <div className="container-page py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {year} IPTV LG (iptvlg.site). Todos os direitos reservados.</span>
          <span>Compatível com webOS 4.0 a 25 • OLED evo • QNED • NanoCell • UHD 4K</span>
        </div>
      </div>
    </footer>
  );
}
