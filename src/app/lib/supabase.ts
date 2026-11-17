import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Cliente do Supabase para Server Components.
 *
 * O site é público e não tem login: basta a chave **publicável** (papel
 * `anon`). As regras do banco (RLS) já devolvem só produtos ativos, e a
 * função `get_public_site` entrega as configurações do site.
 *
 * As variáveis não começam com NEXT_PUBLIC_, então nunca vão para o
 * navegador. A chave de serviço (SUPABASE_SERVICE_ROLE_KEY) ainda é aceita
 * para não quebrar ambientes antigos, mas não é necessária e ignora as regras
 * do banco — prefira removê-la.
 */
export function createClient() {
  const url = process.env.SUPABASE_URL;
  const key =
    process.env.SUPABASE_PUBLISHABLE_KEY ??
    process.env.SUPABASE_ANON_KEY ??
    process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Defina SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY no .env.local (veja .env.exemple).",
    );
  }

  return createSupabaseClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Id da empresa (enterprise.id no Projecta) cujo site este projeto exibe. */
export function getEnterpriseId(): number {
  const id = Number(process.env.ENTERPRISE_ID);
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Defina ENTERPRISE_ID no .env.local (veja .env.exemple).");
  }
  return id;
}
