import { Logo } from "@/components/Logo";
import type { PageId } from "@/App";

const SALLES: { id: PageId; label: string; numero: string }[] = [
  { id: "archives", label: "Les Archives", numero: "01" },
  { id: "echos", label: "Chambre des Échos", numero: "02" },
  { id: "memoires", label: "Mémoires en Mouvement", numero: "03" },
  { id: "laboratoire", label: "Laboratoire des Objets", numero: "04" },
  { id: "frise", label: "Frise du Temps", numero: "05" },
];

const RESSOURCES = [
  { label: "Mentions légales", href: "#" },
  { label: "Politique de confidentialité", href: "#" },
  { label: "Conditions d'utilisation", href: "#" },
  { label: "Accessibilité", href: "#" },
  { label: "Plan du musée", href: "#" },
];

const INSTITUTION = [
  { label: "À propos du musée", href: "#" },
  { label: "Notre mission", href: "#" },
  { label: "Partenaires & mécènes", href: "#" },
  { label: "Presse", href: "#" },
  { label: "Nous contacter", href: "#" },
];

export function Footer({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  const annee = new Date().getFullYear();

  return (
    <footer className="border-t border-[#C6A66A]/40 bg-gradient-to-b from-[#F5F0E6] via-[#EFE6D6] to-[#E8DDC9] text-[#49382E]">
      {/* Bandeau supérieur : lettre d'information */}
      <div className="border-b border-[#C6A66A]/30">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <p className="eyebrow text-[10px] text-[#A5854A]">
              Lettre du conservateur
            </p>
            <p className="mt-3 font-display text-2xl leading-snug text-[#49382E]">
              Recevez chaque mois une pièce rare de la collection.
            </p>
          </div>
          <form
            className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="footer-email" className="sr-only">
              Adresse électronique
            </label>
            <input
              id="footer-email"
              type="email"
              required
              placeholder="votre@adresse.fr"
              className="w-full rounded-full border border-[#C6A66A]/50 bg-[#FBF8F1] px-5 py-3 text-sm text-[#49382E] placeholder:text-[#49382E]/40 focus:border-[#A5854A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A]/60"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#713C46] px-6 py-3 text-xs uppercase tracking-widest text-[#F5F0E6] transition-colors hover:bg-[#8A4A55] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#713C46]"
            >
              S'abonner
            </button>
          </form>
        </div>
      </div>

      {/* Corps principal */}
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo size={56} withWordmark tone="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#49382E]/70">
            Institution numérique dédiée à la conservation, à l'étude et à la
            transmission du patrimoine sonore mondial.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {["Instagram", "YouTube", "Spotify", "SoundCloud"].map((r) => (
              <a
                key={r}
                href="#"
                aria-label={r}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A66A]/50 text-[10px] uppercase tracking-wider text-[#A5854A] transition-colors hover:border-[#A5854A] hover:bg-[#C6A66A]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A]"
              >
                {r.slice(0, 2)}
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Les salles">
          <p className="eyebrow text-[10px] text-[#A5854A]">Les salles</p>
          <ul className="mt-5 space-y-3">
            {SALLES.map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => onNavigate(s.id)}
                  className="group flex items-baseline gap-3 text-sm text-[#49382E]/80 transition-colors hover:text-[#713C46] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A]"
                >
                  <span className="font-serif text-xs text-[#A5854A]">
                    {s.numero}
                  </span>
                  <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#713C46]/40">
                    {s.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="L'institution">
          <p className="eyebrow text-[10px] text-[#A5854A]">L'institution</p>
          <ul className="mt-5 space-y-3">
            {INSTITUTION.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-sm text-[#49382E]/80 transition-colors hover:text-[#713C46] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow text-[10px] text-[#A5854A]">Nous joindre</p>
          <ul className="mt-5 space-y-3 text-sm text-[#49382E]/80">
            <li>
              <a
                href="mailto:contact@museedessonsperdus.fr"
                className="transition-colors hover:text-[#713C46]"
              >
                contact@museedessonsperdus.fr
              </a>
            </li>
            <li>
              <a
                href="tel:+33100000000"
                className="transition-colors hover:text-[#713C46]"
              >
                +33 1 00 00 00 00
              </a>
            </li>
            <li className="pt-2">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A66A]/60 px-4 py-2 text-xs uppercase tracking-widest text-[#A5854A] transition-colors hover:border-[#A5854A] hover:bg-[#C6A66A]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A]"
              >
                Réserver une visite
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Barre inférieure */}
      <div className="border-t border-[#C6A66A]/30 bg-[#E8DDC9]/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-[#49382E]/60">
            © {annee} Musée des Sons Perdus — Tous droits réservés.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {RESSOURCES.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  className="text-xs text-[#49382E]/70 transition-colors hover:text-[#713C46] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A]"
                >
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}