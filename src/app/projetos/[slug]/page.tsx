import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  excerpt,
  getProductBySlug,
  getSite,
  productJsonLd,
  shareMetadata,
  siteUrl,
} from "@andre-lsms/projecta-site/server";
import { stillOf } from "@andre-lsms/projecta-site";
import { JsonLd } from "@andre-lsms/projecta-site/components";
import { MediaCarousel, ShareButton, WhatsAppButton } from "@andre-lsms/projecta-site/ui";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [project, site] = await Promise.all([getProductBySlug(slug), getSite()]);
  if (!project || !site) return {};
  const description =
    excerpt(project.description) ?? `Veja ${project.title} em ${site.enterprise.name}.`;
  const path = `/projetos/${project.slug}`;
  // Prévia no WhatsApp/redes: capa (ou miniatura do vídeo) em JPEG leve.
  const image = stillOf(project.cover) ?? project.media.map(stillOf).find(Boolean);
  return {
    title: project.title,
    description,
    alternates: { canonical: path },
    ...shareMetadata(site, { title: project.title, description, path, image }),
  };
}

/** Detalhe do projeto: mídias visíveis na ordem do Projecta + descrição. */
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  // Só projetos ativos da empresa; slug inválido/inexistente → 404 (núcleo).
  const [project, site] = await Promise.all([getProductBySlug(slug), getSite()]);
  if (!project || !site) notFound();

  const media = project.media;
  const origin = siteUrl(site);
  const url = origin ? `${origin}/projetos/${project.slug}` : undefined;

  return (
    <div className="bg-[#F9F8F6] min-h-screen py-16 px-6 lg:px-24 selection:bg-secondary selection:text-white">
      <JsonLd
        data={productJsonLd(site, project, {
          url: url ?? null,
          images: media.map(stillOf),
        })}
      />
      <div className="max-w-7xl mx-auto">
        {/* --- NAVEGAÇÃO EDITORIAL --- */}
        <nav className="mb-16 lg:mb-24 flex items-center justify-between">
          <Link
            href="/projetos"
            className="group flex items-center gap-4 text-primary/40 hover:text-primary transition-all font-bold uppercase tracking-[0.3em] text-xl"
          >
            <span className="text-xl group-hover:-translate-x-2 transition-transform">
              &larr;
            </span>
            Voltar
          </Link>
          <div className="h-px flex-1 bg-primary/10 mx-8 lg:mx-16 hidden sm:block"></div>
        </nav>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          {/* --- ÁREA DE MÍDIA (O PALCO) --- */}
          <div className="w-full lg:w-2/3 order-2 lg:order-1">
            <div className="relative bg-white p-2 sm:p-3 rounded-[2rem] shadow-2xl border border-primary/5 overflow-hidden group">
              {media.length > 0 ? (
                <MediaCarousel
                  title={project.title}
                  media={media}
                  aspectRatio="4 / 3"
                  autoplay={8000}
                  className="rounded-3xl overflow-hidden"
                />
              ) : (
                <div className="w-full h-[50vh] flex items-center justify-center uppercase tracking-widest text-[10px] text-primary/20 bg-[#f0f0f0] rounded-3xl">
                  Mídia Indisponível
                </div>
              )}
            </div>
          </div>

          {/* --- ASIDE INFO (TEXTO FIXO) --- */}
          <aside className="w-full lg:w-1/3 order-1 lg:order-2 lg:sticky lg:top-40 space-y-12">
            <header className="space-y-6">
              <h1 className="font-titulo font-bold text-5xl lg:text-7xl text-primary leading-[0.9] tracking-tight">
                {project.title}
              </h1>
              <div className="w-12 h-0.5 bg-secondary"></div>
            </header>

            {project.description && (
              <div className="text-lg text-primary/75 font-sans leading-relaxed text-justify whitespace-pre-line">
                {project.description}
              </div>
            )}

            {/* Somem sozinhos sem WhatsApp no Projecta; compartilhar sempre aparece. */}
            <div className="flex flex-wrap gap-3">
              <WhatsAppButton product={{ title: project.title, url }}>Pedir orçamento</WhatsAppButton>
              <ShareButton title={project.title} className="text-primary" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
