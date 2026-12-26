import { useEffect, useRef, useState } from "react";
import { playNoise, playTone } from "@/lib/audio";

interface Doc {
  id: string;
  type: "lettre" | "photo" | "fiche" | "billet" | "etiquette";
  title: string;
  preview: string;
  story: string;
  sound: () => void;
  x: number;
  y: number;
  rot: number;
}

const DOCS: Doc[] = [
  {
    id: "d1",
    type: "lettre",
    title: "Lettre de 1921",
    preview: "« Ma chère sœur, la radio est arrivée… »",
    story:
      "En 1921, une jeune femme écrit à sa sœur restée à la campagne. Elle décrit la voix qui sort de la boîte de bois, la famille réunie autour, les voisins qui viennent écouter. Ce soir-là, personne n'a parlé pendant une heure : on écoutait.",
    sound: () => { playNoise(1.2, 1400, 0.08); playTone(320, 0.8, "sawtooth", 0.05); },
    x: 8, y: 12, rot: -4,
  },
  {
    id: "d2",
    type: "photo",
    title: "Photographie sépia",
    preview: "Un homme penché sur un gramophone, 1908.",
    story:
      "Sur cette photographie, un homme écoute seul. Il a posé son chapeau, fermé les yeux. Sa femme racontera plus tard qu'il écoutait le même air chaque soir, celui qu'il avait entendu le jour de leur rencontre. Le gramophone était devenu sa mémoire.",
    sound: () => { playNoise(0.8, 700, 0.06); playTone(196, 1.0, "triangle", 0.1); },
    x: 30, y: 8, rot: 3,
  },
  {
    id: "d3",
    type: "fiche",
    title: "Fiche de témoignage",
    preview: "« Le premier disque que j'ai acheté… »",
    story:
      "Un ouvrier raconte avoir économisé trois mois pour s'offrir son premier disque. Il l'a écouté tant de fois que le sillon s'est usé. Il connaissait chaque craquement par cœur, et il disait que c'était cela, la vraie musique : les imperfections.",
    sound: () => { playNoise(0.5, 3000, 0.05); playTone(440, 0.4, "triangle", 0.08); },
    x: 55, y: 14, rot: -2,
  },
  {
    id: "d4",
    type: "billet",
    title: "Billet de cinéma",
    preview: "Séance du 14 mars 1932, 20h30.",
    story:
      "Un billet conservé dans un livre. La personne qui l'a gardé n'a jamais oublié ce film : c'était le premier parlant qu'elle voyait. Elle est sortie de la salle en tremblant, persuadée que les acteurs lui avaient parlé directement.",
    sound: () => { playTone(90, 1.0, "sawtooth", 0.08); playNoise(0.6, 2000, 0.05); },
    x: 78, y: 10, rot: 5,
  },
  {
    id: "d5",
    type: "etiquette",
    title: "Étiquette de cassette",
    preview: "« Pour Julien — été 1985 »",
    story:
      "Une cassette mixtape offerte à un ami. Sur l'étiquette, une écriture appliquée. La personne qui l'a reçue l'a écoutée jusqu'à l'usure, puis l'a rangée dans une boîte. Trente ans plus tard, elle l'a retrouvée et a pleuré en entendant la première chanson.",
    sound: () => { playNoise(0.4, 2200, 0.06); playTone(1200, 0.15, "square", 0.08); },
    x: 12, y: 55, rot: 6,
  },
  {
    id: "d6",
    type: "lettre",
    title: "Carte postale sonore",
    preview: "« Nous avons enregistré ta voix… »",
    story:
      "Une famille envoie à ses grands-parents une bande magnétique où l'on entend les enfants chanter. Les grands-parents n'avaient pas de magnétophone : ils allaient chez le voisin, une fois par semaine, pour réécouter la voix de leurs petits-enfants.",
    sound: () => { playNoise(0.7, 1800, 0.06); playTone(660, 0.3, "sine", 0.08); },
    x: 38, y: 60, rot: -3,
  },
  {
    id: "d7",
    type: "photo",
    title: "Portrait d'horloger",
    preview: "Un artisan répare une horloge, 1947.",
    story:
      "Cet horloger disait que réparer une horloge, c'était réparer le temps de quelqu'un. Il écoutait le tic-tac pendant des heures avant de toucher aux rouages. Le silence, disait-il, était le seul juge du bon fonctionnement.",
    sound: () => { for (let i = 0; i < 5; i++) setTimeout(() => playTone(i % 2 ? 700 : 900, 0.06, "square", 0.1), i * 500); },
    x: 62, y: 58, rot: 4,
  },
  {
    id: "d8",
    type: "fiche",
    title: "Registre d'écoute",
    preview: "« Ce soir, nous avons écouté… »",
    story:
      "Un carnet où une famille notait chaque soir l'émission écoutée. On y lit des titres, des noms, des dates. La dernière page est datée de 1998 : la télévision avait pris la place. Le carnet s'arrête là, sans explication.",
    sound: () => { playNoise(1.0, 1200, 0.07); playTone(392, 0.5, "triangle", 0.08); },
    x: 85, y: 55, rot: -5,
  },
];

export function Fouiller() {
  const [positions, setPositions] = useState(() =>
    DOCS.map((d) => ({ id: d.id, x: d.x, y: d.y }))
  );
  const [openId, setOpenId] = useState<string | null>(null);
  const [read, setRead] = useState<Set<string>>(new Set());
  const [lamp, setLamp] = useState({ x: 50, y: 50 });
  const dragging = useRef<{ id: string; ox: number; oy: number } | null>(null);
  const deskRef = useRef<HTMLDivElement | null>(null);

  const onPointerMove = (e: React.PointerEvent) => {
    const desk = deskRef.current;
    if (!desk) return;
    const r = desk.getBoundingClientRect();
    setLamp({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });

    if (dragging.current) {
      const d = dragging.current;
      const nx = ((e.clientX - r.left) / r.width) * 100 - d.ox;
      const ny = ((e.clientY - r.top) / r.height) * 100 - d.oy;
      setPositions((ps) =>
        ps.map((p) =>
          p.id === d.id
            ? { ...p, x: Math.max(2, Math.min(88, nx)), y: Math.max(2, Math.min(85, ny)) }
            : p
        )
      );
    }
  };

  const startDrag = (e: React.PointerEvent, id: string) => {
    const desk = deskRef.current;
    if (!desk) return;
    const r = desk.getBoundingClientRect();
    const p = positions.find((x) => x.id === id)!;
    dragging.current = {
      id,
      ox: ((e.clientX - r.left) / r.width) * 100 - p.x,
      oy: ((e.clientY - r.top) / r.height) * 100 - p.y,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const endDrag = () => { dragging.current = null; };

  const openDoc = (d: Doc) => {
    setOpenId(d.id);
    d.sound();
    setRead((s) => new Set(s).add(d.id));
  };

  const allRead = read.size === DOCS.length;
  const open = DOCS.find((d) => d.id === openId) || null;

  return (
    <div className="bg-[#F3EBDD]">
      {/* ===== EN-TÊTE ===== */}
      <section className="bg-[#35151D] px-5 py-16 text-center text-[#F3EBDD]">
        <p className="text-xs uppercase tracking-[0.4em] text-[#B79552]">
          Salle III · Fouiller
        </p>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl">Le Bureau de l'Archiviste</h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#F3EBDD]/80">
          Huit documents reposent sur ce bureau. Déplacez-les, ouvrez-les, et
          découvrez les histoires humaines qu'ils contiennent.
        </p>
        <p className="mt-4 text-xs uppercase tracking-widest text-[#B79552]">
          {read.size} / {DOCS.length} documents lus
        </p>
      </section>

      {/* ===== BUREAU ===== */}
      <section className="px-5 py-10">
        <div className="mx-auto max-w-6xl">
          <div
            ref={deskRef}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            className="relative h-[520px] w-full overflow-hidden rounded-2xl border-4 border-[#B79552]/60 shadow-2xl md:h-[600px]"
            style={{
              background:
                "repeating-linear-gradient(90deg, #4a2f1e 0 40px, #3d2617 40px 80px), linear-gradient(180deg, #5a3a24, #2e1c11)",
              cursor: "crosshair",
            }}
          >
            {/* Lumière de lampe */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at ${lamp.x}% ${lamp.y}%, rgba(255,220,150,.35), rgba(0,0,0,.55) 45%)`,
              }}
            />

            {/* Documents */}
            {DOCS.map((d) => {
              const p = positions.find((x) => x.id === d.id)!;
              const isRead = read.has(d.id);
              return (
                <button
                  key={d.id}
                  onPointerDown={(e) => startDrag(e, d.id)}
                  onClick={() => openDoc(d)}
                  className="absolute cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    transform: `rotate(${d.rot}deg)`,
                    width: "clamp(130px, 16%, 180px)",
                  }}
                  aria-label={`Ouvrir ${d.title}`}
                >
                  <div
                    className="rounded-sm p-3 shadow-xl transition-transform hover:scale-105"
                    style={{
                      background:
                        d.type === "photo"
                          ? "linear-gradient(135deg, #d9c9a8, #a8926c)"
                          : d.type === "billet"
                          ? "linear-gradient(135deg, #f3ebdd, #d9c9a8)"
                          : d.type === "etiquette"
                          ? "linear-gradient(135deg, #e8d9b8, #c9b58e)"
                          : "linear-gradient(135deg, #f3ebdd, #e0d0b0)",
                      border: isRead ? "2px solid #B79552" : "1px solid #8a6f3a",
                      minHeight: 90,
                    }}
                  >
                    <p className="text-[9px] uppercase tracking-widest text-[#35151D]/60">
                      {d.type}
                    </p>
                    <p className="mt-1 font-serif text-xs leading-tight text-[#35151D]">
                      {d.title}
                    </p>
                    <p className="mt-1 text-[10px] italic leading-tight text-[#35151D]/70">
                      {d.preview}
                    </p>
                    {isRead && (
                      <p className="mt-1 text-[9px] uppercase tracking-widest text-[#B79552]">
                        ✓ Lu
                      </p>
                    )}
                  </div>
                </button>
              );
            })}

            {/* Pli cacheté final */}
            {allRead && (
              <div className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2">
                <div
                  className="rounded-lg border-2 border-[#B79552] bg-[#F3EBDD] p-5 text-center shadow-2xl"
                  style={{ animation: "sealIn .8s ease both" }}
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
                    Pli cacheté
                  </p>
                  <p className="mt-2 max-w-md font-serif text-sm italic text-[#35151D]">
                    « Vous avez tout lu. Ces histoires ne sont pas celles des
                    objets, mais celles de ceux qui les ont écoutés. Le musée
                    n'existe que par leur mémoire. »
                  </p>
                </div>
              </div>
            )}
          </div>

          <p className="mt-4 text-center text-xs text-[#35151D]/60">
            Astuce : déplacez les documents à la souris, cliquez pour les ouvrir.
          </p>
        </div>
      </section>

      {/* ===== MODALE ===== */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#35151D]/70 p-4 backdrop-blur-sm"
          onClick={() => setOpenId(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border-2 border-[#B79552] bg-[#F3EBDD] p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
              {open.type}
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#35151D]">{open.title}</h2>
            <p className="mt-5 text-base leading-relaxed text-[#35151D]/80">
              {open.story}
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => open.sound()}
                className="rounded-full border border-[#B79552] px-5 py-2 text-xs uppercase tracking-widest text-[#35151D] transition-colors hover:bg-[#B79552] hover:text-[#F3EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
              >
                🔊 Réécouter l'ambiance
              </button>
              <button
                onClick={() => setOpenId(null)}
                className="rounded-full bg-[#35151D] px-5 py-2 text-xs uppercase tracking-widest text-[#F3EBDD] transition-colors hover:bg-[#B79552] hover:text-[#35151D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
              >
                Refermer
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`@keyframes sealIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}