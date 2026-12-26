import { useState } from "react";
import type { PageId } from "@/App";
import { ARTIFACTS } from "@/data/collection";
import { PHOTOS, VIDEOS } from "@/data/media";
import { PhotoFrame } from "@/components/PhotoFrame";
import { VideoPlayer } from "@/components/VideoPlayer";

const C = {
  paper: "#E8DCC4",
  paperLight: "#F3EBDD",
  ink: "#30231E",
  brown: "#493326",
  brownDark: "#241419",
  gold: "#B79552",
  goldLight: "#D8BD83",
  muted: "#806D5B",
  burgundy: "#35151D",
  mahogany: "#725044",
  border: "#C9B58E",
};

export function Home({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  const featured = ARTIFACTS.slice(0, 4);
  const heroVideo = VIDEOS[0];
  const galleryPhotos = PHOTOS.slice(0, 4);

  return (
    <div style={{ backgroundColor: C.paper, color: C.ink }}>
      {/* ============ HERO ============ */}
      <section
        className="relative flex min-h-[620px] items-center justify-center overflow-hidden text-center"
        style={{
          backgroundColor: C.burgundy,
          backgroundImage: `linear-gradient(rgba(36,12,19,.48), rgba(36,12,19,.48)), radial-gradient(circle at 30% 30%, ${C.mahogany}, ${C.burgundy} 55%, ${C.brownDark})`,
          borderBottom: `5px solid ${C.gold}`,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{ background: "rgba(36,12,19,.35)" }}
        />
        <div className="relative z-[2] px-6 py-14">
          <p
            className="mb-5 text-[11px] font-semibold uppercase"
            style={{ color: C.goldLight, letterSpacing: "3px" }}
          >
            Musée virtuel · Collection permanente
          </p>
          <h1
            className="font-serif font-semibold leading-[0.98]"
            style={{
              fontSize: "clamp(48px, 7vw, 86px)",
              color: C.paperLight,
              textShadow: "0 3px 8px rgba(0,0,0,.9), 0 0 25px rgba(0,0,0,.5)",
            }}
          >
            Le Musée des
            <br />
            Sons Disparus
          </h1>
          <p
            className="mx-auto mt-7 max-w-2xl font-serif leading-snug"
            style={{
              fontSize: "26px",
              color: "#F4E8D5",
              textShadow: "0 2px 8px rgba(0,0,0,.9)",
            }}
          >
            « Ce que nous n'entendons plus, nous pouvons encore l'écouter. »
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate("voyage")}
              className="border px-6 py-3.5 text-[11px] font-bold uppercase transition-all hover:-translate-y-1"
              style={{
                backgroundColor: C.gold,
                color: C.burgundy,
                borderColor: C.goldLight,
                letterSpacing: "1.5px",
              }}
            >
              Franchir le seuil
            </button>
            <button
              onClick={() => onNavigate("listening")}
              className="border px-6 py-3.5 text-[11px] uppercase transition-all hover:-translate-y-1"
              style={{
                borderColor: C.gold,
                color: C.goldLight,
                letterSpacing: "1.5px",
              }}
            >
              Chambre d'écoute
            </button>
          </div>
        </div>
        <p
          className="absolute bottom-6 left-0 right-0 z-[2] text-[10px] uppercase"
          style={{
            color: C.goldLight,
            letterSpacing: "3px",
            textShadow: "0 2px 6px rgba(0,0,0,.9)",
          }}
        >
          Une traversée interactive à travers la mémoire sonore de l'humanité
        </p>
      </section>

      {/* ============ INTRODUCTION ============ */}
      <section
        className="px-6 py-24"
        style={{
          backgroundColor: C.paperLight,
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="text-[11px] font-semibold uppercase"
            style={{ color: C.mahogany, letterSpacing: "3px" }}
          >
            Notre mission
          </p>
          <h2
            className="mt-5 font-serif font-semibold"
            style={{ fontSize: "clamp(36px, 5vw, 54px)", color: C.burgundy }}
          >
            Conserver ce qui ne se répète plus
          </h2>
          <p className="mt-5 text-2xl" style={{ color: C.gold }}>
            ✦
          </p>
          <p
            className="mx-auto mt-8 max-w-2xl font-serif leading-relaxed"
            style={{ fontSize: "23px", color: C.muted }}
          >
            Chaque objet de cette collection porte un son. Un timbre, un
            cliquetis, un souffle. En les réunissant, nous ne conservons pas
            seulement des machines : nous préservons une manière d'habiter le
            monde, faite de gestes lents et d'écoutes attentives.
          </p>
        </div>
      </section>

      {/* ============ FILM D'OUVERTURE ============ */}
      <section className="px-6 py-24" style={{ backgroundColor: C.paper }}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="text-[11px] font-semibold uppercase"
              style={{ color: C.mahogany, letterSpacing: "3px" }}
            >
              Film d'ouverture
            </p>
            <h2
              className="mt-5 font-serif font-semibold leading-tight"
              style={{ fontSize: "clamp(34px, 4.5vw, 48px)", color: C.burgundy }}
            >
              La traversée du seuil
            </h2>
            <p
              className="mt-6 font-serif leading-relaxed"
              style={{ fontSize: "20px", color: C.muted }}
            >
              Avant d'entrer, prenez un instant. Regardez la lumière glisser sur
              les vitrines, écoutez le silence des salles. Le musée s'éveille.
            </p>
            <button
              onClick={() => onNavigate("voyage")}
              className="mt-8 border px-6 py-3 text-[11px] font-bold uppercase transition-all hover:-translate-y-1"
              style={{
                backgroundColor: C.burgundy,
                color: C.paperLight,
                borderColor: C.burgundy,
                letterSpacing: "1.5px",
              }}
            >
              Entrer dans les salles →
            </button>
          </div>
          <div className="lg:col-span-7">
            <VideoPlayer video={heroVideo} />
          </div>
        </div>
      </section>

      {/* ============ GALERIE PHOTOGRAPHIQUE ============ */}
      <section
        className="px-6 py-24"
        style={{
          backgroundColor: C.paperLight,
          borderTop: `1px solid ${C.border}`,
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="text-[11px] font-semibold uppercase"
                style={{ color: C.mahogany, letterSpacing: "3px" }}
              >
                Galerie photographique
              </p>
              <h2
                className="mt-5 font-serif font-semibold"
                style={{
                  fontSize: "clamp(34px, 4.5vw, 48px)",
                  color: C.burgundy,
                }}
              >
                Le musée en images
              </h2>
            </div>
            <button
              onClick={() => onNavigate("archives")}
              className="text-sm underline decoration-2 underline-offset-4 transition-colors"
              style={{ color: C.mahogany, textDecorationColor: C.gold }}
            >
              Voir les archives →
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-12">
            <PhotoFrame photo={galleryPhotos[0]} className="md:col-span-7" />
            <PhotoFrame photo={galleryPhotos[1]} className="md:col-span-5" />
            <PhotoFrame photo={galleryPhotos[2]} className="md:col-span-5" />
            <PhotoFrame photo={galleryPhotos[3]} className="md:col-span-7" />
          </div>
        </div>
      </section>

      {/* ============ COLLECTION ============ */}
      <section className="px-6 py-24" style={{ backgroundColor: C.paper }}>
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p
              className="text-[11px] font-semibold uppercase"
              style={{ color: C.mahogany, letterSpacing: "3px" }}
            >
              Découvertes sélectionnées
            </p>
            <h2
              className="mt-5 font-serif font-semibold"
              style={{ fontSize: "clamp(36px, 5vw, 54px)", color: C.burgundy }}
            >
              Quatre pièces à ne pas manquer
            </h2>
            <p className="mt-4 text-sm" style={{ color: C.muted }}>
              Un aperçu de la collection documentaire du musée.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((a, i) => (
              <button
                key={a.id}
                onClick={() => onNavigate("archives")}
                className="group relative overflow-hidden text-left transition-all hover:-translate-y-2"
                style={{
                  backgroundColor: C.paperLight,
                  border: `1px solid ${C.border}`,
                  boxShadow: "0 8px 25px rgba(53,21,29,.08)",
                }}
              >
                <span
                  className="absolute left-0 right-0 top-0 z-[1] h-[3px]"
                  style={{ backgroundColor: C.gold }}
                />
                <div
                  className="flex h-52 items-center justify-center"
                  style={{
                    backgroundColor: C.border,
                    backgroundImage: `radial-gradient(circle at 40% 40%, ${a.hue}55, transparent 65%)`,
                  }}
                >
                  <span
                    className="font-serif text-6xl transition-transform group-hover:scale-110"
                    style={{ color: C.burgundy }}
                  >
                    ♪
                  </span>
                </div>
                <div className="p-6">
                  <p
                    className="text-[11px] font-bold uppercase"
                    style={{ color: C.gold, letterSpacing: "2px" }}
                  >
                    N° {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3
                    className="my-2.5 font-serif"
                    style={{ fontSize: "26px", color: C.burgundy }}
                  >
                    {a.name}
                  </h3>
                  <p className="mb-4 text-xs" style={{ color: C.muted }}>
                    {a.year} · {a.category}
                  </p>
                  <span
                    className="text-[11px] font-bold uppercase transition-colors group-hover:text-[#B79552]"
                    style={{ color: C.mahogany, letterSpacing: "1px" }}
                  >
                    Ouvrir la fiche →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LE SON MYSTÈRE ============ */}
      <MysterySection onNavigate={onNavigate} />

      {/* ============ ACCÈS AUX EXPÉRIENCES ============ */}
      <section className="px-6 py-24" style={{ backgroundColor: C.paperLight }}>
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p
              className="text-[11px] font-semibold uppercase"
              style={{ color: C.mahogany, letterSpacing: "3px" }}
            >
              Les expériences du musée
            </p>
            <h2
              className="mt-5 font-serif font-semibold"
              style={{ fontSize: "clamp(36px, 5vw, 54px)", color: C.burgundy }}
            >
              Choisissez votre parcours
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                id: "voyage" as PageId,
                t: "Les Salles de la Mémoire",
                d: "Explorez le plan du musée et traversez six univers sonores.",
                n: "I",
              },
              {
                id: "archives" as PageId,
                t: "Les Objets Retrouvés",
                d: "Consultez les fiches documentaires de la collection.",
                n: "II",
              },
              {
                id: "timeline" as PageId,
                t: "Le Temps du Son",
                d: "Suivez 150 ans d'innovations sur une frise interactive.",
                n: "III",
              },
              {
                id: "listening" as PageId,
                t: "La Chambre d'Écoute",
                d: "Écoutez et visualisez les sons conservés.",
                n: "IV",
              },
            ].map((e) => (
              <button
                key={e.id}
                onClick={() => onNavigate(e.id)}
                className="group flex items-center gap-6 p-7 text-left transition-all hover:-translate-y-1"
                style={{
                  backgroundColor: C.paper,
                  border: `1px solid ${C.border}`,
                  boxShadow: "0 8px 25px rgba(53,21,29,.06)",
                }}
              >
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-serif text-xl"
                  style={{
                    border: `1px solid ${C.gold}`,
                    color: C.burgundy,
                    backgroundColor: `${C.gold}1a`,
                  }}
                >
                  {e.n}
                </span>
                <span className="flex-1">
                  <span
                    className="block font-serif text-2xl"
                    style={{ color: C.burgundy }}
                  >
                    {e.t}
                  </span>
                  <span
                    className="mt-1 block text-sm"
                    style={{ color: C.muted }}
                  >
                    {e.d}
                  </span>
                </span>
                <span
                  className="text-xl transition-transform group-hover:translate-x-1"
                  style={{ color: C.gold }}
                >
                  →
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================================
   LE SON MYSTÈRE — mini-jeu d'écoute
   ========================================= */

const MYSTERY = [
  {
    clue: "Un timbre double, mécanique, qui résonnait dans les couloirs des foyers.",
    answer: "Téléphone à cadran",
    options: ["Téléphone à cadran", "Machine à écrire", "Radio ancienne"],
  },
  {
    clue: "Un cliquetis rapide, suivi d'un carillon à la fin de chaque ligne.",
    answer: "Machine à écrire",
    options: ["Gramophone", "Machine à écrire", "Horloge mécanique"],
  },
  {
    clue: "Un souffle continu, une aiguille qui suit un sillon, une voix amplifiée.",
    answer: "Gramophone",
    options: ["Tourne-disque", "Gramophone", "Magnétophone à cassette"],
  },
  {
    clue: "Un ronronnement grave et régulier, dans l'obscurité d'une cabine.",
    answer: "Projecteur de cinéma",
    options: ["Projecteur de cinéma", "Radio ancienne", "Horloge mécanique"],
  },
];

function MysterySection({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const current = MYSTERY[step];
  const progress = ((step + (picked ? 1 : 0)) / MYSTERY.length) * 100;

  const choose = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === current.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (step + 1 >= MYSTERY.length) {
      setDone(true);
      return;
    }
    setStep((s) => s + 1);
    setPicked(null);
  };

  const restart = () => {
    setStep(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  return (
    <section
      className="relative overflow-hidden px-6 py-28 text-center"
      style={{
        color: C.paperLight,
        background: `radial-gradient(ellipse at center, #55352F 0%, ${C.burgundy} 48%, ${C.brownDark} 100%)`,
        borderTop: `3px solid ${C.gold}`,
        borderBottom: `3px solid ${C.gold}`,
      }}
    >
      <span
        className="pointer-events-none absolute -left-14 top-5 select-none"
        style={{ color: "rgba(216,189,131,.13)", fontSize: "220px" }}
      >
        ✦
      </span>
      <span
        className="pointer-events-none absolute -right-14 bottom-0 select-none"
        style={{ color: "rgba(216,189,131,.13)", fontSize: "220px" }}
      >
        ✦
      </span>

      <div className="relative z-10 mx-auto max-w-3xl">
        <p
          className="text-[11px] font-semibold uppercase"
          style={{ color: C.goldLight, letterSpacing: "3px" }}
        >
          Jeu d'écoute
        </p>
        <h2
          className="mt-5 font-serif font-semibold"
          style={{ fontSize: "clamp(43px, 6vw, 65px)", color: C.paperLight }}
        >
          Le Son Mystère
        </h2>
        <p className="mt-4 text-2xl" style={{ color: C.gold }}>
          ✦
        </p>
        <p
          className="mx-auto mt-6 max-w-2xl font-serif leading-relaxed"
          style={{ fontSize: "21px", color: "#D8C8B1" }}
        >
          Reconnaîtrez-vous ces sons disparus ? Lisez l'indice, choisissez
          l'objet, et découvrez si votre oreille se souvient.
        </p>

        {/* Progression */}
        <div className="mx-auto mt-12 max-w-xl text-left">
          <div
            className="mb-3 flex items-center justify-between text-[10px] font-bold uppercase"
            style={{ color: C.goldLight, letterSpacing: "1.8px" }}
          >
            <span>
              Étape {Math.min(step + 1, MYSTERY.length)} / {MYSTERY.length}
            </span>
            <span>Score {score}</span>
          </div>
          <div
            className="h-[5px] w-full overflow-hidden rounded-full"
            style={{ backgroundColor: "rgba(243,235,221,.17)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%`, backgroundColor: C.goldLight }}
            />
          </div>
        </div>

        {/* Zone du jeu */}
        <div className="mx-auto mt-10 max-w-2xl">
          {!done ? (
            <>
              <div
                className="mx-auto mt-6 h-44 w-44 rounded-full p-3"
                style={{
                  background:
                    "repeating-radial-gradient(circle, #171315 0px, #292326 2px, #171315 4px, #393033 5px)",
                  boxShadow: `0 15px 35px rgba(0,0,0,.45), 0 0 0 2px ${C.gold}`,
                  animation: "recordSpin 12s linear infinite",
                  animationPlayState: picked ? "running" : "paused",
                }}
              >
                <div
                  className="flex h-full w-full items-center justify-center rounded-full"
                  style={{ backgroundColor: C.burgundy }}
                >
                  <span
                    className="font-serif text-3xl"
                    style={{ color: C.goldLight }}
                  >
                    ♪
                  </span>
                </div>
              </div>

              <p
                className="mx-auto mt-8 max-w-xl font-serif italic leading-relaxed"
                style={{ fontSize: "22px", color: "#EADCC4" }}
              >
                « {current.clue} »
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {current.options.map((opt) => {
                  const isAnswer = opt === current.answer;
                  const isPicked = picked === opt;
                  const revealed = picked !== null;
                  let bg = "transparent";
                  let border = C.gold;
                  let color = C.paperLight;
                  if (revealed && isAnswer) {
                    bg = C.goldLight;
                    color = C.burgundy;
                    border = C.goldLight;
                  } else if (revealed && isPicked && !isAnswer) {
                    bg = "#7a2b34";
                    border = "#7a2b34";
                  }
                  return (
                    <button
                      key={opt}
                      onClick={() => choose(opt)}
                      disabled={revealed}
                      className="border px-4 py-3.5 text-[11px] font-semibold uppercase transition-all hover:-translate-y-1 disabled:hover:translate-y-0"
                      style={{
                        backgroundColor: bg,
                        borderColor: border,
                        color,
                        letterSpacing: "1px",
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {picked && (
                <div className="mt-8">
                  <p
                    className="font-serif text-lg"
                    style={{ color: C.goldLight }}
                  >
                    {picked === current.answer
                      ? "✦ Votre oreille se souvient."
                      : `✦ Le son appartenait au ${current.answer}.`}
                  </p>
                  <button
                    onClick={next}
                    className="mt-5 border px-6 py-3 text-[11px] font-bold uppercase transition-all hover:-translate-y-1"
                    style={{
                      backgroundColor: C.gold,
                      color: C.burgundy,
                      borderColor: C.goldLight,
                      letterSpacing: "1.5px",
                    }}
                  >
                    {step + 1 >= MYSTERY.length
                      ? "Voir le résultat"
                      : "Son suivant"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="mt-8">
              <p
                className="font-serif"
                style={{
                  fontSize: "clamp(40px, 6vw, 60px)",
                  color: C.goldLight,
                }}
              >
                {score} / {MYSTERY.length}
              </p>
              <p
                className="mt-4 font-serif text-xl"
                style={{ color: "#EADCC4" }}
              >
                {score === MYSTERY.length
                  ? "Une mémoire sonore intacte."
                  : score >= 2
                  ? "Une belle oreille, encore quelques souvenirs à raviver."
                  : "Ces sons méritent une seconde écoute."}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={restart}
                  className="border px-6 py-3 text-[11px] uppercase transition-all hover:-translate-y-1"
                  style={{
                    borderColor: C.gold,
                    color: C.goldLight,
                    letterSpacing: "1.5px",
                  }}
                >
                  Rejouer
                </button>
                <button
                  onClick={() => onNavigate("listening")}
                  className="border px-6 py-3 text-[11px] font-bold uppercase transition-all hover:-translate-y-1"
                  style={{
                    backgroundColor: C.gold,
                    color: C.burgundy,
                    borderColor: C.goldLight,
                    letterSpacing: "1.5px",
                  }}
                >
                  Écouter les vrais sons
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`@keyframes recordSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}