import type { ReactNode } from "react";

/**
 * Éléments typographiques réutilisables du musée.
 * Titres en serif de caractère, corps en sans-serif sobre.
 */

export function TitreSalle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h1
      className={
        "font-display text-5xl leading-[1.05] text-[#571F2B] md:text-6xl lg:text-7xl " +
        className
      }
    >
      {children}
    </h1>
  );
}

export function TitreSection({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={
        "font-display text-3xl leading-tight text-[#571F2B] md:text-4xl " +
        className
      }
    >
      {children}
    </h2>
  );
}

export function SurTitre({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={
        "eyebrow text-xs text-[#9B7950] " + className
      }
    >
      {children}
    </p>
  );
}

export function Citation({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <blockquote
      className={
        "font-serif text-xl italic leading-relaxed text-[#804B50] " + className
      }
    >
      {children}
    </blockquote>
  );
}

export function Corps({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={
        "font-sans text-base leading-relaxed text-[#302721]/80 " + className
      }
    >
      {children}
    </p>
  );
}