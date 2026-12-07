"use client";

import type { Label, ProductSummary } from "@andre-lsms/projecta-site";
import { useCatalog } from "@andre-lsms/projecta-site/client";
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

  const options = [{ key: "", label: "Todos" }].concat(
    c.labels.map((l) => ({ key: l.name, label: l.name })),
  );

  return (
    <>
      {c.labels.length > 0 && (
        <div className="no-scrollbar mb-16 flex snap-x gap-3 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-visible">
          {options.map((option) => {
            const isActive = c.label === option.key;
            return (
              <button
                key={option.key || "todos"}
                type="button"
                onClick={() => c.setLabel(option.key)}
                aria-pressed={isActive}
                className={`shrink-0 snap-start cursor-pointer rounded-full border px-6 py-3 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  isActive
                    ? "border-primary bg-primary text-white shadow-lg"
                    : "border-primary/15 bg-white text-primary/60 hover:border-secondary hover:text-primary"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}

      {c.visible.length > 0 ? (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 lg:gap-12">
          {c.visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <p className="text-center py-20 font-bold uppercase tracking-widest text-[10px] text-primary/40">
          Nenhum projeto encontrado.
        </p>
      )}
    </>
  );
}
