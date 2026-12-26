import { useEffect, useRef, useState } from "react";
import { playTone } from "@/lib/audio";

const INVENTIONS = [
  { year: "1877", title: "Le phonographe", text: "Edison grave la voix humaine sur un cylindre d'étain. Pour la première fois, un son peut être conservé et réécouté.", schema: "cylindre" },
  { year: "1887", title: "Le gramophone", text: "Berliner remplace le cylindre par un disque plat : plus facile à dupliquer, il ouvre la voie à l'industrie du disque.", schema: "disque" },
  { year: "1948", title: "Le vinyle 33 tours", text: "Le microsillon permet d'écouter une symphonie entière sans changer de face. L'album devient un objet culturel.", schema: "sillon" },
  { year: "1963", title: "La cassette", text: "La bande magnétique compacte rend l'enregistrement personnel possible. On compile ses propres musiques.", schema: "bande" },
  { year: "1979", title: "Le Walkman", text: "La musique quitte le salon et se glisse dans la poche. Chacun écoute son propre monde en marchant.", schema: "casque" },
  { year: "1982", title: "Le CD", text: "Le laser lit une surface numérique. Le son devient données, sans usure ni craquement.", schema: "laser" },
  { year: "1993", title: "Le MP3", text: "La compression réduit un morceau à quelques mégaoctets. La musique circule sur les réseaux.", schema: "onde" },
  { year: "2001", title: "L'iPod", text: "Mille chansons dans une poche. Le disque dur remplace le support, la bibliothèque devient numérique.", schema: "poche" },
];

/** Schéma SVG animé, différent pour chaque invention. */
function Schema({ kind }: { kind: string }) {
  const stroke = "#B79552";
  const fill = "#35151D";
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28" role="img" aria-label={`Schéma ${kind}`}>
      <rect x="0" y="0" width="120" height="120" fill={fill} rx="8" />
      {kind === "cylindre" && (
        <>
          <ellipse cx="60" cy="30" rx="30" ry="10" fill="none" stroke={stroke} strokeWidth="2" />
          <rect x="30" y="30" width="60" height="60" fill="none" stroke={stroke} strokeWidth="2" />
          <ellipse cx="60" cy="90" rx="30" ry="10" fill="none" stroke={stroke} strokeWidth="2" />
          <line x1="60" y1="30" x2="60" y2="90" stroke={stroke} strokeWidth="1" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" from="0" to="12" dur="1s" repeatCount="indefinite" />
          </line>
        </>
      )}
      {kind === "disque" && (
        <>
          <circle cx="60" cy="60" r="40" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="60" cy="60" r="25" fill="none" stroke={stroke} strokeWidth="1" />
          <circle cx="60" cy="60" r="8" fill={stroke} />
          <line x1="60" y1="60" x2="95" y2="35" stroke={stroke} strokeWidth="2">
            <animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur="4s" repeatCount="indefinite" />
          </line>
        </>
      )}
      {kind === "sillon" && (
        <>
          {Array.from({ length: 6 }).map((_, i) => (
            <circle key={i} cx="60" cy="60" r={10 + i * 6} fill="none" stroke={stroke} strokeWidth="1" opacity={0.7 - i * 0.08} />
          ))}
          <circle cx="60" cy="60" r="4" fill={stroke} />
        </>
      )}
      {kind === "bande" && (
        <>
          <rect x="20" y="40" width="80" height="40" rx="4" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="40" cy="60" r="10" fill="none" stroke={stroke} strokeWidth="2">
            <animateTransform attributeName="transform" type="rotate" from="0 40 60" to="360 40 60" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="80" cy="60" r="10" fill="none" stroke={stroke} strokeWidth="2">
            <animateTransform attributeName="transform" type="rotate" from="0 80 60" to="360 80 60" dur="2s" repeatCount="indefinite" />
          </circle>
        </>
      )}
      {kind === "casque" && (
        <>
          <path d="M30 70 Q30 30 60 30 Q90 30 90 70" fill="none" stroke={stroke} strokeWidth="3" />
          <rect x="22" y="65" width="16" height="25" rx="4" fill={stroke} />
          <rect x="82" y="65" width="16" height="25" rx="4" fill={stroke} />
        </>
      )}
      {kind === "laser" && (
        <>
          <circle cx="60" cy="60" r="40" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="60" cy="60" r="6" fill={stroke} />
          <line x1="60" y1="60" x2="60" y2="20" stroke="#ff6b6b" strokeWidth="2">
            <animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur="3s" repeatCount="indefinite" />
          </line>
        </>
      )}
      {kind === "onde" && (
        <>
          <path d="M10 60 Q30 20 50 60 T90 60 T130 60" fill="none" stroke={stroke} strokeWidth="2">
            <animate attributeName="d" dur="2s" repeatCount="indefinite"
              values="M10 60 Q30 20 50 60 T90 60 T130 60;M10 60 Q30 100 50 60 T90 60 T130 60;M10 60 Q30 20 50 60 T90 60 T130 60" />
          </path>
        </>
      )}
      {kind === "poche" && (
        <>
          <rect x="35" y="25" width="50" height="70" rx="8" fill="none" stroke={stroke} strokeWidth="2" />
          <rect x="45" y="35" width="30" height="25" rx="2" fill={stroke} opacity="0.5" />
          <circle cx="60" cy="78" r="6" fill="none" stroke={stroke} strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

export function Comprendre() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.7 && r.bottom > vh * 0.3) setActive(i);
      });
      const doc = document.documentElement;
      const total = doc.scrollHeight - vh;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const narrate = (text: string) => {
    if (!("speechSynthesis" in window)) {
      playTone(440, 0.3);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "fr-FR";
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  };

  const scrollTo = (i: number) =>
    itemRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div className="bg-[#F3EBDD]">
      {/* ===== EN-TÊTE ===== */}
      <section className="relative overflow-hidden bg-[#35151D] px-5 py-20 text-center text-[#F3EBDD]">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 50%, #B79552 0%, transparent 60%)",
          }}
        />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.4em] text-[#B79552]">
            Salle II · Comprendre
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
            Le Temps du Son
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#F3EBDD]/80">
            Huit inventions qui ont transformé notre manière d'écouter. Faites
            défiler : la ligne du temps se dessine sous vos yeux.
          </p>
        </div>
      </section>

      {/* ===== FRISE ===== */}
      <section className="relative mx-auto max-w-5xl px-5 py-16">
        {/* Barre de progression */}
        <div className="sticky top-20 z-30 mx-auto mb-10 flex max-w-md items-center gap-4 rounded-full border border-[#B79552]/40 bg-[#F3EBDD]/95 px-5 py-3 backdrop-blur">
          <span className="text-xs uppercase tracking-widest text-[#35151D]/70">
            {INVENTIONS[active].year}
          </span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#B79552]/20">
            <div
              className="h-full bg-[#B79552] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-[#35151D]/70">
            {active + 1}/{INVENTIONS.length}
          </span>
        </div>

        {/* Ligne verticale SVG */}
        <div className="relative">
          <svg
            className="absolute left-6 top-0 h-full w-4 md:left-1/2 md:-translate-x-1/2"
            preserveAspectRatio="none"
            viewBox="0 0 4 100"
            aria-hidden
          >
            <line x1="2" y1="0" x2="2" y2="100" stroke="#B79552" strokeWidth="0.5" strokeOpacity="0.3" />
          </svg>

          <div className="space-y-16">
            {INVENTIONS.map((inv, i) => {
              const isEven = i % 2 === 0;
              const isActive = i === active;
              return (
                <div
                  key={inv.year}
                  ref={(el) => { itemRefs.current[i] = el; }}
                  className={
                    "relative flex flex-col gap-5 md:flex-row md:items-center " +
                    (isEven ? "" : "md:flex-row-reverse")
                  }
                >
                  {/* Contenu */}
                  <div className="ml-16 flex-1 md:ml-0">
                    <div
                      className={
                        "rounded-2xl border bg-[#F3EBDD] p-6 shadow-sm transition-all " +
                        (isActive
                          ? "border-[#B79552] shadow-lg"
                          : "border-[#B79552]/30")
                      }
                    >
                      <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
                        {inv.year}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl text-[#35151D]">
                        {inv.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#35151D]/75">
                        {inv.text}
                      </p>
                      <button
                        onClick={() => narrate(`${inv.year}. ${inv.title}. ${inv.text}`)}
                        className="mt-4 rounded-full border border-[#B79552] px-4 py-2 text-xs uppercase tracking-widest text-[#35151D] transition-colors hover:bg-[#B79552] hover:text-[#F3EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                      >
                        🔊 Écouter le récit
                      </button>
                    </div>
                  </div>

                  {/* Point central */}
                  <button
                    onClick={() => scrollTo(i)}
                    aria-label={`Aller à ${inv.year}`}
                    className={
                      "absolute left-6 top-6 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 transition-all md:left-1/2 md:top-1/2 md:-translate-y-1/2 " +
                      (isActive
                        ? "border-[#B79552] bg-[#35151D] text-[#B79552]"
                        : "border-[#B79552]/50 bg-[#F3EBDD] text-[#35151D]")
                    }
                  >
                    <span className="font-serif text-xs">{inv.year.slice(2)}</span>
                  </button>

                  {/* Schéma */}
                  <div className="ml-16 flex-1 md:ml-0 md:flex md:justify-center">
                    <Schema kind={inv.schema} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}