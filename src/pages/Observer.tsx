import { useEffect, useState } from "react";
import { VinylDisc } from "@/components/VinylDisc";
import { Object3D } from "@/components/Object3D";
import { OBJECT_SOUNDS, playTone } from "@/lib/audio";

const OBJECTS = [
  { id: "telephone", name: "Téléphone à cadran", year: "1920", color: "#B79552" },
  { id: "machine", name: "Machine à écrire", year: "1910", color: "#8a6f3a" },
  { id: "radio", name: "Radio ancienne", year: "1935", color: "#a8843f" },
  { id: "gramophone", name: "Gramophone", year: "1901", color: "#B79552" },
  { id: "tournedisque", name: "Tourne-disque", year: "1955", color: "#9c7a3c" },
  { id: "cassette", name: "Magnétophone à cassette", year: "1963", color: "#B79552" },
  { id: "horloge", name: "Horloge mécanique", year: "1890", color: "#8a6f3a" },
  { id: "projecteur", name: "Projecteur de cinéma", year: "1932", color: "#B79552" },
];

const QUIZ = [
  { clue: "Une sonnerie à deux tons, dans un couloir.", answer: "Téléphone à cadran", options: ["Téléphone à cadran", "Machine à écrire", "Radio ancienne"], sound: "telephone" },
  { clue: "Un cliquetis rapide, puis un carillon.", answer: "Machine à écrire", options: ["Gramophone", "Machine à écrire", "Horloge mécanique"], sound: "machine" },
  { clue: "Un grésillement continu, une voix lointaine.", answer: "Radio ancienne", options: ["Radio ancienne", "Tourne-disque", "Projecteur de cinéma"], sound: "radio" },
  { clue: "Un souffle grave, une aiguille posée sur un sillon.", answer: "Gramophone", options: ["Magnétophone à cassette", "Gramophone", "Horloge mécanique"], sound: "gramophone" },
];

export function Observer() {
  const [title, setTitle] = useState("");
  const fullTitle = "Le Musée des Sons Disparus";

  // Titre lettre par lettre
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTitle(fullTitle.slice(0, i));
      if (i >= fullTitle.length) clearInterval(id);
    }, 70);
    return () => clearInterval(id);
  }, []);

  // Quiz
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = QUIZ[step];

  const choose = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (step + 1 >= QUIZ.length) setDone(true);
    else {
      setStep((s) => s + 1);
      setPicked(null);
    }
  };
  const restart = () => {
    setStep(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  return (
    <div>
      {/* ===== OUVERTURE ===== */}
      <section className="relative overflow-hidden bg-[#35151D] px-5 py-20 text-center text-[#F3EBDD]">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(183,149,82,.08) 0 1px, transparent 1px 4px)",
          }}
        />
        <div className="relative z-10">
          <VinylDisc />
          <h1 className="mt-10 font-serif text-4xl leading-tight md:text-6xl">
            {title}
            <span className="animate-pulse text-[#B79552]">|</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#F3EBDD]/80 md:text-lg">
            Une collection virtuelle d'objets sonores disparus. Faites-les
            tourner, écoutez-les, reconnaissez-les.
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.4em] text-[#B79552]">
            Salle I · Observer
          </p>
        </div>
      </section>

      {/* ===== COLLECTION 3D ===== */}
      <section className="bg-[#F3EBDD] px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
              La collection
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#35151D] md:text-4xl">
              Huit objets à faire tourner
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#35151D]/70">
              Glissez la souris sur un objet pour le faire tourner. Cliquez sur
              « Écouter » pour entendre son son caractéristique, synthétisé en
              direct.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OBJECTS.map((o) => (
              <article
                key={o.id}
                className="flex flex-col items-center rounded-2xl border border-[#B79552]/40 bg-[#F3EBDD] p-5 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="flex h-40 items-center justify-center">
                  <Object3D kind={o.id} color={o.color} size={130} />
                </div>
                <h3 className="mt-3 text-center font-serif text-lg text-[#35151D]">
                  {o.name}
                </h3>
                <p className="text-xs uppercase tracking-widest text-[#B79552]">
                  {o.year}
                </p>
                <button
                  onClick={() => OBJECT_SOUNDS[o.id]?.()}
                  className="mt-4 rounded-full bg-[#35151D] px-5 py-2 text-xs uppercase tracking-widest text-[#F3EBDD] transition-colors hover:bg-[#B79552] hover:text-[#35151D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                >
                  ▶ Écouter
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== QUIZ ===== */}
      <section className="bg-[#35151D] px-5 py-16 text-[#F3EBDD]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
            Jeu d'écoute
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl">Le son mystère</h2>
          <p className="mt-3 text-sm text-[#F3EBDD]/70">
            Écoutez, puis choisissez la bonne réponse parmi trois.
          </p>

          {!done ? (
            <div className="mt-10">
              <p className="text-xs uppercase tracking-widest text-[#B79552]">
                Étape {step + 1} / {QUIZ.length} · Score {score}
              </p>

              <button
                onClick={() => OBJECT_SOUNDS[q.sound]?.()}
                className="mx-auto mt-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#B79552] text-3xl text-[#B79552] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                aria-label="Écouter l'indice sonore"
              >
                ♪
              </button>
              <p className="mt-4 font-serif text-xl italic text-[#F3EBDD]/90">
                « {q.clue} »
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {q.options.map((opt) => {
                  const revealed = picked !== null;
                  const isAnswer = opt === q.answer;
                  const isPicked = picked === opt;
                  let cls =
                    "rounded-xl border px-4 py-3 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552] ";
                  if (!revealed)
                    cls += "border-[#B79552]/60 hover:bg-[#B79552]/20";
                  else if (isAnswer)
                    cls += "border-[#B79552] bg-[#B79552] text-[#35151D]";
                  else if (isPicked)
                    cls += "border-red-400 bg-red-900/40 text-red-200";
                  else cls += "border-[#B79552]/30 text-[#F3EBDD]/50";
                  return (
                    <button key={opt} onClick={() => choose(opt)} disabled={revealed} className={cls}>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {picked && (
                <div className="mt-8">
                  <p className="font-serif text-lg text-[#B79552]">
                    {picked === q.answer
                      ? "✦ Votre oreille se souvient."
                      : `✦ C'était le ${q.answer}.`}
                  </p>
                  <button
                    onClick={next}
                    className="mt-5 rounded-full bg-[#B79552] px-6 py-3 text-xs uppercase tracking-widest text-[#35151D] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3EBDD]"
                  >
                    {step + 1 >= QUIZ.length ? "Voir le résultat" : "Son suivant"}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-10">
              <p className="font-serif text-6xl text-[#B79552]">
                {score} / {QUIZ.length}
              </p>
              <p className="mt-4 font-serif text-xl">
                {score === QUIZ.length
                  ? "Une mémoire sonore intacte."
                  : score >= 2
                  ? "Une belle oreille, encore quelques souvenirs à raviver."
                  : "Ces sons méritent une seconde écoute."}
              </p>
              <button
                onClick={restart}
                className="mt-8 rounded-full border border-[#B79552] px-6 py-3 text-xs uppercase tracking-widest text-[#B79552] transition-colors hover:bg-[#B79552] hover:text-[#35151D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
              >
                Rejouer
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}