import { projectaSitemap } from "@andre-lsms/projecta-site/server";

export const revalidate = 3600;

export default function sitemap() {
  return projectaSitemap({ pages: ["/", "/projetos", "/contato"], productPath: "/projetos/{slug}" });
}
