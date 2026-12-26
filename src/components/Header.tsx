import type { PageId } from "@/App";

/**
 * En-tête fixe du musée : identité à gauche, navigation à droite.
 * Accessible au clavier, responsive, avec filet doré.
 */
export function Header({
  pages,
  current,
  onNavigate,
}: {
  pages: { id: PageId; label: string; sous: string }[];
  current: PageId;
  onNavigate: (p: PageId) => void;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#B79552]/40 bg-[#F5F0E6]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3 lg:flex-row lg:items-center lg:justify-between lg:py-4">
        <button
          onClick={() => onNavigate("accueil")}
          className="flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
        >
          <span
            aria-hidden
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B79552] font-serif text-lg text-[#571F2B]"
          >
            ♪
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-lg text-[#571F2B]">
              Musée des Sons Perdus
            </span>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-[#9B7950]">
              Quand les objets se taisent, leur histoire continue
            </span>
          </span>
        </button>

        <nav aria-label="Navigation principale">
          <ul className="flex flex-wrap gap-1">
            {pages.map((p) => {
              const active = p.id === current;
              return (
                <li key={p.id}>
                  <button
                    onClick={() => onNavigate(p.id)}
                    aria-current={active ? "page" : undefined}
                    title={p.sous}
                    className={
                      "rounded-full px-3 py-2 text-[11px] uppercase tracking-[0.12em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552] lg:px-4 " +
                      (active
                        ? "bg-[#571F2B] text-[#F5F0E6]"
                        : "text-[#302721]/75 hover:bg-[#B79552]/20 hover:text-[#571F2B]")
                    }
                  >
                    {p.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}