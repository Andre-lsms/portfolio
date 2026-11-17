"use client";

export type LabelOption = { id: number; name: string; color: string | null };

/**
 * Botões de filtro por etiqueta (Projecta → Etiquetas), no estilo de pílula
 * do portfólio. `filtroAtivo` é o nome da etiqueta ou "todos".
 */
export default function LabelFilter({
  etiquetas,
  filtroAtivo,
  onMudarFiltro,
}: {
  etiquetas: LabelOption[];
  filtroAtivo: string;
  onMudarFiltro: (nome: string) => void;
}) {
  if (etiquetas.length === 0) return null;

  const options = [{ id: 0, name: "todos", label: "Todos" }].concat(
    etiquetas.map((e) => ({ id: e.id, name: e.name, label: e.name })),
  );

  return (
    <div className="no-scrollbar mb-16 flex snap-x gap-3 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-visible">
      {options.map((option) => {
        const isActive = filtroAtivo === option.name;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onMudarFiltro(option.name)}
            aria-pressed={isActive}
            className={`shrink-0 snap-start cursor-pointer rounded-full border px-6 py-3 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
              isActive
                ? "border-primary bg-primary text-white shadow-lg"
                : "border-primary/15 bg-white text-primary/60 hover:border-secondary hover:text-primary"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
