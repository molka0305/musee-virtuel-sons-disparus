/**
 * Ornement typographique : un filet doré encadrant un intitulé de salle.
 * Utilisé en tête de chaque section pour marquer l'identité muséale.
 */
export function Ornement({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="h-px flex-1 bg-[#B79552]/50" />
      <span className="eyebrow text-xs text-[#9B7950]">{label}</span>
      <span className="h-px flex-1 bg-[#B79552]/50" />
    </div>
  );
}