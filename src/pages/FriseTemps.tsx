import { useEffect, useRef, useState } from "react";
import { Ornement } from "@/components/Ornement";
import { PhotoFrame } from "@/components/PhotoFrame";
import { getCtx, playTone, playNoise } from "@/lib/audio";

interface Etape {
  annee: string;
  titre: string;
  evenement: string;
  innovation: string;
  consequence: string;
  photo: string;
  son: () => void;
}

const ETAPES: Etape[] = [
  {
    annee: "1877",
    titre: "Le phonographe",
    evenement:
      "Thomas Edison met au point le premier appareil capable de graver et de restituer la voix humaine sur un cylindre de cire.",
    innovation: "Le sillon gravé dans la cire conserve la vibration de la voix.",
    consequence:
      "Pour la première fois, un son peut survivre à l'instant où il a été prononcé.",
    photo: "phonographe",
    son: () => {
      playNoise(0.8, 800, 0.06);
      playTone(196, 1.0, "triangle", 0.12);
    },
  },
  {
    annee: "1887",
    titre: "Le gramophone",
    evenement:
      "Emile Berliner remplace le cylindre par un disque plat, plus facile à reproduire en série.",
    innovation: "Le disque plat permet la fabrication industrielle de copies.",
    consequence:
      "La musique enregistrée devient un objet que l'on peut acheter et collectionner.",
    photo: "gramophone",
    son: () => {
      playTone(262, 1.2, "triangle", 0.12);
      playNoise(0.6, 600, 0.05);
    },
  },
  {
    annee: "1948",
    titre: "Le vinyle 33 tours",
    evenement:
      "Columbia introduit le disque microsillon, plus fin, plus long, plus fidèle.",
    innovation: "Le sillon resserré offre jusqu'à 25 minutes par face.",
    consequence: "L'album devient une œuvre complète, pensée comme un tout.",
    photo: "tourne-disque",
    son: () => {
      playNoise(1.0, 500, 0.05);
      playTone(330, 1.5, "sine", 0.1);
    },
  },
  {
    annee: "1963",
    titre: "La cassette audio",
    evenement:
      "Philips présente la cassette compacte, un support minuscule et robuste.",
    innovation: "Deux bobines enfermées dans un boîtier plastique.",
    consequence: "Chacun peut enregistrer et échanger sa propre musique.",
    photo: "cassette",
    son: () => {
      playNoise(1.2, 2000, 0.06);
      playTone(440, 0.8, "sine", 0.08);
    },
  },
  {
    annee: "1979",
    titre: "Le Walkman",
    evenement: "Sony lance le baladeur à cassette, la musique devient mobile.",
    innovation: "Un moteur miniature et un casque léger.",
    consequence: "On peut traverser la ville en écoutant sa propre bande-son.",
    photo: "walkman",
    son: () => {
      playTone(523, 0.4, "square", 0.1);
      playTone(659, 0.4, "square", 0.1);
    },
  },
  {
    annee: "1982",
    titre: "Le disque compact",
    evenement: "Le CD fait son apparition : lecture optique, son numérique.",
    innovation: "Un laser lit les microsillons numériques sans contact.",
    consequence: "Le son devient une suite de nombres, copiable sans perte.",
    photo: "radio-tv",
    son: () => {
      playTone(880, 0.3, "sine", 0.1);
      playTone(1046, 0.3, "sine", 0.1);
    },
  },
  {
    annee: "1993",
    titre: "Le MP3",
    evenement:
      "Le format MP3 permet de compresser la musique sans perte audible.",
    innovation: "Un algorithme supprime les fréquences inaudibles.",
    consequence: "La musique se détache du support et circule sur les réseaux.",
    photo: "walkman",
    son: () => {
      playTone(660, 0.3, "triangle", 0.1);
      playTone(990, 0.3, "triangle", 0.1);
    },
  },
  {
    annee: "2001",
    titre: "L'iPod",
    evenement:
      "Apple lance le premier baladeur à disque dur, capable de contenir mille chansons.",
    innovation: "Un disque dur miniature et une molette de navigation.",
    consequence: "Toute une discothèque tient dans une poche.",
    photo: "walkman",
    son: () => {
      playTone(784, 0.3, "sine", 0.1);
      playTone(1046, 0.5, "sine", 0.1);
    },
  },
];

export function FriseTemps() {
  const [active, setActive] = useState(0);
  const [spoken, setSpoken] = useState(false);
  const lineRef = useRef<SVGLineElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      const line = lineRef.current;
      if (!el || !line) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height;
      const visible = Math.min(total, Math.max(0, window.innerHeight - rect.top));
      const pct = Math.min(1, visible / total);
      line.style.strokeDashoffset = String(1 - pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const etape = ETAPES[active];

  const ecouterRecit = () => {
    getCtx();
    etape.son();
    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(
        `${etape.annee}. ${etape.titre}. ${etape.evenement} ${etape.innovation} ${etape.consequence}`
      );
      u.lang = "fr-FR";
      u.rate = 0.95;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      setSpoken(true);
      u.onend = () => setSpoken(false);
    }
  };

  return (
    <div className="bg-[#F5F0E6]">
      <section className="border-b border-[#B79552]/30 bg-[#EDE3D2] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <Ornement label="Salle V · La Frise du Temps" />
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-5xl leading-tight text-[#571F2B] md:text-6xl">
                Voyage à travers l'histoire
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#302721]/80">
                Huit inventions qui ont transformé notre manière d'écouter le
                monde. Sélectionnez une étape pour découvrir son contexte, son
                innovation et ses conséquences.
              </p>
            </div>
            <div className="lg:col-span-4">
              <PhotoFrame id="frise" ratio="aspect-[16/10]" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4" ref={containerRef}>
              <div className="relative pl-10">
                <svg
                  className="absolute left-4 top-0 h-full w-4"
                  viewBox="0 0 4 100"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <line x1="2" y1="0" x2="2" y2="100" stroke="#B79552" strokeWidth="0.5" opacity="0.3" />
                  <line
                    ref={lineRef}
                    x1="2"
                    y1="0"
                    x2="2"
                    y2="100"
                    stroke="#571F2B"
                    strokeWidth="0.8"
                    strokeDasharray="1"
                    strokeDashoffset="1"
                    pathLength={1}
                  />
                </svg>

                <ul className="space-y-6">
                  {ETAPES.map((e, i) => (
                    <li key={e.annee}>
                      <button
                        onClick={() => setActive(i)}
                        className={
                          "group flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552] " +
                          (active === i
                            ? "border-[#B79552] bg-[#B79552]/15 shadow-md"
                            : "border-[#B79552]/30 bg-[#F5F0E6] hover:bg-[#B79552]/10")
                        }
                      >
                        <span className="font-serif text-2xl text-[#571F2B]">
                          {e.annee}
                        </span>
                        <span className="flex-1 text-sm text-[#302721]/80">
                          {e.titre}
                        </span>
                        <span className="text-[#B79552] transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-[#B79552]/40 bg-[#EDE3D2] p-8 shadow-sm">
                <p className="text-xs uppercase tracking-[0.4em] text-[#9B7950]">
                  {etape.annee}
                </p>
                <h2 className="mt-3 font-serif text-4xl text-[#571F2B]">
                  {etape.titre}
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <PhotoFrame id={etape.photo} ratio="aspect-[4/3]" />
                  <div className="overflow-hidden rounded-xl border border-[#B79552]/40 bg-[#F5F0E6]">
                    <svg viewBox="0 0 600 200" className="h-full w-full" role="img" aria-label={`Schéma ${etape.titre}`}>
                      <rect x="0" y="0" width="600" height="200" fill="#F5F0E6" />
                      <line x1="0" y1="150" x2="600" y2="150" stroke="#B79552" strokeWidth="1" opacity="0.4" />
                      <circle cx="150" cy="100" r="40" fill="none" stroke="#571F2B" strokeWidth="2">
                        <animate attributeName="r" values="40;44;40" dur="3s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="150" cy="100" r="20" fill="#B79552" opacity="0.4" />
                      <line x1="150" y1="100" x2="150" y2="60" stroke="#571F2B" strokeWidth="2">
                        <animateTransform attributeName="transform" type="rotate" from="0 150 100" to="360 150 100" dur="6s" repeatCount="indefinite" />
                      </line>
                      <path d="M150 100 Q250 40 350 100" fill="none" stroke="#B79552" strokeWidth="2" strokeDasharray="4 4">
                        <animate attributeName="stroke-dashoffset" from="0" to="16" dur="1s" repeatCount="indefinite" />
                      </path>
                      <rect x="350" y="80" width="120" height="40" rx="6" fill="#571F2B" opacity="0.85" />
                      <text x="410" y="105" textAnchor="middle" fill="#F5F0E6" fontSize="14" fontFamily="serif">
                        {etape.annee}
                      </text>
                    </svg>
                  </div>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
                      Événement
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#302721]/85">
                      {etape.evenement}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
                      Innovation
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#302721]/85">
                      {etape.innovation}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
                      Conséquence
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#302721]/85">
                      {etape.consequence}
                    </p>
                  </div>
                </div>

                <button
                  onClick={ecouterRecit}
                  className="mt-8 rounded-full bg-[#571F2B] px-6 py-3 text-xs uppercase tracking-widest text-[#F5F0E6] transition-colors hover:bg-[#804B50] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                >
                  {spoken ? "❚❚ Lecture en cours…" : "▶ Écouter le récit"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}