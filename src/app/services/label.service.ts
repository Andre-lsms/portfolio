import { createClient, getEnterpriseId } from "@/app/lib/supabase";

export async function getLabels() {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("labels")
    .select("id, name, color")
    .eq("id_enterprise", getEnterpriseId())
    .order("name", { ascending: true });

  if (error) {
    console.error("Erro ao buscar etiquetas:", error);
    return []; // Sem etiquetas a vitrine continua funcionando
  }

  return data;
}
