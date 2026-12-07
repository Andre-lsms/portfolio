import type { Metadata } from "next";
import { getLabels, getProducts } from "@andre-lsms/projecta-site/server";
import ProjectsGallery from "./ProjectsGallery";

export const metadata: Metadata = { title: "Projetos" };

/**
 * Galeria de projetos: destaques do Projecta primeiro, filtro por etiqueta
 * (Projecta → Etiquetas).
 */
export default async function ProjetosPage() {
  const [projects, labels] = await Promise.all([
    getProducts(200, { featuredFirst: true }),
    getLabels(),
  ]);

  return (
    <div className="bg-[#F9F8F6] min-h-screen py-24 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* --- HEADER EDITORIAL --- */}
        <header className="mb-32 space-y-6 text-center lg:text-left">
          <h1 className="font-titulo font-bold text-5xl sm:text-7xl md:text-8xl text-primary leading-none">
            Trabalhos <br />{" "}
            <span className="text-secondary font-light">Selecionados.</span>
          </h1>
          <p className="text-primary/60 max-w-xl font-sans text-lg leading-relaxed pt-4 mx-auto lg:mx-0">
            Explore uma seleção de projetos realizados ao longo da minha
            trajetória. Sinta-se à vontade para navegar.
          </p>
        </header>

        <ProjectsGallery projects={projects} labels={labels} />
      </div>
    </div>
  );
}
