"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSite } from "@andre-lsms/projecta-site/client";
import { SiteLogo } from "@andre-lsms/projecta-site/components";

const NAV = [
  { name: "Home", href: "/" },
  { name: "Projetos", href: "/projetos" },
  { name: "Contato", href: "/contato" },
];

const linkTextClasses =
  "text-xl md:text-2xl font-bold font-titulo text-white hover:text-secondary transition-colors duration-300";

/** Cabeçalho fixo na cor da empresa. Logo do Projecta (ou a do portfólio). */
export default function MyHeader({ fallbackLogo }: { fallbackLogo: string }) {
  const { enterprise } = useSite();
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-primary border-b-4 border-offwhite flex flex-col sm:flex-row sm:items-center sm:justify-between px-6 md:px-20 py-4">
      <div className="flex justify-center sm:justify-start w-full sm:w-auto mb-4 sm:mb-0">
        <Link href="/" aria-label={`${enterprise.name}: página inicial`}>
          {enterprise.logo_url ? (
            // Formato escolhido no Projecta: quadrada (1:1) ou retangular (3:1).
            <SiteLogo
              enterprise={enterprise}
              height={40}
              desktopHeight={48}
              alt={`Logotipo ${enterprise.name}`}
              className="cursor-pointer transition-transform duration-300 hover:scale-105"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={fallbackLogo}
              alt={`Logotipo ${enterprise.name}`}
              className="cursor-pointer h-10 sm:h-12 w-auto object-contain hover:scale-105 transition-transform duration-300"
            />
          )}
        </Link>
      </div>

      <nav className="w-full sm:w-auto flex justify-center">
        <ul className="flex flex-row items-center gap-4 sm:gap-10">
          {NAV.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-block py-2 ${linkTextClasses}`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 h-1 bg-secondary rounded-full transition-all duration-300 ${
                      active ? "w-full" : "w-0"
                    }`}
                  ></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
