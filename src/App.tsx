import { useState } from "react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { Accueil } from "@/pages/Accueil";
import { Archives } from "@/pages/Archives";
import { ChambreEchos } from "@/pages/ChambreEchos";
import { MemoiresMouvement } from "@/pages/MemoiresMouvement";
import { Laboratoire } from "@/pages/Laboratoire";
import { FriseTemps } from "@/pages/FriseTemps";

export type PageId =
  | "accueil"
  | "archives"
  | "echos"
  | "memoires"
  | "laboratoire"
  | "frise";

const NAV: { id: PageId; label: string; numero: string }[] = [
  { id: "accueil", label: "Accueil", numero: "00" },
  { id: "archives", label: "Les Archives", numero: "01" },
  { id: "echos", label: "Chambre des Échos", numero: "02" },
  { id: "memoires", label: "Mémoires en Mouvement", numero: "03" },
  { id: "laboratoire", label: "Laboratoire des Objets", numero: "04" },
  { id: "frise", label: "Frise du Temps", numero: "05" },
];

export default function App() {
  const [page, setPage] = useState<PageId>("accueil");

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F0E6] font-sans">
      <header className="sticky top-0 z-40 border-b border-[#B79552]/30 bg-[#F5F0E6]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4">
          <button
            onClick={() => setPage("accueil")}
            className="rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
            aria-label="Retour à l'accueil"
          >
            <Logo size={44} withWordmark tone="light" />
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => setPage(n.id)}
                className={
                  "rounded-full px-4 py-2 text-xs uppercase tracking-widest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552] " +
                  (page === n.id
                    ? "bg-[#3B2C24] text-[#F5F0E6]"
                    : "text-[#3B2C24] hover:bg-[#B79552]/20")
                }
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="lg:hidden">
            <select
              value={page}
              onChange={(e) => setPage(e.target.value as PageId)}
              className="rounded-full border border-[#B79552]/50 bg-[#F5F0E6] px-4 py-2 text-xs uppercase tracking-widest text-[#3B2C24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
              aria-label="Choisir une salle"
            >
              {NAV.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.numero} · {n.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {page === "accueil" && <Accueil onNavigate={setPage} />}
        {page === "archives" && <Archives />}
        {page === "echos" && <ChambreEchos />}
        {page === "memoires" && <MemoiresMouvement />}
        {page === "laboratoire" && <Laboratoire />}
        {page === "frise" && <FriseTemps />}
      </main>

      <Footer onNavigate={setPage} />
    </div>
  );
}