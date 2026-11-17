"use client";

import { useMemo, useState } from "react";
import LabelFilter, { type LabelOption } from "@/app/components/labelFilter";
import ProjectCard from "@/app/components/ProjectCard";
import type { Project } from "@/app/services/product.service";
import { labelsOf } from "@/app/lib/media";

const norm = (value: string) => value.trim().toLowerCase();

/** Layout em colunas (masonry) com filtro pelas etiquetas em uso. */
export default function ProjectsGallery({
  projects,
  labels,
}: {
  projects: Project[];
  labels: LabelOption[];
}) {
  const [filtro, setFiltro] = useState("todos");

  const labelsInUse = useMemo(() => {
    const inUse = new Set(
      projects.flatMap((p) => labelsOf(p.labels).map((l) => norm(l.name))),
    );
    return labels.filter((l) => inUse.has(norm(l.name)));
  }, [projects, labels]);

  const visible =
    filtro === "todos"
      ? projects
      : projects.filter((p) =>
          labelsOf(p.labels).some((l) => norm(l.name) === norm(filtro)),
        );

  return (
    <>
      <LabelFilter
        etiquetas={labelsInUse}
        filtroAtivo={filtro}
        onMudarFiltro={setFiltro}
      />

      {visible.length > 0 ? (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 lg:gap-12">
          {visible.map((project) => (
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
