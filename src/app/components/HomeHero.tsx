"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import type { HeroItem, HeroMode } from "@andre-lsms/projecta-site";
import { isExternalUrl } from "@andre-lsms/projecta-site";

/**
 * Destaque da home configurado no Projecta (Site → Home → Destaque).
 *
 * - none: não renderiza nada.
 * - banner: o primeiro item, como imagem larga (3:1).
 * - carousel: todos os itens na ordem recebida, com troca automática a cada
 *   6 s, setas, indicadores e pausa ao passar o mouse.
 */
export default function HomeHero({
  mode,
  items,
  fallbackAlt,
}: {
  mode: HeroMode;
  items: HeroItem[];
  /** Texto alternativo quando a imagem não tem legenda (ex.: nome da empresa). */
  fallbackAlt: string;
}) {
  if (mode === "none" || items.length === 0) return null;

  if (mode === "banner" || items.length === 1) {
    return (
      <section aria-label="Destaque" className="w-full">
        <Slide item={items[0]} fallbackAlt={fallbackAlt} aspect="aspect-[3/1]" />
      </section>
    );
  }

  return <Carousel items={items} fallbackAlt={fallbackAlt} />;
}

function Carousel({
  items,
  fallbackAlt,
}: {
  items: HeroItem[];
  fallbackAlt: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = items.length;

  const go = useCallback(
    (next: number) => setIndex(((next % total) + total) % total),
    [total],
  );

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => go(index + 1), 6000);
    return () => window.clearInterval(timer);
  }, [index, paused, go]);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Destaques"
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {items.map((item, i) => (
          <div
            key={`${item.url}-${i}`}
            className="w-full shrink-0"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${total}`}
            aria-hidden={i !== index}
          >
            <Slide
              item={item}
              fallbackAlt={fallbackAlt}
              aspect="aspect-[12/5]"
              eager={i === 0}
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Imagem anterior"
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 px-3 py-2 text-black shadow hover:bg-white"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Próxima imagem"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 px-3 py-2 text-black shadow hover:bg-white"
      >
        ›
      </button>

      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={`Ir para a imagem ${i + 1}`}
            aria-current={i === index}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-white" : "w-2 bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function Slide({
  item,
  fallbackAlt,
  aspect,
  eager = true,
}: {
  item: HeroItem;
  fallbackAlt: string;
  aspect: string;
  eager?: boolean;
}) {
  const image = (
    <div className={`relative w-full ${aspect} bg-black/5`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.url}
        alt={item.title ?? fallbackAlt}
        loading={eager ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {item.title && (
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent px-[5vw] pb-10 pt-16">
          <p className="max-w-2xl text-lg font-semibold text-white md:text-2xl">
            {item.title}
          </p>
        </div>
      )}
    </div>
  );

  return <SlideLink href={item.link_url}>{image}</SlideLink>;
}

function SlideLink({
  href,
  children,
}: {
  href: string | null;
  children: ReactNode;
}) {
  if (!href) return <>{children}</>;
  if (isExternalUrl(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return <Link href={href}>{children}</Link>;
}
