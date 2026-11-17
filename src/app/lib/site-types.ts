/**
 * Formato devolvido pela função `get_public_site` do Supabase (Projecta).
 * Documentação completa: docs/banco-de-dados.md no repositório do Projecta.
 */

/** Destaque abaixo do título na home: nenhum, uma imagem larga ou carrossel. */
export type HeroMode = "none" | "banner" | "carousel";

export interface HeroItem {
  url: string;
  /** Legenda opcional; use também como texto alternativo da imagem. */
  title: string | null;
  /** Caminho do site ("/products/x") ou endereço completo. Opcional. */
  link_url: string | null;
}

export interface SiteAddress {
  /** CEP só com dígitos. */
  zip: string | null;
  street: string | null;
  number: string | null;
  complement: string | null;
  district: string | null;
  city: string | null;
  state: string | null;
  /** "Rua X, 123 - Bairro, Cidade - UF, 00000-000" */
  formatted: string;
}

export interface PublicSite {
  enterprise: {
    id: number;
    name: string;
    logo_url: string | null;
    web_link: string | null;
  };
  theme: {
    primary_color: string | null;
    /** inter | montserrat | playfair display | dm sans */
    font: string | null;
  };
  home: {
    title: string | null;
    subtitle: string | null;
    hero: { mode: HeroMode; items: HeroItem[] };
  };
  about: string | null;
  contacts: {
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    instagram: string | null;
  };
  /** Nulo quando a empresa não cadastrou endereço. */
  address: SiteAddress | null;
}
