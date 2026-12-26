import { useEffect, useRef, useState } from "react";
import { Ornement } from "@/components/Ornement";
import { PhotoFrame } from "@/components/PhotoFrame";
import { getCtx, playNoise, playTone, playSequence } from "@/lib/audio";

interface Echo {
  id: string;
  titre: string;
  categorie: "voix" | "objets" | "paysages";
  description: string;
  origine: string;
  duree: number;
  photo: string;
  play: () => void;
}

const ECHOS: Echo[] = [
  {
    id: "v1",
    titre: "Annonce d'un speaker de radio",
    categorie: "voix",
    description:
      "Reconstitution d'une annonce radiophonique des années 1930 : ton posé, articulation soignée, silence avant chaque phrase.",
    origine: "Studio parisien, reconstitution",
    duree: 4,
    photo: "radio-tv",
    play: () => {
      playTone(220, 0.3, "sine", 0.08);
      setTimeout(() => playTone(180, 0.6, "sine", 0.06), 400);
      setTimeout(() => playTone(160, 0.8, "sine", 0.05), 1200);
    },
  },
  {
    id: "v2",
    titre: "Message sur répondeur à cassette",
    categorie: "voix",
    description:
      "Reconstitution d'un message laissé sur un répondeur des années 1980 : souffle de bande, bip final.",
    origine: "Appareil domestique, reconstitution",
    duree: 3,
    photo: "cassette",
    play: () => {
      playNoise(1.5, 1800, 0.06);
      setTimeout(() => playTone(1200, 0.15, "square", 0.1), 1600);
    },
  },
  {
    id: "v3",
    titre: "Voix d'un opérateur de standard",
    categorie: "voix",
    description:
      "Reconstitution d'une opératrice de standard téléphonique : voix claire, annonce brève, connexion.",
    origine: "Central téléphonique, reconstitution",
    duree: 3,
    photo: "tel-mural",
    play: () => {
      playTone(440, 0.2, "sine", 0.08);
      setTimeout(() => playTone(660, 0.2, "sine", 0.08), 300);
      setTimeout(() => playNoise(0.8, 1000, 0.05), 700);
    },
  },
  {
    id: "o1",
    titre: "Sonnerie de téléphone ancien",
    categorie: "objets",
    description:
      "Deux timbres métalliques frappés par un marteau électrique. Le rythme est régulier, presque insistant.",
    origine: "Téléphone à cadran, 1930",
    duree: 3,
    photo: "tel-cadran",
    play: () => {
      playTone(660, 0.35, "square", 0.15);
      setTimeout(() => playTone(550, 0.35, "square", 0.15), 380);
      setTimeout(() => playTone(660, 0.35, "square", 0.15), 760);
    },
  },
  {
    id: "o2",
    titre: "Fonctionnement d'un projecteur",
    categorie: "objets",
    description:
      "Ronronnement grave du moteur, cliquetis régulier de la pellicule qui défile image par image.",
    origine: "Projecteur 35 mm, 1940",
    duree: 4,
    photo: "projecteur",
    play: () => {
      playTone(90, 1.5, "sawtooth", 0.1);
      for (let i = 0; i < 12; i++) {
        setTimeout(() => playTone(1400, 0.03, "square", 0.06), i * 120);
      }
    },
  },
  {
    id: "o3",
    titre: "Mécanisme de gramophone",
    categorie: "objets",
    description:
      "Souffle du pavillon, aiguille posée sur le sillon, note grave qui s'installe lentement.",
    origine: "Gramophone à pavillon, 1910",
    duree: 4,
    photo: "gramophone",
    play: () => {
      playNoise(1.0, 700, 0.08);
      playTone(196, 1.2, "triangle", 0.14);
    },
  },
  {
    id: "o4",
    titre: "Défilement d'une bande magnétique",
    categorie: "objets",
    description:
      "Frottement continu de la bande sur la tête de lecture, léger sifflement du moteur.",
    origine: "Magnétophone à bande, 1960",
    duree: 3,
    photo: "magnetophone",
    play: () => {
      playNoise(2.0, 2200, 0.07);
      playTone(320, 1.5, "sine", 0.04);
    },
  },
  {
    id: "p1",
    titre: "Une ancienne gare",
    categorie: "paysages",
    description:
      "Sifflet lointain, brouhaha des voyageurs, annonce incompréhensible, roulement d'un train qui part.",
    origine: "Reconstitution, années 1930",
    duree: 5,
    photo: "archives",
    play: () => {
      playNoise(3.0, 900, 0.06);
      setTimeout(() => playTone(880, 0.8, "sine", 0.1), 500);
      setTimeout(() => playTone(120, 2.0, "sawtooth", 0.08), 1500);
    },
  },
  {
    id: "p2",
    titre: "Une rue animée d'autrefois",
    categorie: "paysages",
    description:
      "Pas sur le pavé, voix lointaines, cloche d'un tramway, rumeur continue de la ville.",
    origine: "Reconstitution, années 1920",
    duree: 5,
    photo: "hall",
    play: () => {
      playNoise(4.0, 1200, 0.05);
      setTimeout(() => playTone(1046, 0.4, "sine", 0.08), 800);
      setTimeout(() => playTone(1046, 0.4, "sine", 0.08), 1400);
    },
  },
  {
    id: "p3",
    titre: "Une salle de cinéma ancienne",
    categorie: "paysages",
    description:
      "Ronronnement du projecteur, toux discrète, rires étouffés, musique d'accompagnement au piano.",
    origine: "Reconstitution, années 1930",
    duree: 5,
    photo: "cinema",
    play: () => {
      playTone(90, 2.5, "sawtooth", 0.06);
      playSequence([{ f: 392, d: 0.5 }, { f: 440, d: 0.5 }, { f: 494, d: 0.5 }], 1);
    },
  },
  {
    id: "p4",
    titre: "Une ancienne station de radio",
    categorie: "paysages",
    description:
      "Grésillement de l'antenne, voix du speaker, jingle court, silence avant la reprise.",
    origine: "Reconstitution, années 1950",
    duree: 4,
    photo: "radio-tv",
    play: () => {
      playNoise(2.0, 1500, 0.07);
      setTimeout(() => playTone(523, 0.4, "triangle", 0.1), 800);
      setTimeout(() => playTone(659, 0.4, "triangle", 0.1), 1300);
    },
  },
];

const CATEGORIES: { id: Echo["categorie"]; titre: string; intro: string }[] = [
  {
    id: "voix",
    titre: "Les voix du passé",
    intro:
      "Des reconstitutions de voix qui ont marqué l'histoire sonore : speakers, opérateurs, messages enregistrés.",
  },
  {
    id: "objets",
    titre: "Les objets qui résonnent",
    intro:
      "Le son caractéristique de chaque appareil, isolé pour être écouté attentivement.",
  },
  {
    id: "paysages",
    titre: "Les paysages sonores disparus",
    intro:
      "Des ambiances reconstituées : lieux, époques, rumeurs qui n'existent plus.",
  },
];

function Waveform({ active, color = "#B79552" }: { active: boolean; color?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const raf = useRef<number | null>(null);
  const phase = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      raf.current = requestAnimationFrame(draw);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      const amp = active ? 0.35 : 0.08;
      for (let x = 0; x < w; x++) {
        const y =
          h / 2 +
          Math.sin((x / w) * Math.PI * 8 + phase.current) * h * amp +
          Math.sin((x / w) * Math.PI * 20 + phase.current * 1.7) * h * amp * 0.4;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      phase.current += active ? 0.15 : 0.03;
    };
    draw();
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [active, color]);

  return <canvas ref={ref} width={600} height={80} className="h-16 w-full" />;
}

export function ChambreEchos() {
  const [playing, setPlaying] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [compare, setCompare] = useState<string[]>([]);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const timer = useRef<number | null>(null);

  const current = ECHOS.find((e) => e.id === playing) || null;

  useEffect(() => {
    if (!current) {
      setProgress(0);
      return;
    }
    setProgress(0);
    const start = Date.now();
    timer.current = window.setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / (current.duree * 1000)) * 100);
      setProgress(p);
      if (p >= 100) {
        if (timer.current) clearInterval(timer.current);
        setPlaying(null);
      }
    }, 100);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [current]);

  const playEcho = (e: Echo) => {
    getCtx();
    setPlaying(e.id);
    e.play();
  };

  const toggleCompare = (id: string) => {
    setCompare((c) =>
      c.includes(id) ? c.filter((x) => x !== id) : c.length >= 2 ? [c[1], id] : [...c, id]
    );
  };

  const QUIZ = [
    {
      sound: "o1",
      answer: "Sonnerie de téléphone ancien",
      options: ["Sonnerie de téléphone ancien", "Mécanisme de gramophone", "Défilement d'une bande"],
    },
    {
      sound: "o2",
      answer: "Fonctionnement d'un projecteur",
      options: ["Fonctionnement d'un projecteur", "Une ancienne gare", "Sonnerie de téléphone ancien"],
    },
    {
      sound: "o3",
      answer: "Mécanisme de gramophone",
      options: ["Défilement d'une bande", "Mécanisme de gramophone", "Une salle de cinéma"],
    },
  ];
  const q = QUIZ[quizStep];

  const answerQuiz = (opt: string) => {
    if (quizAnswer) return;
    setQuizAnswer(opt);
    if (opt === q.answer) setQuizScore((s) => s + 1);
  };
  const nextQuiz = () => {
    if (quizStep + 1 >= QUIZ.length) setQuizDone(true);
    else {
      setQuizStep((s) => s + 1);
      setQuizAnswer(null);
    }
  };
  const restartQuiz = () => {
    setQuizStep(0);
    setQuizAnswer(null);
    setQuizScore(0);
    setQuizDone(false);
  };

  return (
    <div className="bg-[#F5F0E6]">
      <section className="border-b border-[#B79552]/30 bg-[#EDE3D2] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <Ornement label="Salle II · La Chambre des Échos" />
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-5xl leading-tight text-[#571F2B] md:text-6xl">
                Le musée à écouter
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#302721]/80">
                Trois espaces d'écoute : les voix du passé, les objets qui
                résonnent, les paysages sonores disparus. Chaque son est
                synthétisé en direct dans votre navigateur.
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#B79552]/40 bg-[#F5F0E6] p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-[#9B7950]">
                  En écoute
                </p>
                <p className="mt-2 font-serif text-xl text-[#571F2B]">
                  {current ? current.titre : "Aucun son sélectionné"}
                </p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#B79552]/20">
                  <div
                    className="h-full bg-[#B79552] transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-[#302721]/60">
                  {current
                    ? `${current.duree} secondes · ${current.origine}`
                    : "Sélectionnez un son ci-dessous"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#571F2B] px-5 py-10">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-[#B79552]/40 bg-[#302721]/40 p-6">
            <Waveform active={!!playing} color="#B79552" />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <p className="font-serif text-lg text-[#F5F0E6]">
                {current ? current.titre : "Chambre des Échos — en attente"}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => current && playEcho(current)}
                  disabled={!current}
                  className="rounded-full bg-[#B79552] px-5 py-2 text-xs uppercase tracking-widest text-[#571F2B] transition-transform hover:scale-105 disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
                >
                  {playing ? "❚❚ En cours" : "▶ Reprendre"}
                </button>
                <button
                  onClick={() => setPlaying(null)}
                  disabled={!playing}
                  className="rounded-full border border-[#B79552] px-5 py-2 text-xs uppercase tracking-widest text-[#B79552] transition-colors hover:bg-[#B79552] hover:text-[#571F2B] disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
                >
                  ■ Arrêter
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {CATEGORIES.map((cat, ci) => (
        <section
          key={cat.id}
          className={ci % 2 === 0 ? "bg-[#F5F0E6] px-5 py-16" : "bg-[#EDE3D2] px-5 py-16"}
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#B79552]/40 pb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#9B7950]">
                  Espace {String(ci + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 font-serif text-3xl text-[#571F2B]">
                  {cat.titre}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#302721]/75">
                {cat.intro}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ECHOS.filter((e) => e.categorie === cat.id).map((e) => {
                const isPlaying = playing === e.id;
                const inCompare = compare.includes(e.id);
                return (
                  <article
                    key={e.id}
                    className={
                      "flex flex-col overflow-hidden rounded-2xl border bg-[#F5F0E6] shadow-sm transition-all " +
                      (isPlaying ? "border-[#B79552] shadow-lg" : "border-[#B79552]/30")
                    }
                  >
                    <PhotoFrame id={e.photo} ratio="aspect-[16/10]" legende={false} className="rounded-none border-0" />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-serif text-xl text-[#571F2B]">{e.titre}</h3>
                        <span className="whitespace-nowrap text-[10px] uppercase tracking-widest text-[#9B7950]">
                          {e.duree}s
                        </span>
                      </div>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-[#302721]/75">
                        {e.description}
                      </p>
                      <p className="mt-3 text-[10px] uppercase tracking-widest text-[#804B50]">
                        {e.origine}
                      </p>

                      {isPlaying && (
                        <div className="mt-3">
                          <Waveform active color="#571F2B" />
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap gap-2">
                        <button
                          onClick={() => playEcho(e)}
                          className="rounded-full bg-[#571F2B] px-4 py-2 text-[10px] uppercase tracking-widest text-[#F5F0E6] transition-colors hover:bg-[#804B50] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                        >
                          {isPlaying ? "❚❚ En cours" : "▶ Écouter"}
                        </button>
                        <button
                          onClick={() => toggleCompare(e.id)}
                          aria-pressed={inCompare}
                          className={
                            "rounded-full border px-4 py-2 text-[10px] uppercase tracking-widest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552] " +
                            (inCompare
                              ? "border-[#B79552] bg-[#B79552] text-[#571F2B]"
                              : "border-[#B79552]/50 text-[#571F2B] hover:bg-[#B79552]/20")
                          }
                        >
                          {inCompare ? "✓ Comparer" : "+ Comparer"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-[#F5F0E6] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <Ornement label="Comparer deux enregistrements" />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[0, 1].map((i) => {
              const e = ECHOS.find((x) => x.id === compare[i]);
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-[#B79552]/40 bg-[#EDE3D2] p-6"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-[#9B7950]">
                    Emplacement {i + 1}
                  </p>
                  {e ? (
                    <>
                      <div className="mt-3">
                        <PhotoFrame id={e.photo} ratio="aspect-[16/9]" legende={false} />
                      </div>
                      <h3 className="mt-4 font-serif text-2xl text-[#571F2B]">
                        {e.titre}
                      </h3>
                      <p className="mt-2 text-sm text-[#302721]/75">{e.origine}</p>
                      <div className="mt-4">
                        <Waveform active={playing === e.id} color="#571F2B" />
                      </div>
                      <button
                        onClick={() => playEcho(e)}
                        className="mt-4 rounded-full bg-[#571F2B] px-5 py-2 text-[10px] uppercase tracking-widest text-[#F5F0E6] transition-colors hover:bg-[#804B50] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                      >
                        ▶ Écouter
                      </button>
                    </>
                  ) : (
                    <p className="mt-3 text-sm italic text-[#302721]/60">
                      Sélectionnez un son avec le bouton « Comparer ».
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#571F2B] px-5 py-20 text-[#F5F0E6]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-[#B79552]">
            Expérience
          </p>
          <h2 className="mt-4 font-serif text-4xl">Devinez ce son</h2>
          <p className="mt-3 text-sm text-[#F5F0E6]/75">
            Écoutez attentivement, puis choisissez la bonne réponse.
          </p>

          {!quizDone ? (
            <div className="mt-10">
              <p className="text-xs uppercase tracking-widest text-[#B79552]">
                Question {quizStep + 1} / {QUIZ.length} · Score {quizScore}
              </p>
              <button
                onClick={() => ECHOS.find((e) => e.id === q.sound)?.play()}
                className="mx-auto mt-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#B79552] text-3xl text-[#B79552] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
                aria-label="Écouter l'indice sonore"
              >
                ♪
              </button>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {q.options.map((opt) => {
                  const revealed = quizAnswer !== null;
                  const isAnswer = opt === q.answer;
                  const isPicked = quizAnswer === opt;
                  let cls =
                    "rounded-xl border px-4 py-3 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6] ";
                  if (!revealed) cls += "border-[#B79552]/60 hover:bg-[#B79552]/20";
                  else if (isAnswer) cls += "border-[#B79552] bg-[#B79552] text-[#571F2B]";
                  else if (isPicked) cls += "border-red-400 bg-red-900/30 text-red-200";
                  else cls += "border-[#B79552]/30 text-[#F5F0E6]/50";
                  return (
                    <button key={opt} onClick={() => answerQuiz(opt)} className={cls}>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {quizAnswer && (
                <button
                  onClick={nextQuiz}
                  className="mt-8 rounded-full bg-[#B79552] px-6 py-3 text-xs uppercase tracking-widest text-[#571F2B] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
                >
                  {quizStep + 1 >= QUIZ.length ? "Voir le résultat" : "Question suivante"}
                </button>
              )}
            </div>
          ) : (
            <div className="mt-10">
              <p className="font-serif text-3xl">
                Score final : {quizScore} / {QUIZ.length}
              </p>
              <p className="mt-4 text-sm text-[#F5F0E6]/75">
                {quizScore === QUIZ.length
                  ? "Oreille parfaite : vous reconnaissez chaque époque."
                  : quizScore >= 2
                  ? "Belle écoute : quelques sons vous ont échappé."
                  : "Ces sons ne vous sont pas encore familiers — réessayez !"}
              </p>
              <button
                onClick={restartQuiz}
                className="mt-8 rounded-full border border-[#B79552] px-6 py-3 text-xs uppercase tracking-widest text-[#B79552] transition-colors hover:bg-[#B79552] hover:text-[#571F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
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