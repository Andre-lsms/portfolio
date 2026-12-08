"use client";

import type { Label, ProductSummary } from "@andre-lsms/projecta-site";
import { useCatalog } from "@andre-lsms/projecta-site/client";
import { CatalogControls, EmptyState } from "@andre-lsms/projecta-site/ui";
import ProjectCard from "@/app/components/ProjectCard";

/**
 * Layout em colunas (masonry) com filtro pelas etiquetas em uso. Regras do
 * núcleo: destaques primeiro, só etiquetas usadas, filtro sem diferenciar
 * maiúsculas/acentos e link compartilhável (?etiqueta=).
 */
export default function ProjectsGallery({
  projects,
  labels,
}: {
  projects: ProductSummary[];
  labels: Label[];
}) {
  const c = useCatalog(projects, labels, { defaultSort: "featured", pageSize: 200, syncUrl: false });

  return (
    <>
      {c.labels.length > 0 && (
        <CatalogControls
          catalog={c}
          search={false}
          sort={false}
          summary={false}
          chipVariant="outline"
          allLabel="Todos"
          className="mb-16"
        />
      )}

      {c.visible.length > 0 ? (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 lg:gap-12">
          {c.visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Nenhum projeto encontrado"
          action={c.label ? { label: "Ver todos", onClick: c.clear } : undefined}
        />
      )}
    </>
  );
}
