import type { SiteAddress } from "@andre-lsms/projecta-site";
import { mapsEmbedUrl, mapsSearchUrl } from "@andre-lsms/projecta-site";

/**
 * Mini mapa do endereço da empresa. Clicar em qualquer ponto abre o Google
 * Maps (app no celular, site no computador) em nova aba.
 *
 * Usa o mapa embutido do Google, que não exige chave de API. O iframe fica
 * sem interação: o mapa é só uma prévia, e um link transparente por cima
 * recebe o clique.
 */
export default function MiniMap({
  address,
  className = "h-56",
  showAddress = true,
}: {
  address: SiteAddress;
  /** Altura e demais classes do contêiner. Padrão: h-56. */
  className?: string;
  /** Mostra o endereço em texto abaixo do mapa. */
  showAddress?: boolean;
}) {
  const href = mapsSearchUrl(address);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-black/10 bg-black/5 ${className}`}
      >
        <iframe
          title={`Mapa: ${address.formatted}`}
          src={mapsEmbedUrl(address)}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full border-0"
        />
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir ${address.formatted} no Google Maps`}
          className="group absolute inset-0 flex items-end justify-end p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-black shadow transition-transform group-hover:-translate-y-0.5">
            Abrir no Google Maps ↗
          </span>
        </a>
      </div>
      {showAddress && (
        <figcaption className="mt-2 text-sm leading-snug opacity-80">
          {address.formatted}
        </figcaption>
      )}
    </figure>
  );
}
