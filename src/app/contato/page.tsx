import type { Metadata } from "next";
import { getSite } from "@andre-lsms/projecta-site/server";
import MiniMap from "@/app/components/MiniMap";
import ContactForm from "./ContactForm";
import {
  emailUrl,
  instagramUrl,
  phoneUrl,
  whatsappUrl,
} from "@andre-lsms/projecta-site";

export const metadata: Metadata = { title: "Contato" };

/**
 * Contato: formulário (enviado por /api/send-email), canais cadastrados no
 * Projecta (Site → Contatos) e mapa do endereço, quando houver.
 */
export default async function ContatoPage() {
  const site = await getSite();
  if (!site) return null;

  const { contacts, address } = site;
  const channels = [
    { label: "WhatsApp", value: contacts.whatsapp, href: whatsappUrl(contacts.whatsapp, "Olá! Vim pelo site.") },
    { label: "Telefone", value: contacts.phone, href: phoneUrl(contacts.phone) },
    { label: "E-mail", value: contacts.email, href: emailUrl(contacts.email) },
    { label: "Instagram", value: contacts.instagram, href: instagramUrl(contacts.instagram) },
  ].filter((c): c is { label: string; value: string; href: string | null } => !!c.value);

  return (
    <div className="w-full bg-[#F9F8F6] min-h-screen py-16 px-6 lg:px-24 flex flex-col items-center justify-center gap-16 selection:bg-secondary selection:text-white">
      <div className="w-full max-w-7xl mx-auto bg-white shadow-[0_30px_80px_rgba(0,0,0,0.04)] rounded-[2.5rem] overflow-hidden border border-primary/5">
        <div className="flex flex-col lg:flex-row">
          {/* COLUNA ESQUERDA - INFO */}
          <div className="w-full lg:w-2/5 bg-primary text-white p-12 lg:p-20 flex flex-col justify-between gap-12">
            <header className="space-y-8">
              <div className="space-y-2">
                <span className="uppercase tracking-[0.5em] text-[10px] font-bold text-white/40">
                  Contato
                </span>
                <h1 className="font-titulo font-bold text-5xl lg:text-7xl leading-none">
                  Vamos <br /> <span className="text-secondary">Criar.</span>
                </h1>
              </div>
              <p className="font-sans text-lg text-white/60 leading-relaxed max-w-xs">
                Estou disponível para novas colaborações e projetos que buscam
                clareza visual.
              </p>
            </header>

            {channels.length > 0 && (
              <dl className="space-y-5">
                {channels.map((c) => {
                  const external = c.href?.startsWith("http");
                  return (
                    <div key={c.label}>
                      <dt className="uppercase tracking-[0.3em] text-[10px] font-bold text-white/40 mb-1">
                        {c.label}
                      </dt>
                      <dd className="text-white/85 break-words">
                        {c.href ? (
                          <a
                            href={c.href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noopener noreferrer" : undefined}
                            className="hover:text-secondary transition-colors"
                          >
                            {c.value}
                          </a>
                        ) : (
                          c.value
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            )}
          </div>

          {/* COLUNA DIREITA - FORM */}
          <div className="w-full lg:w-3/5 p-8 sm:p-12 lg:p-20 bg-white">
            <ContactForm />
          </div>
        </div>
      </div>

      {address && (
        <section id="mapa" className="w-full max-w-7xl mx-auto scroll-mt-32">
          <h2 className="font-titulo font-bold text-3xl lg:text-5xl text-primary mb-6">
            Onde <span className="text-secondary font-light">estamos.</span>
          </h2>
          <MiniMap address={address} className="h-[320px] md:h-[420px]" />
        </section>
      )}
    </div>
  );
}
