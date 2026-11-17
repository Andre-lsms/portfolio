/**
 * Ajudantes para as mídias dos projetos (imagens, vídeos e YouTube).
 * Funções puras: servem para componentes de servidor e de cliente.
 */

export type MediaLike = {
  id?: number | string;
  url: string | null;
  type?: string | null;
};

export type MediaKind = "image" | "video" | "youtube";

/** Extrai o id de um vídeo do YouTube (watch?v=, youtu.be/, /embed/, shorts/). */
export function youTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  );
  return match ? match[1] : null;
}

/** Decide como exibir a mídia: imagem, vídeo de arquivo ou vídeo do YouTube. */
export function mediaKind(media: MediaLike | null | undefined): MediaKind | null {
  const url = media?.url;
  if (!url) return null;
  if (youTubeId(url)) return "youtube";
  const type = (media.type ?? "").toLowerCase();
  if (type.startsWith("video") || /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url)) {
    return "video";
  }
  return "image";
}

/** A relação de capa pode vir como objeto ou lista, conforme o PostgREST. */
export function firstOf<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

/** Etiquetas do produto, achatando a tabela de ligação product_labels. */
export function labelsOf(
  links: { label: unknown }[] | null | undefined,
): { id: number; name: string; color: string | null }[] {
  return (links ?? [])
    .map((l) => firstOf(l.label as { id: number; name: string; color: string | null }))
    .filter((l): l is { id: number; name: string; color: string | null } => !!l?.name);
}
