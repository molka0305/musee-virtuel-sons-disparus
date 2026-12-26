import { useEffect, useRef, useState } from "react";
import { Ornement } from "@/components/Ornement";
import { PhotoFrame } from "@/components/PhotoFrame";

interface Production {
  id: string;
  titre: string;
  periode: string;
  presentation: string;
  description: string;
  duree: number;
  photo: string;
  sousTitres: string[];
  scene: (t: number) => { bg: string; fg: string; label: string };
}

const PRODUCTIONS: Production[] = [
  {
    id: "avant",
    titre: "Avant l'enregistrement",
    periode: "Antiquité — 1877",
    presentation:
      "Comment la voix voyageait-elle avant qu'on puisse la fixer sur un support ?",
    description:
      "Ce documentaire retrace les moyens de transmission de la voix avant l'invention de l'enregistrement : cris, tambours, messagers, théâtre, cloches. Une histoire de sons qui ne duraient que l'instant où ils étaient produits.",
    duree: 12,
    photo: "archives",
    sousTitres: [
      "« Avant l'enregistrement, un son n'existait qu'une seule fois. »",
      "« Les tambours portaient les messages plus loin que la voix. »",
      "« Au théâtre, chaque représentation était unique. »",
      "« La mémoire sonore reposait sur les hommes, pas sur les machines. »",
    ],
    scene: (t) => {
      const p = (t % 4) / 4;
      return {
        bg: `linear-gradient(135deg, #E8DCC4 ${p * 100}%, #D9C9A8)`,
        fg: "#571F2B",
        label: "Tambours et voix",
      };
    },
  },
  {
    id: "naissance",
    titre: "La naissance du son enregistré",
    periode: "1877 — 1930",
    presentation:
      "Les premières expériences qui ont permis de fixer la voix sur un support.",
    description:
      "Du phonographe d'Edison au gramophone à disque, ce documentaire suit les tâtonnements des inventeurs : cylindres de cire, aiguilles, pavillons. Chaque progrès technique a transformé la manière d'écouter la musique chez soi.",
    duree: 14,
    photo: "phonographe",
    sousTitres: [
      "« 1877 : la voix d'Edison gravée sur un cylindre de cire. »",
      "« Le pavillon amplifie le son sans électricité. »",
      "« Le disque plat remplace peu à peu le cylindre. »",
      "« La musique entre dans les salons. »",
    ],
    scene: (t) => {
      const p = (t % 4) / 4;
      return {
        bg: `linear-gradient(135deg, #F5F0E6 ${p * 100}%, #E8DCC4)`,
        fg: "#804B50",
        label: "Cylindres et pavillons",
      };
    },
  },
  {
    id: "images",
    titre: "Le son entre dans les images",
    periode: "1927 — 1960",
    presentation:
      "L'apparition du cinéma sonore et ses conséquences sur la création.",
    description:
      "En 1927, le cinéma se met à parler. Ce documentaire raconte la synchronisation de l'image et du son, les premières voix d'acteurs, et la manière dont le public a dû réapprendre à regarder un film.",
    duree: 13,
    photo: "cinema",
    sousTitres: [
      "« 1927 : le cinéma se met à parler. »",
      "« La piste sonore est gravée sur la pellicule. »",
      "« Les voix des acteurs deviennent célèbres. »",
      "« Le public réapprend à écouter les images. »",
    ],
    scene: (t) => {
      const p = (t % 4) / 4;
      return {
        bg: `linear-gradient(135deg, #571F2B ${p * 100}%, #804B50)`,
        fg: "#F5F0E6",
        label: "Pellicule et voix",
      };
    },
  },
];

function VideoPlayer({ prod }: { prod: Production }) {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const raf = useRef<number | null>(null);
  const startRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      raf.current = requestAnimationFrame(draw);
      const w = canvas.width;
      const h = canvas.height;
      const scene = prod.scene(time);
      ctx.fillStyle = scene.bg;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 60; i++) {
        ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.06})`;
        ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
      }

      const cx = w / 2 + Math.sin(time * 0.8) * 60;
      const cy = h / 2 + Math.cos(time * 0.6) * 30;
      ctx.strokeStyle = scene.fg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 60 + Math.sin(time) * 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 30, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "rgba(0,0,0,0.55)";
      ctx.fillRect(0, h - 60, w, 60);
      ctx.fillStyle = "#F5F0E6";
      ctx.font = "16px sans-serif";
      const idx = Math.floor(time) % prod.sousTitres.length;
      ctx.fillText(prod.sousTitres[idx], 20, h - 25);

      ctx.fillStyle = scene.fg;
      ctx.font = "italic 14px serif";
      ctx.fillText(scene.label, 20, 30);
    };
    draw();
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [prod, time]);

  useEffect(() => {
    if (!playing) return;
    startRef.current = Date.now() - time * 1000;
    const id = window.setInterval(() => {
      const t = (Date.now() - startRef.current) / 1000;
      if (t >= prod.duree) {
        setTime(prod.duree);
        setPlaying(false);
      } else setTime(t);
    }, 100);
    return () => clearInterval(id);
  }, [playing, prod.duree, time]);

  const pct = (time / prod.duree) * 100;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#B79552]/40 bg-[#302721] shadow-lg">
      <canvas ref={canvasRef} width={720} height={405} className="h-auto w-full" />
      <div className="flex items-center gap-4 bg-[#571F2B] px-5 py-4">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="rounded-full bg-[#B79552] px-5 py-2 text-xs uppercase tracking-widest text-[#571F2B] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
        >
          {playing ? "❚❚ Pause" : "▶ Lecture"}
        </button>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#F5F0E6]/20">
          <div className="h-full bg-[#B79552]" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-xs text-[#F5F0E6]/80">
          {Math.floor(time)}s / {prod.duree}s
        </span>
      </div>
    </div>
  );
}

export function MemoiresMouvement() {
  const [active, setActive] = useState<string>(PRODUCTIONS[0].id);
  const prod = PRODUCTIONS.find((p) => p.id === active)!;

  return (
    <div className="bg-[#F5F0E6]">
      <section className="border-b border-[#B79552]/30 bg-[#EDE3D2] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <Ornement label="Salle III · Les Mémoires en Mouvement" />
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8 lg:pt-2">
              <h1 className="font-serif text-5xl leading-tight text-[#571F2B] md:text-6xl">
                L'histoire en images
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#302721]/80">
                Trois productions audiovisuelles retracent l'évolution des
                technologies sonores. Chaque film est une reconstitution
                animée, accompagnée de sous-titres.
              </p>
            </div>
            <div className="lg:col-span-4">
              <PhotoFrame id="cinema" ratio="aspect-[16/10]" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap gap-3">
            {PRODUCTIONS.map((p) => (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className={
                  "rounded-full px-5 py-2 text-xs uppercase tracking-widest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552] " +
                  (active === p.id
                    ? "bg-[#571F2B] text-[#F5F0E6]"
                    : "border border-[#B79552]/50 text-[#571F2B] hover:bg-[#B79552]/20")
                }
              >
                {p.titre}
              </button>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <VideoPlayer prod={prod} />
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#B79552]/40 bg-[#EDE3D2] p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-[#9B7950]">
                  {prod.periode}
                </p>
                <h2 className="mt-3 font-serif text-3xl text-[#571F2B]">
                  {prod.titre}
                </h2>
                <p className="mt-4 font-serif text-lg italic text-[#804B50]">
                  {prod.presentation}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#302721]/80">
                  {prod.description}
                </p>
                <div className="mt-6">
                  <PhotoFrame id={prod.photo} ratio="aspect-[16/10]" />
                </div>
                <div className="mt-6 border-t border-[#B79552]/30 pt-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
                    Sous-titres
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#302721]/75">
                    {prod.sousTitres.map((s, i) => (
                      <li key={i} className="italic">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#571F2B] px-5 py-20 text-[#F5F0E6]">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-[#B79552]">
            Production spéciale
          </p>
          <h2 className="mt-4 font-serif text-4xl">Une minute dans le passé</h2>
          <p className="mt-4 text-sm leading-relaxed text-[#F5F0E6]/80">
            Une courte reconstitution audiovisuelle qui transporte le visiteur
            dans une époque ancienne : une rue, une lumière, des sons oubliés.
          </p>
          <div className="mt-8">
            <VideoPlayer
              prod={{
                id: "minute",
                titre: "Une minute dans le passé",
                periode: "Reconstitution",
                presentation: "Un instant suspendu.",
                description: "Une minute d'ambiance reconstituée.",
                duree: 60,
                photo: "hall",
                sousTitres: [
                  "« Une rue, un matin, il y a cent ans. »",
                  "« Les pas résonnent sur le pavé. »",
                  "« Une cloche, un cheval, une voix. »",
                  "« Puis le silence revient. »",
                ],
                scene: (t) => {
                  const p = (t % 4) / 4;
                  return {
                    bg: `linear-gradient(135deg, #2a1a14 ${p * 100}%, #571F2B)`,
                    fg: "#B79552",
                    label: "Une rue, autrefois",
                  };
                },
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}