import type { ProductSummary } from "@andre-lsms/projecta-site";
import { youTubeId } from "@andre-lsms/projecta-site";

const motion =
  "scale-100 group-hover:scale-105 transition-transform duration-700 ease-out";

/**
 * Capa do projeto na galeria: imagem, vídeo em loop ou YouTube silencioso.
 * Mantém a proporção natural da mídia (layout em colunas/masonry).
 */
export default function ProjectCover({ project }: { project: ProductSummary }) {
  const cover = project.cover;

  if (!cover) {
    return (
      <div className="w-full aspect-square flex items-center justify-center bg-primary/5 text-primary/20 font-bold uppercase text-xs tracking-widest">
        Nenhuma Capa
      </div>
    );
  }

  if (cover.kind === "youtube") {
    const id = youTubeId(cover.url);
    return (
      <div className="w-full aspect-video pointer-events-none overflow-hidden">
        <iframe
          // youtube-nocookie: o único domínio do YouTube liberado pela CSP do núcleo.
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0`}
          title={project.title}
          loading="lazy"
          tabIndex={-1}
          className={`w-full h-[150%] -mt-[25%] ${motion}`}
          allow="autoplay; encrypted-media; picture-in-picture"
        />
      </div>
    );
  }

  if (cover.kind === "video") {
    return (
      <video
        src={cover.url}
        poster={cover.poster ?? undefined}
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
