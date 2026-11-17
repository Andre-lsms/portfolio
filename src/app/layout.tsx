import type { Metadata } from "next";
import { Barlow, DM_Sans, Inter, Montserrat, Playfair_Display } from "next/font/google";
import type { CSSProperties } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { getSite } from "@/app/lib/site";
import { SiteProvider } from "@/app/contexts/SiteContext";
import MyHeader from "./components/header";
import MyFooter from "./components/footer";

/**
 * As configurações vêm do Projecta. As páginas são geradas estaticamente e
 * atualizadas no máximo a cada 60 s depois de uma alteração no painel.
 */
export const revalidate = 60;

/** Fonte dos títulos: identidade fixa do portfólio. */
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

/** Fontes do texto que o Projecta oferece em Site → Identidade Visual. */
const FONTS: Record<string, string> = {
  montserrat: "var(--font-montserrat)",
  inter: "var(--font-inter)",
  "playfair display": "var(--font-playfair)",
  "dm sans": "var(--font-dm-sans)",
};

const FALLBACK_LOGO = "/logo_as_studio_retangular.png";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const name = site?.enterprise.name ?? "As Design";
  return {
    title: { default: name, template: `%s · ${name}` },
    description: site?.home.subtitle ?? undefined,
    metadataBase: site?.enterprise.web_link
      ? new URL(site.enterprise.web_link)
      : undefined,
    icons: site?.enterprise.logo_url
      ? { icon: site.enterprise.logo_url }
      : {
          icon: [
            { url: "/icons/favicon.svg", type: "image/svg+xml" },
            { url: "/icons/favicon-96x96.png", sizes: "96x96", type: "image/png" },
          ],
          shortcut: "/icons/favicon.ico",
          apple: "/icons/apple-touch-icon.png",
        },
    manifest: "/icons/site.webmanifest",
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = await getSite();
  const fontVars = [barlow, montserrat, inter, playfair, dmSans]
    .map((f) => f.variable)
    .join(" ");

  if (!site) {
    return (
      <html lang="pt-BR" className={fontVars}>
        <body className="font-sans">
          <main className="flex min-h-screen items-center justify-center p-8 text-center">
            <p>
              Não foi possível carregar o site. Confira SUPABASE_URL,
              SUPABASE_PUBLISHABLE_KEY e ENTERPRISE_ID no .env.local.
            </p>
          </main>
        </body>
      </html>
    );
  }

  const cssVars = {
    "--primary-color": site.theme.primary_color || "#71562c",
    "--primary-font": `${FONTS[site.theme.font?.toLowerCase() ?? ""] ?? FONTS.montserrat}, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="pt-BR" className={`${fontVars} scroll-smooth`}>
      <body
        className="font-sans antialiased"
        style={cssVars}
      >
        <SiteProvider site={site}>
          <div className="flex min-h-screen w-full flex-col overflow-x-clip">
            <MyHeader fallbackLogo={FALLBACK_LOGO} />
            <main className="w-full grow bg-secondary pt-28">{children}</main>
            <MyFooter fallbackLogo={FALLBACK_LOGO} />
          </div>
        </SiteProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
