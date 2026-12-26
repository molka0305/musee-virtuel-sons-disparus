import { useEffect, useRef, useState } from "react";
import type { Video } from "@/data/media";

/**
 * Lecteur vidéo du musée : une séquence animée (canvas) avec contrôles
 * lecture / pause, barre de progression et légende éditoriale.
 */
export function VideoPlayer({
  video,
  className = "",
}: {
  video: Video;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const tRef = useRef(0);

  // Progression simulée
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.8));
    }, 100);
    return () => clearInterval(id);
  }, [playing]);

  // Animation canvas selon la scène
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      rafRef.current = requestAnimationFrame(draw);
      if (playing) tRef.current += 0.02;
      const t = tRef.current;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Fond
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#241419");
      grad.addColorStop(1, "#49382E");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.globalAlpha = 0.9;

      if (video.scene === "projection") {
        // Faisceau de projection
        const cx = w * 0.2;
        const cy = h * 0.5;
        const spread = (Math.sin(t) * 0.5 + 0.5) * 60 + 40;
        const beam = ctx.createLinearGradient(cx, cy, w, cy);
        beam.addColorStop(0, video.hue);
        beam.addColorStop(1, "transparent");
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(w, cy - spread);
        ctx.lineTo(w, cy + spread);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#F3EBDD";
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx.fill();
      } else if (video.scene === "ondes") {
        // Onde sinusoïdale
        ctx.strokeStyle = video.hue;
        ctx.lineWidth = 2;
        for (let layer = 0; layer < 3; layer++) {
          ctx.beginPath();
          ctx.globalAlpha = 0.9 - layer * 0.25;
          for (let x = 0; x <= w; x += 4) {
            const y =
              h / 2 +
              Math.sin(x * 0.02 + t * 2 + layer) * (30 - layer * 6) *
                Math.sin(t + layer);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (video.scene === "sillon") {
        // Spirale de sillon
        ctx.strokeStyle = video.hue;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        const cx = w / 2;
        const cy = h / 2;
        for (let a = 0; a < Math.PI * 12; a += 0.1) {
          const r = a * 3.2;
          if (r > Math.min(w, h) / 2 - 10) break;
          const x = cx + Math.cos(a + t) * r;
          const y = cy + Math.sin(a + t) * r;
          if (a === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        // Aiguille
        const angle = t * 1.5;
        const rr = Math.min(w, h) / 2 - 20;
        ctx.fillStyle = "#F3EBDD";
        ctx.beginPath();
        ctx.arc(cx + Math.cos(angle) * rr, cy + Math.sin(angle) * rr, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Clavier : touches qui s'illuminent
        const cols = 14;
        const cw = w / cols;
        for (let i = 0; i < cols; i++) {
          const active = Math.floor((t * 3) % cols) === i;
          ctx.fillStyle = active ? video.hue : "rgba(243,235,221,.12)";
          ctx.fillRect(i * cw + 3, h * 0.35, cw - 6, h * 0.3);
        }
      }

      ctx.restore();
    };
    draw();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, video.scene, video.hue]);

  return (
    <div
      className={
        "overflow-hidden rounded-2xl border border-[#E8DDC9] bg-[#F5F0E6] shadow-sm " +
        className
      }
    >
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={640}
          height={300}
          className="h-56 w-full md:h-64"
        />
        <button
          onClick={() => setPlaying((p) => !p)}
          className="absolute inset-0 flex items-center justify-center transition-colors hover:bg-black/10"
          aria-label={playing ? "Pause" : "Lecture"}
        >
          <span
            className="flex h-16 w-16 items-center justify-center rounded-full text-xl text-[#F5F0E6] shadow-lg transition-transform hover:scale-110"
            style={{ backgroundColor: video.hue }}
          >
            {playing ? "❚❚" : "▶"}
          </span>
        </button>
        <span
          className="absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] uppercase tracking-widest"
          style={{
            backgroundColor: "rgba(243,235,221,.85)",
            color: "#35151D",
          }}
        >
          Vidéo · {video.duration}
        </span>
      </div>

      <div className="p-5">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8DDC9]">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${progress}%`, backgroundColor: video.hue }}
          />
        </div>
        <p className="mt-4 font-serif text-lg text-[#49382E]">{video.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-[#49382E]/65">
          {video.caption}
        </p>
      </div>
    </div>
  );
}