import { useEffect, useRef, useState } from "react";
import { OBJECT_SOUNDS, getCtx, playTone } from "@/lib/audio";

const PADS = [
  { id: "telephone", label: "Sonnerie", color: "#B79552" },
  { id: "machine", label: "Cliquetis", color: "#8a6f3a" },
  { id: "radio", label: "Grésillement", color: "#a8843f" },
  { id: "gramophone", label: "Souffle", color: "#9c7a3c" },
  { id: "tournedisque", label: "Craquement", color: "#B79552" },
  { id: "cassette", label: "Bande", color: "#8a6f3a" },
  { id: "horloge", label: "Tic-tac", color: "#a8843f" },
  { id: "projecteur", label: "Ronronnement", color: "#9c7a3c" },
];

export function Creer() {
  const [grid, setGrid] = useState<boolean[][]>(() =>
    PADS.map(() => Array(8).fill(false))
  );
  const [tempo, setTempo] = useState(120);
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const stepRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);

  // Visualiseur d'onde
  useEffect(() => {
    const c = getCtx();
    const analyser = c.createAnalyser();
    analyser.fftSize = 512;
    analyserRef.current = analyser;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;
    const data = new Uint8Array(analyser.fftSize);

    const draw = () => {
      rafRef.current = requestAnimationFrame(draw);
      analyser.getByteTimeDomainData(data);
      const w = canvas.width;
      const h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = "#B79552";
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      for (let i = 0; i < data.length; i++) {
        const x = (i / data.length) * w;
        const y = (data[i] / 255) * h;
        if (i === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();
    };
    draw();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Séquenceur
  useEffect(() => {
    if (!playing) return;
    const interval = (60 / tempo) * 1000 / 2;
    const id = setInterval(() => {
      const s = stepRef.current;
      PADS.forEach((p, i) => {
        if (grid[i][s]) OBJECT_SOUNDS[p.id]?.();
      });
      stepRef.current = (s + 1) % 8;
      setStep(stepRef.current);
    }, interval);
    return () => clearInterval(id);
  }, [playing, tempo, grid]);

  const toggle = (i: number, j: number) => {
    setGrid((g) => g.map((row, ri) => (ri === i ? row.map((v, ci) => (ci === j ? !v : v)) : row)));
  };

  const clear = () => setGrid(PADS.map(() => Array(8).fill(false)));

  const surprise = () => {
    setGrid(
      PADS.map(() => Array(8).fill(false).map(() => Math.random() > 0.75))
    );
  };

  const playPad = (id: string) => OBJECT_SOUNDS[id]?.();

  return (
    <div className="bg-[#F3EBDD]">
      {/* ===== EN-TÊTE ===== */}
      <section className="bg-[#35151D] px-5 py-16 text-center text-[#F3EBDD]">
        <p className="text-xs uppercase tracking-[0.4em] text-[#B79552]">
          Salle V · Créer
        </p>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl">Le Studio des Sons</h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#F3EBDD]/80">
          Composez une boucle de huit temps avec les sons de la collection.
          Activez les pastilles, réglez le tempo, écoutez.
        </p>
      </section>

      {/* ===== SÉQUENCEUR ===== */}
      <section className="px-5 py-12">
        <div className="mx-auto max-w-6xl">
          {/* Visualiseur */}
          <div className="mb-8 overflow-hidden rounded-2xl border border-[#B79552]/40 bg-[#35151D] p-4">
            <canvas ref={canvasRef} width={900} height={120} className="h-28 w-full" />
          </div>

          {/* Contrôles */}
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => setPlaying((p) => !p)}
              className="rounded-full bg-[#35151D] px-6 py-3 text-xs uppercase tracking-widest text-[#F3EBDD] transition-colors hover:bg-[#B79552] hover:text-[#35151D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
            >
              {playing ? "❚❚ Stop" : "▶ Lecture"}
            </button>
            <button
              onClick={clear}
              className="rounded-full border border-[#B79552] px-6 py-3 text-xs uppercase tracking-widest text-[#35151D] transition-colors hover:bg-[#B79552] hover:text-[#F3EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
            >
              Effacer
            </button>
            <button
              onClick={surprise}
              className="rounded-full border border-[#B79552] px-6 py-3 text-xs uppercase tracking-widest text-[#35151D] transition-colors hover:bg-[#B79552] hover:text-[#F3EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
            >
              ✦ Composition surprise
            </button>

            <div className="ml-auto flex items-center gap-3">
              <span className="text-xs uppercase tracking-widest text-[#35151D]/70">
                Tempo
              </span>
              <input
                type="range"
                min={60}
                max={200}
                value={tempo}
                onChange={(e) => setTempo(parseInt(e.target.value))}
                className="h-1 w-40 cursor-pointer appearance-none rounded-full bg-[#B79552]/30 accent-[#B79552]"
              />
              <span className="w-16 text-right text-xs text-[#35151D]/70">
                {tempo} BPM
              </span>
            </div>
          </div>

          {/* Grille */}
          <div className="overflow-x-auto rounded-2xl border border-[#B79552]/40 bg-[#F3EBDD] p-5 shadow-sm">
            <div className="min-w-[640px]">
              {/* En-tête des temps */}
              <div className="mb-2 flex items-center gap-2">
                <div className="w-32" />
                {Array.from({ length: 8 }).map((_, j) => (
                  <div
                    key={j}
                    className={
                      "flex h-8 flex-1 items-center justify-center rounded text-xs font-medium transition-colors " +
                      (step === j && playing
                        ? "bg-[#B79552] text-[#35151D]"
                        : "bg-[#B79552]/15 text-[#35151D]/60")
                    }
                  >
                    {j + 1}
                  </div>
                ))}
              </div>

              {/* Lignes */}
              {PADS.map((p, i) => (
                <div key={p.id} className="mb-2 flex items-center gap-2">
                  <button
                    onClick={() => playPad(p.id)}
                    className="w-32 rounded-lg border border-[#B79552]/40 px-3 py-2 text-left text-xs text-[#35151D] transition-colors hover:bg-[#B79552]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                    title="Écouter ce son"
                  >
                    <span className="block font-medium">{p.label}</span>
                    <span className="block text-[10px] text-[#35151D]/50">▶ écouter</span>
                  </button>
                  {Array.from({ length: 8 }).map((_, j) => {
                    const on = grid[i][j];
                    const isCurrent = step === j && playing;
                    return (
                      <button
                        key={j}
                        onClick={() => toggle(i, j)}
                        aria-label={`${p.label} temps ${j + 1}`}
                        aria-pressed={on}
                        className={
                          "h-12 flex-1 rounded-lg border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552] " +
                          (on
                            ? "border-transparent shadow-sm"
                            : "border-[#B79552]/30 hover:border-[#B79552]")
                        }
                        style={{
                          backgroundColor: on ? p.color : "transparent",
                          boxShadow: isCurrent ? "0 0 0 2px #35151D inset" : undefined,
                        }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-[#35151D]/60">
            Astuce : cliquez sur une case pour l'activer, sur le nom du son pour
            l'écouter seul.
          </p>
        </div>
      </section>
    </div>
  );
}