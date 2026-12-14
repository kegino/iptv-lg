/**
 * Constrói o link oficial de atendimento via WhatsApp do IPTV LG,
 * terminando dinamicamente com o contexto/palavra-chave da página ou CTA.
 */
export const WHATSAPP_PHONE = "5562982658713";
export const WHATSAPP_DISPLAY = "+55 62 98265-8713";

export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=gabriel&site=iptvlg";

export function whatsappUrl(keyword: string = "IPTV LG"): string {
  const message = `Olá, gostaria de saber mais sobre ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
