import { cn } from "@/lib/utils";

/**
 * Logo du Musée des Sons Perdus.
 * Un disque de vinyle stylisé dont le sillon se transforme en onde sonore,
 * gravé dans un médaillon doré.
 */
export function Logo({
  className,
  size = 40,
  withWordmark = false,
  tone = "light",
}: {
  className?: string;
  size?: number;
  withWordmark?: boolean;
  tone?: "light" | "dark";
}) {
  const titleColor = tone === "dark" ? "#F5F0E6" : "#3B2C24";
  const subColor = tone === "dark" ? "#D9BC85" : "#9B7950";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label="Logo du Musée des Sons Perdus"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D9BC85" />
            <stop offset="45%" stopColor="#B79552" />
            <stop offset="100%" stopColor="#8C6B33" />
          </linearGradient>
          <linearGradient id="logo-deep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5A4433" />
            <stop offset="100%" stopColor="#3B2C24" />
          </linearGradient>
        </defs>

        {/* Médaillon extérieur */}
        <circle cx="32" cy="32" r="30" fill="url(#logo-deep)" />
        <circle
          cx="32"
          cy="32"
          r="30"
          fill="none"
          stroke="url(#logo-gold)"
          strokeWidth="2"
        />
        <circle
          cx="32"
          cy="32"
          r="25"
          fill="none"
          stroke="url(#logo-gold)"
          strokeWidth="0.75"
          opacity="0.6"
        />

        {/* Disque : sillons concentriques */}
        <circle cx="32" cy="32" r="19" fill="#2E221B" />
        <circle cx="32" cy="32" r="19" fill="none" stroke="url(#logo-gold)" strokeWidth="0.6" opacity="0.5" />
        <circle cx="32" cy="32" r="15" fill="none" stroke="url(#logo-gold)" strokeWidth="0.5" opacity="0.4" />
        <circle cx="32" cy="32" r="11" fill="none" stroke="url(#logo-gold)" strokeWidth="0.5" opacity="0.35" />

        {/* Étiquette centrale */}
        <circle cx="32" cy="32" r="6.5" fill="url(#logo-gold)" />
        <circle cx="32" cy="32" r="1.6" fill="#3B2C24" />

        {/* Onde sonore qui s'échappe du disque */}
        <path
          d="M46 20 Q54 26 54 34 Q54 42 46 46"
          fill="none"
          stroke="url(#logo-gold)"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M49 15 Q60 24 60 34 Q60 44 49 51"
          fill="none"
          stroke="url(#logo-gold)"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>

      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className="font-display text-lg"
            style={{ color: titleColor }}
          >
            Musée des Sons Perdus
          </span>
          <span
            className="eyebrow mt-1 text-[9px]"
            style={{ color: subColor }}
          >
            Collection sonore
          </span>
        </span>
      )}
    </span>
  );
}