import { cache } from "react";
import { createClient, getEnterpriseId } from "./supabase";
import type { PublicSite } from "./site-types";

export type * from "./site-types";

/**
 * Tudo o que o site precisa da empresa (identidade, tema, textos, destaque
 * da home, contatos e endereço), configurado no Projecta em "Site".
 *
 * Vem da função pública `get_public_site` do Supabase. O `cache` do React
 * evita chamadas repetidas na mesma renderização (layout + página).
 */
export const getSite = cache(async (): Promise<PublicSite | null> => {
  const supabase = createClient();

  const { data, error } = await supabase.rpc("get_public_site", {
    p_enterprise_id: getEnterpriseId(),
  });

  if (error) {
    console.error("Erro ao carregar as configurações do site:", error);
    return null;
  }

  return (data as PublicSite | null) ?? null;
});
