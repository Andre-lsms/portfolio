import { firstOf, mediaKind, youTubeId } from "@/app/lib/media";
import type { Project } from "@/app/services/product.service";

const motion =
  "scale-100 group-hover:scale-105 transition-transform duration-700 ease-out";

/**
 * Capa do projeto na galeria: imagem, vídeo em loop ou YouTube silencioso.
 * Mantém a proporção natural da mídia (layout em colunas/masonry).
 */
export default function ProjectCover({ project }: { project: Project }) {
  const cover = firstOf<{ url: string | null; type: string | null }>(project.cover);
  const kind = mediaKind(cover);

  if (!cover?.url || !kind) {
    return (
      <div className="w-full aspect-square flex items-center justify-center bg-primary/5 text-primary/20 font-bold uppercase text-xs tracking-widest">
        Nenhuma Capa
      </div>
    );
  }

  if (kind === "youtube") {
    const id = youTubeId(cover.url);
    return (
      <div className="w-full aspect-video pointer-events-none overflow-hidden">
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0`}
          title={project.title}
          loading="lazy"
          tabIndex={-1}
          className={`w-full h-[150%] -mt-[25%] ${motion}`}
          allow="autoplay; encrypted-media; picture-in-picture"
        />
      </div>
    );
  }

  if (kind === "video") {
    return (
      <video
        src={cover.url}
        autoPlay
        loop
        muted
        playsInline
        className={`w-full h-auto object-cover block pointer-events-none ${motion}`}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={cover.url}
      alt={project.title}
      loading="lazy"
      className={`w-full h-auto object-cover block ${motion}`}
    />
  );
}
