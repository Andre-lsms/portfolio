"use client";
import type { ReactNode } from "react";
import { useSite } from "@andre-lsms/projecta-site/client";
import { SiteLogo } from "@andre-lsms/projecta-site/components";
import { emailUrl, instagramUrl, mapsSearchUrl, whatsappUrl } from "@andre-lsms/projecta-site";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/app/assets/icons";

/** Perfis profissionais fixos do portfólio (não existem no Projecta). */
const PROFILES = [
  { label: "GitHub", href: "https://github.com/Andre-lsms", icon: <GithubIcon /> },
  { label: "LinkedIn", href: "https://linkedin.com/in/andrelms", icon: <LinkedinIcon /> },
];

/**
 * Rodapé: endereço (Projecta) à esquerda, logo ao centro e redes à direita.
 * Instagram, WhatsApp e e-mail aparecem quando cadastrados no Projecta.
 */
export default function MyFooter({ fallbackLogo }: { fallbackLogo: string }) {
  const { enterprise, contacts, address } = useSite();

  const socials: { label: string; href: string | null; icon: ReactNode }[] = [
    { label: "Instagram", href: instagramUrl(contacts.instagram), icon: <InstagramIcon /> },
    {
      label: "WhatsApp",
      href: whatsappUrl(contacts.whatsapp, "Olá! Vim pelo site e gostaria de mais informações."),
      icon: <WhatsAppIcon />,
    },
    { label: "E-mail", href: emailUrl(contacts.email), icon: <MailIcon /> },
    ...PROFILES,
  ];

  return (
    <footer className="bg-primary text-offwhite py-10 px-6 lg:px-10 border-t border-white/5">
      <div className="mx-auto flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
        {/* Coluna Esquerda: endereço */}
        <div className="w-full md:w-1/3 flex justify-center md:justify-start order-3 md:order-1">
          {address && (
            <a
              href={mapsSearchUrl(address)}
              target="_blank"
              rel="noopener noreferrer"
              className="max-w-xs text-center md:text-left text-sm leading-relaxed text-offwhite/50 hover:text-white transition-colors"
            >
              {address.formatted}
            </a>
          )}
        </div>

        {/* Coluna Central: Logo */}
        <div className="w-full md:w-1/3 flex justify-center order-1 md:order-2">
          {enterprise.logo_url ? (
            <SiteLogo
              enterprise={enterprise}
              height={48}
              desktopHeight={64}
              align="center"
              priority={false}
              alt={`Logotipo ${enterprise.name}`}
              className="transition-transform duration-300 hover:scale-105"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={fallbackLogo}
              alt={`Logotipo ${enterprise.name}`}
              className="h-12 md:h-16 w-auto object-contain hover:scale-105 transition-transform duration-300"
            />
          )}
        </div>

        {/* Coluna Direita: Ícones e Direitos */}
        <div className="w-full md:w-1/3 flex flex-col items-center md:items-end gap-4 order-2 md:order-3">
          <div className="flex gap-6">
            {socials
              .filter((s): s is typeof s & { href: string } => !!s.href)
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-offwhite/70 hover:text-white transition-colors"
                >
                  {s.icon}
                </a>
              ))}
          </div>

          <div className="text-sm text-offwhite/50 text-center md:text-right">
            © {new Date().getFullYear()} {enterprise.name}.
            <br className="hidden md:block" /> Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
}
