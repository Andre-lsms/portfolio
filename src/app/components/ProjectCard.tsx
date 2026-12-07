import Link from "next/link";
import type { ProductSummary } from "@andre-lsms/projecta-site";
import ProjectCover from "./ProjectCover";

/** Cartão de projeto usado na galeria e na home. */
export default function ProjectCard({ project }: { project: ProductSummary }) {
  return (
    <Link
      href={`/projetos/${project.slug}`}
      className="group inline-block w-full mb-8 lg:mb-12 break-inside-avoid"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-700 group-hover:shadow-[0_30px_60px_rgba(113,86,44,0.15)] group-hover:-translate-y-4">
        <div className="absolute inset-0 z-10 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        <ProjectCover project={project} />
        {project.featured && (
          <span className="absolute left-4 top-4 z-20 rounded-full bg-secondary px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg">
            Destaque
          </span>
        )}
      </div>

      <div className="mt-6 space-y-2">
        <div className="flex items-center gap-4">
          <h3 className="font-titulo font-bold text-2xl text-primary group-hover:text-secondary transition-colors duration-300">
            {project.title}
          </h3>
          <div className="h-px flex-1 bg-primary/10 group-hover:bg-secondary/30 transition-colors"></div>
        </div>
      </div>
    </Link>
  );
}
