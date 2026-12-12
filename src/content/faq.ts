export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Preciso de TV Box para usar o IPTV LG na minha Smart TV LG?",
    a: "Não. Em Smart TVs LG com sistema webOS (versões 4.0 até webOS 25), você baixa o player diretamente na LG Content Store, insere as credenciais que enviamos pelo WhatsApp e assiste em 4K usando apenas o controle Magic Remote — zero cabos extras ou aparelhos pendurados na TV.",
  },
  {
    q: "Quais modelos de TV LG são compatíveis com o IPTV LG?",
    a: "Nosso servidor é compatível com toda a linha de Smart TVs LG com webOS, incluindo OLED evo, OLED C/G/B, QNED MiniLED, NanoCell, UHD 4K e modelos Full HD fabricados a partir de 2017. Caso você tenha uma TV LG ainda mais antiga (NetCast), nossa equipe também orienta a melhor alternativa para manter fluidez total.",
  },
  {
    q: "O IPTV LG trava em jogos de futebol ou transmissões em 4K?",
    a: "Não. Trabalhamos com rotas redundantes no Brasil e codificação H.265 (HEVC), que reduz o consumo de banda preservando nitidez de cinema em telas 4K HDR. Com uma conexão de internet estável a partir de 20 Mbps (idealmente no Wi-Fi 5 GHz ou cabo Ethernet), os canais ao vivo e o pay-per-view rodam sem congelamentos.",
  },
  {
    q: "Quanto tempo leva para receber o teste grátis e ativar na TV LG?",
    a: "Em média menos de 5 minutos. Você solicita o teste grátis pelo WhatsApp, informa qual aplicativo já baixou na LG Content Store (ou pede nossa recomendação gratuita) e recebe a lista configurada com suporte passo a passo em tempo real.",
  },
  {
    q: "Quais conteúdos estão incluídos nos planos do IPTV LG?",
    a: "Todos os planos — Mensal (R$35), Trimestral (R$90), Semestral (R$170) e Anual (R$280) — liberam o mesmo catálogo completo: mais de 35.000 canais ao vivo, filmes e séries atualizados semanalmente, futebol e esportes com pay-per-view, programação infantil, títulos dublados e legendados e categoria adulto (+18) opcional com senha.",
  },
  {
    q: "Quais protocolos e formatos de lista vocês oferecem?",
    a: "Entregamos acesso nos principais formatos usados pelos aplicativos da LG Content Store e players externos: Lista M3U, API Xtream Codes, HLS, MPEGTS, RTMP e suporte a dispositivos MAG — tudo pronto para carregar o guia EPG completo na tela da sua LG.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "O controle Magic Remote funciona bem para navegar pelos canais?",
    a: "Sim. Os players que recomendamos na LG Content Store reconhecem o ponteiro e a rodinha de rolagem (scroll) do Magic Remote, tornando a troca de canais, a busca por filmes no catálogo VOD e a leitura da grade EPG extremamente ágeis.",
  },
  {
    q: "Posso usar minha assinatura IPTV LG também no celular ou em outra tela?",
    a: "Sua credencial funciona na Smart TV LG e também pode ser configurada em celulares Android, iPhone (iOS), computadores, Fire TV Stick ou TV Box. O acesso padrão contempla 1 tela simultânea, mas você pode adicionar pontos extras quando precisar assistir em dois cômodos ao mesmo tempo.",
  },
  {
    q: "Qual a velocidade de internet recomendada para assistir 4K na TV LG?",
    a: "Para canais em HD e Full HD, 15 Mbps estáveis já são suficientes. Para transmissões em 4K Ultra HD e filmes com HDR em TVs LG OLED ou QNED, recomendamos a partir de 35 Mbps conectados na rede Wi-Fi 5 GHz ou via cabo de rede direto no roteador.",
  },
  {
    q: "Existe fidelidade, multa de cancelamento ou cobrança automática no cartão?",
    a: "Nenhuma. Os planos são pré-pagos e sem renovação automática indesejada. Ao final do ciclo escolhido (1, 3, 6 ou 12 meses), você decide livremente se deseja renovar pelo WhatsApp mantendo seus favoritos intactos.",
  },
  {
    q: "É possível bloquear a categoria Adulto (+18) na Smart TV da sala?",
    a: "Sim. Você pode solicitar a remoção completa da categoria adulto diretamente na sua lista antes mesmo da ativação, ou protegê-la com código PIN dentro do aplicativo instalado na TV LG.",
  },
  {
    q: "Como funciona o suporte técnico caso eu troque de TV ou precise reconfigurar?",
    a: "Nosso atendimento é 100% humano pelo WhatsApp todos os dias, inclusive fins de semana e dias de jogos importantes. Se trocar de aplicativo, resetar o webOS ou comprar uma nova TV LG, ajudamos a reconfigurar tudo sem custo adicional.",
  },
];
