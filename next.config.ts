import { withProjecta } from "@andre-lsms/projecta-site/next-config";

/**
 * Segurança (CSP e cabeçalhos), imagens do Supabase e o núcleo do Projecta.
 * Este portfólio usa URLs em português (/projetos, /contato): os
 * redirecionamentos padrão do núcleo ficam desligados e os antigos/ingleses
 * apontam para cá.
 */
export default withProjecta(
  {
    async redirects() {
      return [
        { source: "/projects", destination: "/projetos", permanent: true },
        { source: "/products", destination: "/projetos", permanent: true },
        { source: "/product/:slug", destination: "/projetos/:slug", permanent: true },
        { source: "/contact", destination: "/contato", permanent: true },
      ];
    },
  },
  // data: nas fontes: ícones das setas do Swiper (galeria do projeto).
  { redirects: false, font: ["data:"] },
);
