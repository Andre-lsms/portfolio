import type { SiteAddress } from "./site-types";

/**
 * Links externos montados a partir dos contatos e do endereço da empresa.
 * Funções puras: podem ser usadas em componentes de servidor e de cliente.
 */

const onlyDigits = (value: string) => value.replace(/\D/g, "");

/** wa.me exige o código do país; números brasileiros vêm sem o 55. */
export function whatsappUrl(phone: string | null, message?: string) {
  if (!phone) return null;
  let digits = onlyDigits(phone);
  if (digits.length === 10 || digits.length === 11) digits = `55${digits}`;
  if (digits.length < 12) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export function phoneUrl(phone: string | null) {
  if (!phone) return null;
  const digits = onlyDigits(phone);
  return digits ? `tel:+55${digits.replace(/^55/, "")}` : null;
}

export function emailUrl(email: string | null) {
  return email ? `mailto:${email.trim()}` : null;
}

export function instagramUrl(handle: string | null) {
  if (!handle) return null;
  const user = handle
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//, "")
    .replace(/^@/, "")
    .replace(/\/$/, "");
  return user ? `https://www.instagram.com/${user}` : null;
}

/** Abre o endereço no Google Maps (app no celular, site no computador). */
export function mapsSearchUrl(address: SiteAddress) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.formatted)}`;
}

/** Mapa embutido do Google Maps. Não exige chave de API. */
export function mapsEmbedUrl(address: SiteAddress) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address.formatted)}&output=embed`;
}

/** Link do destaque: caminho interno ("/x") ou endereço externo. */
export function isExternalUrl(url: string) {
  return /^https?:\/\//i.test(url);
}
