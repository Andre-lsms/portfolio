import { createClient, getEnterpriseId } from "@/app/lib/supabase";

/**
 * Projetos (produtos no Projecta) da empresa. Com a chave publicável o banco
 * já devolve só os ativos; o filtro `active` fica explícito para valer
 * também com a chave de serviço.
 */

const PROJECT_COLUMNS = `
  id, title, description, slug, featured, create_date,
  cover:media!products_id_cover_fkey ( id, url, type ),
  labels:product_labels!product_labels_id_product_fkey (
    label:labels!product_labels_id_label_fkey ( id, name, color )
  )
`;

export async function getProjects(limit = 60) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("products")
    .select(PROJECT_COLUMNS)
    .eq("id_enterprise", getEnterpriseId())
    .eq("active", true)
    .order("create_date", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Erro ao buscar projetos:", error);
    throw new Error("Falha ao carregar os projetos.");
  }

  return data;
}

export type Project = NonNullable<Awaited<ReturnType<typeof getProjects>>>[number];

export async function getProjectBySlug(slug: string) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("products")
    .select(
      `
      id, title, description, slug, create_date,
      media:media!media_id_product_fkey ( id, url, type, number_sort, is_hidden ),
      labels:product_labels!product_labels_id_product_fkey (
        label:labels!product_labels_id_label_fkey ( id, name, color )
      )
    `,
    )
    .eq("id_enterprise", getEnterpriseId())
    .eq("active", true)
    .eq("slug", slug)
    .eq("media.is_hidden", false)
    .order("number_sort", { referencedTable: "media", ascending: true })
    .maybeSingle();

  if (error) {
    console.error("Erro ao buscar projeto por slug:", error);
    return null;
  }

  return data;
}

export type HomeProjectsSection = {
  /** "Destaques" quando há projetos marcados no Projecta; senão "Novidades". */
  title: "Destaques" | "Novidades";
  projects: Project[];
};

/**
 * Projetos da home, mesma regra do esqueleto: até `limit` marcados como
 * "Destaque na home do site" no Projecta, completando com os mais recentes.
 */
export async function getHomeProjects(limit = 6): Promise<HomeProjectsSection> {
  const supabase = createClient();
  const enterpriseId = getEnterpriseId();

  const featuredQuery = await supabase
    .from("products")
    .select(PROJECT_COLUMNS)
    .eq("id_enterprise", enterpriseId)
    .eq("active", true)
    .eq("featured", true)
    .order("create_date", { ascending: false })
    .limit(limit);

  if (featuredQuery.error) {
    console.error("Erro ao buscar destaques:", featuredQuery.error);
  }
  const featured = featuredQuery.data ?? [];

  let recent: typeof featured = [];
  if (featured.length < limit) {
    let query = supabase
      .from("products")
      .select(PROJECT_COLUMNS)
      .eq("id_enterprise", enterpriseId)
      .eq("active", true);

    if (featured.length > 0) {
      query = query.not("id", "in", `(${featured.map((p) => p.id).join(",")})`);
    }

    const recentQuery = await query
      .order("create_date", { ascending: false })
      .limit(limit - featured.length);
    if (recentQuery.error) {
      console.error("Erro ao buscar projetos recentes:", recentQuery.error);
    }
    recent = recentQuery.data ?? [];
  }

  return {
    title: featured.length > 0 ? "Destaques" : "Novidades",
    projects: [...featured, ...recent],
  };
}
