"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { PublicSite } from "@/app/lib/site-types";

/**
 * Disponibiliza as configurações do site (get_public_site) para componentes
 * de cliente. Em Server Components, prefira chamar `getSite()` direto.
 */
const SiteContext = createContext<PublicSite | null>(null);

export function SiteProvider({
  site,
  children,
}: {
  site: PublicSite;
  children: ReactNode;
}) {
  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}

export function useSite(): PublicSite {
  const site = useContext(SiteContext);
  if (!site) {
    throw new Error("useSite deve ser usado dentro de um SiteProvider");
  }
  return site;
}
