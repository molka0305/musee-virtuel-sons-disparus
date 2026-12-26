/**
 * Grand disque vinyle SVG animé (rotation CSS).
 * Utilisé uniquement sur la page Observer.
 */
export function VinylDisc({ spinning = true }: { spinning?: boolean }) {
  return (
    <div className="relative mx-auto h-64 w-64 md:h-80 md:w-80">
      <svg
        viewBox="0 0 200 200"
        className="h-full w-full drop-shadow-2xl"
        style={{
          animation: spinning ? "vinylSpin 8s linear infinite" : undefined,
        }}
        aria-label="Disque vinyle"
        role="img"
      >
        <defs>
          <radialGradient id="vinyl" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2a1016" />
            <stop offset="60%" stopColor="#1a0a0e" />
            <stop offset="100%" stopColor="#35151D" />
          </radialGradient>
          <radialGradient id="label" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B79552" />
            <stop offset="100%" stopColor="#8a6f3a" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="98" fill="url(#vinyl)" stroke="#B79552" strokeWidth="1" />
        {Array.from({ length: 22 }).map((_, i) => (
          <circle
            key={i}
            cx="100"
            cy="100"
            r={30 + i * 3}
            fill="none"
            stroke="#B79552"
            strokeOpacity={0.12}
            strokeWidth="0.5"
          />
        ))}
        <circle cx="100" cy="100" r="28" fill="url(#label)" />
        <circle cx="100" cy="100" r="4" fill="#35151D" />
        <text
          x="100"
          y="96"
          textAnchor="middle"
          fontSize="7"
          fill="#35151D"
          fontFamily="serif"
        >
          MUSÉE
        </text>
        <text
          x="100"
          y="106"
          textAnchor="middle"
          fontSize="5"
          fill="#35151D"
          fontFamily="serif"
        >
          DES SONS
        </text>
      </svg>
      <style>{`@keyframes vinylSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}