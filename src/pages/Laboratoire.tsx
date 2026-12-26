import { useEffect, useRef, useState } from "react";
import { Ornement } from "@/components/Ornement";
import { PhotoFrame } from "@/components/PhotoFrame";

interface Objet3D {
  id: string;
  nom: string;
  description: string;
  photo: string;
  parties: { nom: string; explication: string }[];
  draw: (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    rot: number,
    explode: number
  ) => void;
}

const OBJETS: Objet3D[] = [
  {
    id: "gramophone",
    nom: "Gramophone",
    description:
      "Un appareil mécanique de reproduction sonore : un disque tourne, une aiguille suit le sillon, un pavillon amplifie le son.",
    photo: "gramophone",
    parties: [
      { nom: "Pavillon", explication: "Amplifie le son par sa forme en corolle, sans électricité." },
      { nom: "Plateau", explication: "Fait tourner le disque à vitesse constante." },
      { nom: "Disque", explication: "Porte le sillon gravé où sont inscrites les vibrations." },
      { nom: "Bras de lecture", explication: "Maintient l'aiguille dans le sillon du disque." },
      { nom: "Mécanisme", explication: "Ressort et engrenages qui entraînent le plateau." },
    ],
    draw: (ctx, w, h, rot, explode) => {
      const cx = w / 2;
      const cy = h / 2 + 40;
      const s = 1 + explode * 0.3;

      ctx.fillStyle = "#571F2B";
      ctx.fillRect(cx - 90, cy - 20 + explode * 40, 180, 40);
      ctx.strokeStyle = "#B79552";
      ctx.strokeRect(cx - 90, cy - 20 + explode * 40, 180, 40);

      ctx.fillStyle = "#804B50";
      ctx.beginPath();
      ctx.ellipse(cx, cy - 30 - explode * 20, 80 * s, 20 * s, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#302721";
      ctx.beginPath();
      ctx.ellipse(cx, cy - 40 - explode * 40, 70 * s, 18 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#B79552";
      ctx.beginPath();
      ctx.ellipse(cx, cy - 40 - explode * 40, 40 * s, 10 * s, 0, 0, Math.PI * 2);
      ctx.stroke();

      const bx = cx + Math.cos(rot) * 60;
      const by = cy - 60 - explode * 60 + Math.sin(rot) * 10;
      ctx.strokeStyle = "#B79552";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx + 60, cy - 40 - explode * 40);
      ctx.lineTo(bx, by);
      ctx.stroke();

      ctx.fillStyle = "#B79552";
      ctx.beginPath();
      ctx.moveTo(cx - 30, cy - 100 - explode * 80);
      ctx.quadraticCurveTo(cx - 120, cy - 180 - explode * 100, cx - 60, cy - 220 - explode * 120);
      ctx.quadraticCurveTo(cx + 20, cy - 200 - explode * 100, cx - 10, cy - 120 - explode * 80);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#571F2B";
      ctx.stroke();
    },
  },
  {
    id: "telephone",
    nom: "Téléphone ancien",
    description:
      "Un appareil de communication à cadran : on compose un numéro, la sonnerie retentit, la voix voyage par le fil.",
    photo: "tel-cadran",
    parties: [
      { nom: "Combiné", explication: "Contient le micro et l'écouteur, relié par un fil souple." },
      { nom: "Cadran", explication: "Interrompt le courant selon un rythme qui code chaque chiffre." },
      { nom: "Base", explication: "Renferme la sonnerie et les connexions électriques." },
      { nom: "Fil", explication: "Relie le combiné à la base, autorisant le mouvement." },
    ],
    draw: (ctx, w, h, rot, explode) => {
      const cx = w / 2;
      const cy = h / 2 + 40;
      const s = 1 + explode * 0.3;

      ctx.fillStyle = "#571F2B";
      ctx.beginPath();
      ctx.roundRect(cx - 100, cy - 40 + explode * 30, 200, 80, 12);
      ctx.fill();
      ctx.strokeStyle = "#B79552";
      ctx.stroke();

      ctx.fillStyle = "#F5F0E6";
      ctx.beginPath();
      ctx.arc(cx, cy + explode * 30, 30 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#B79552";
      ctx.stroke();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + rot;
        ctx.fillStyle = "#571F2B";
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * 22, cy + explode * 30 + Math.sin(a) * 22, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#804B50";
      ctx.beginPath();
      ctx.roundRect(cx - 90, cy - 90 - explode * 60, 180, 30, 15);
      ctx.fill();
      ctx.strokeStyle = "#B79552";
      ctx.stroke();
    },
  },
  {
    id: "radio",
    nom: "Radio vintage",
    description:
      "Un poste de radio à lampes : un cadran, un bouton de syntonisation, un haut-parleur en tissu.",
    photo: "radio-tv",
    parties: [
      { nom: "Cadran", explication: "Affiche la fréquence et le nom des stations." },
      { nom: "Bouton", explication: "Fait varier la fréquence de réception." },
      { nom: "Haut-parleur", explication: "Diffuse le son, souvent caché derrière un tissu." },
      { nom: "Antenne", explication: "Capte les ondes radio dans l'air." },
    ],
    draw: (ctx, w, h, rot, explode) => {
      const cx = w / 2;
      const cy = h / 2 + 20;
      const s = 1 + explode * 0.3;

      ctx.fillStyle = "#571F2B";
      ctx.beginPath();
      ctx.roundRect(cx - 120, cy - 80 + explode * 20, 240, 160, 16);
      ctx.fill();
      ctx.strokeStyle = "#B79552";
      ctx.stroke();

      ctx.fillStyle = "#F5F0E6";
      ctx.beginPath();
      ctx.roundRect(cx - 100, cy - 60 + explode * 20, 200, 50, 8);
      ctx.fill();
      ctx.strokeStyle = "#B79552";
      ctx.stroke();
      ctx.strokeStyle = "#571F2B";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 80, cy - 35 + explode * 20);
      ctx.lineTo(cx + 80, cy - 35 + explode * 20);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const x = cx - 80 + i * 22;
        ctx.beginPath();
        ctx.moveTo(x, cy - 45 + explode * 20);
        ctx.lineTo(x, cy - 25 + explode * 20);
        ctx.stroke();
      }

      ctx.fillStyle = "#804B50";
      ctx.beginPath();
      ctx.roundRect(cx - 100, cy + 5 + explode * 20, 140, 50, 8);
      ctx.fill();
      for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = "#B79552";
        ctx.beginPath();
        ctx.moveTo(cx - 90, cy + 15 + i * 8 + explode * 20);
        ctx.lineTo(cx + 30, cy + 15 + i * 8 + explode * 20);
        ctx.stroke();
      }

      ctx.fillStyle = "#B79552";
      ctx.beginPath();
      ctx.arc(cx + 70, cy + 30 + explode * 20, 18 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#571F2B";
      ctx.beginPath();
      ctx.moveTo(cx + 70, cy + 30 + explode * 20);
      ctx.lineTo(cx + 70 + Math.cos(rot) * 14, cy + 30 + explode * 20 + Math.sin(rot) * 14);
      ctx.stroke();
    },
  },
  {
    id: "projecteur",
    nom: "Projecteur de cinéma",
    description:
      "Un appareil qui projette des images animées : une lampe, une pellicule, un objectif.",
    photo: "projecteur",
    parties: [
      { nom: "Lampe", explication: "Source de lumière très puissante, souvent à arc électrique." },
      { nom: "Pellicule", explication: "Bande de celluloïd portant les images et la piste sonore." },
      { nom: "Objectif", explication: "Focalise la lumière pour projeter une image nette." },
      { nom: "Débiteur", explication: "Fait défiler la pellicule image par image." },
    ],
    draw: (ctx, w, h, rot, explode) => {
      const cx = w / 2;
      const cy = h / 2 + 20;
      const s = 1 + explode * 0.3;

      ctx.fillStyle = "#571F2B";
      ctx.beginPath();
      ctx.roundRect(cx - 120, cy - 50 + explode * 20, 180, 100, 10);
      ctx.fill();
      ctx.strokeStyle = "#B79552";
      ctx.stroke();

      ctx.fillStyle = "#804B50";
      ctx.beginPath();
      ctx.arc(cx - 80, cy - 90 - explode * 30, 30 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - 20, cy - 90 - explode * 30, 30 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#B79552";
      ctx.stroke();

      ctx.fillStyle = "#B79552";
      ctx.beginPath();
      ctx.roundRect(cx + 60, cy - 20 + explode * 20, 60, 40, 6);
      ctx.fill();
      ctx.fillStyle = "#F5F0E6";
      ctx.beginPath();
      ctx.arc(cx + 120, cy + explode * 20, 15 * s, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#B79552";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx + 130, cy + explode * 20);
      ctx.lineTo(cx + 200, cy - 40 + explode * 20);
      ctx.moveTo(cx + 130, cy + explode * 20);
      ctx.lineTo(cx + 200, cy + 40 + explode * 20);
      ctx.stroke();
    },
  },
];

function Viewer({ objet }: { objet: Objet3D }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [rot, setRot] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [explode, setExplode] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const draw = () => {
      raf.current = requestAnimationFrame(draw);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#F5F0E6";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#B79552";
      ctx.globalAlpha = 0.15;
      for (let i = 0; i < w; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, h);
        ctx.stroke();
      }
      for (let i = 0; i < h; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(w, i);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(zoom, zoom);
      ctx.translate(-w / 2, -h / 2);
      objet.draw(ctx, w, h, rot, explode);
      ctx.restore();
    };
    draw();
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [objet, rot, zoom, explode]);

  const onDown = (e: React.PointerEvent) => {
    dragging.current = true;
    lastX.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    setRot((r) => r + dx * 0.01);
  };
  const onUp = () => {
    dragging.current = false;
  };

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-[#B79552]/40 bg-[#F5F0E6] shadow-lg">
        <canvas
          ref={canvasRef}
          width={720}
          height={480}
          className="h-auto w-full cursor-grab touch-none active:cursor-grabbing"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onWheel={(e) => {
            e.preventDefault();
            setZoom((z) => Math.max(0.5, Math.min(2, z - e.deltaY * 0.001)));
          }}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setRot((r) => r - 0.1);
            if (e.key === "ArrowRight") setRot((r) => r + 0.1);
            if (e.key === "+") setZoom((z) => Math.min(2, z + 0.1));
            if (e.key === "-") setZoom((z) => Math.max(0.5, z - 0.1));
          }}
          aria-label={`Vue 3D interactive : ${objet.nom}`}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          onClick={() => setExplode((x) => (x > 0 ? 0 : 1))}
          className={
            "rounded-full px-5 py-2 text-xs uppercase tracking-widest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552] " +
            (explode > 0
              ? "bg-[#571F2B] text-[#F5F0E6]"
              : "border border-[#B79552] text-[#571F2B] hover:bg-[#B79552]/20")
          }
        >
          {explode > 0 ? "✓ Décomposé" : "Démonter pour comprendre"}
        </button>
        <span className="text-xs text-[#302721]/60">
          Glissez pour tourner · molette pour zoomer · flèches au clavier
        </span>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {objet.parties.map((p, i) => (
          <button
            key={p.nom}
            onClick={() => setSelected(selected === i ? null : i)}
            className={
              "rounded-xl border p-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552] " +
              (selected === i
                ? "border-[#B79552] bg-[#B79552]/20"
                : "border-[#B79552]/40 bg-[#F5F0E6] hover:bg-[#B79552]/10")
            }
          >
            <span className="block font-serif text-lg text-[#571F2B]">{p.nom}</span>
            {selected === i && (
              <span className="mt-2 block text-sm leading-relaxed text-[#302721]/80">
                {p.explication}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Laboratoire() {
  const [active, setActive] = useState(OBJETS[0].id);
  const objet = OBJETS.find((o) => o.id === active)!;

  return (
    <div className="bg-[#F5F0E6]">
      <section className="border-b border-[#B79552]/30 bg-[#EDE3D2] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <Ornement label="Salle IV · Le Laboratoire des Objets" />
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-5xl leading-tight text-[#571F2B] md:text-6xl">
                Exploration 3D
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#302721]/80">
                Manipulez virtuellement quatre objets anciens : tournez-les,
                zoomez, décomposez-les pour comprendre leur fonctionnement.
              </p>
            </div>
            <div className="lg:col-span-4">
              <PhotoFrame id="laboratoire" ratio="aspect-[16/10]" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap gap-3">
            {OBJETS.map((o) => (
              <button
                key={o.id}
                onClick={() => setActive(o.id)}
                className={
                  "rounded-full px-5 py-2 text-xs uppercase tracking-widest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552] " +
                  (active === o.id
                    ? "bg-[#571F2B] text-[#F5F0E6]"
                    : "border border-[#B79552]/50 text-[#571F2B] hover:bg-[#B79552]/20")
                }
              >
                {o.nom}
              </button>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Viewer objet={objet} />
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#B79552]/40 bg-[#EDE3D2] p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-[#9B7950]">
                  Fiche technique
                </p>
                <h2 className="mt-3 font-serif text-3xl text-[#571F2B]">
                  {objet.nom}
                </h2>
                <div className="mt-4">
                  <PhotoFrame id={objet.photo} ratio="aspect-[16/10]" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#302721]/80">
                  {objet.description}
                </p>
                <div className="mt-6 border-t border-[#B79552]/30 pt-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
                    Parties de l'objet
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#302721]/75">
                    {objet.parties.map((p) => (
                      <li key={p.nom} className="flex gap-2">
                        <span className="text-[#B79552]">◆</span>
                        {p.nom}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}