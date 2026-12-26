import { useEffect, useRef, useState } from "react";
import { TRACKS } from "@/data/collection";
import { PHOTOS, VIDEOS } from "@/data/media";
import { PhotoFrame } from "@/components/PhotoFrame";
import { VideoPlayer } from "@/components/VideoPlayer";

export function ListeningRoom() {
  const [activeId, setActiveId] = useState(TRACKS[0].id);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [progress, setProgress] = useState(0);
  const [compare, setCompare] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const rafRef = useRef<number | null>(null);

  const track = TRACKS.find((t) => t.id === activeId)!;
  const compareTrack = TRACKS.find((t) => t.id === compare) || null;
  const trackIndex = TRACKS.findIndex((t) => t.id === activeId);
  const trackPhoto = PHOTOS[trackIndex % PHOTOS.length];
  const trackVideo = VIDEOS[trackIndex % VIDEOS.length];

  useEffect(() => {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new Ctx();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    const gain = ctx.createGain();
    gain.gain.value = volume;
    gain.connect(analyser);
    analyser.connect(ctx.destination);

    audioCtxRef.current = ctx;
    analyserRef.current = analyser;
    gainRef.current = gain;

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ctx.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (gainRef.current) gainRef.current.gain.value = volume;
  }, [volume]);

  useEffect(() => {
    const ctx = audioCtxRef.current;
    const gain = gainRef.current;
    if (!ctx || !gain) return;

    if (playing) {
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const baseFreq =
        activeId === "sonnerie"
          ? 660
          : activeId === "cliquetis"
          ? 1800
          : activeId === "gramophone"
          ? 220
          : activeId === "onde"
          ? 440
          : activeId === "projecteur"
          ? 120
          : 1000;
      osc.type = activeId === "onde" ? "sawtooth" : "sine";
      osc.frequency.value = baseFreq;
      osc.connect(gain);
      osc.start();
      oscRef.current = osc;
    } else {
      if (oscRef.current) {
        try {
          oscRef.current.stop();
        } catch {
          /* noop */
        }
        oscRef.current.disconnect();
        oscRef.current = null;
      }
    }
  }, [playing, activeId]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.6));
    }, 120);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      rafRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);

      const w = canvas.width;
      const h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);

      const barW = w / bufferLength;
      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 255;
        const barH = Math.max(2, v * h * 0.9);
        ctx2d.fillStyle = track.hue;
        ctx2d.globalAlpha = 0.35 + v * 0.65;
        ctx2d.fillRect(i * barW, h - barH, barW - 1, barH);
      }
      ctx2d.globalAlpha = 1;
    };
    draw();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [track.hue]);

  const reset = (id: string) => {
    setActiveId(id);
    setPlaying(false);
    setProgress(0);
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <header className="mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.3em] text-[#A5AA91]">
          Chambre d'écoute · La mémoire invisible
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-[#49382E] md:text-5xl">
          Écouter les sons conservés
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#49382E]/70">
          Un salon d'écoute et un laboratoire acoustique. Sélectionnez un son,
          lancez la lecture et observez sa signature fréquentielle en temps réel.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Liste des sons */}
        <aside className="lg:col-span-4">
          <div className="rounded-3xl border border-[#E8DDC9] bg-[#E8DDC9]/30 p-5">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#49382E]/60">
              Enregistrements
            </p>
            <div className="space-y-2">
              {TRACKS.map((t) => {
                const isActive = t.id === activeId;
                return (
                  <button
                    key={t.id}
                    onClick={() => reset(t.id)}
                    className={
                      "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all " +
                      (isActive
                        ? "border-transparent shadow-sm"
                        : "border-[#E8DDC9] bg-[#F5F0E6] hover:border-[#C6A66A]")
                    }
                    style={
                      isActive ? { backgroundColor: t.hue + "1f" } : undefined
                    }
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm"
                      style={{
                        backgroundColor: t.hue,
                        color: "#F5F0E6",
                      }}
                    >
                      {isActive && playing ? "❚❚" : "▶"}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm text-[#49382E]">
                        {t.title}
                      </span>
                      <span className="block text-[11px] text-[#49382E]/50">
                        {t.year} · {t.duration}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Photographie d'ambiance */}
          <div className="mt-6">
            <PhotoFrame photo={trackPhoto} />
          </div>
        </aside>

        {/* Lecteur principal */}
        <div className="lg:col-span-8">
          <div
            className="rounded-3xl border border-[#E8DDC9] p-8 shadow-sm"
            style={{ backgroundColor: track.hue + "0f" }}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p
                  className="text-xs uppercase tracking-[0.25em]"
                  style={{ color: track.hue }}
                >
                  {track.origin}
                </p>
                <h2 className="mt-2 font-serif text-2xl text-[#49382E] md:text-3xl">
                  {track.title}
                </h2>
              </div>
              <span
                className="rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-[#F5F0E6]"
                style={{ backgroundColor: track.hue }}
              >
                {track.duration}
              </span>
            </div>

            {/* Visualiseur */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#E8DDC9] bg-[#F5F0E6] p-4">
              <canvas
                ref={canvasRef}
                width={720}
                height={160}
                className="h-40 w-full"
              />
              {!playing && (
                <p className="mt-2 text-center text-xs uppercase tracking-widest text-[#49382E]/40">
                  En attente de lecture
                </p>
              )}
            </div>

            {/* Barre de progression */}
            <div className="mt-6">
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8DDC9]">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: track.hue,
                  }}
                />
              </div>
              <div className="mt-2 flex justify-between text-xs text-[#49382E]/50">
                <span>
                  {Math.floor((progress / 100) * 60)
                    .toString()
                    .padStart(2, "0")}
                  s
                </span>
                <span>{track.duration}</span>
              </div>
            </div>

            {/* Contrôles */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setPlaying((p) => !p)}
                className="flex h-14 w-14 items-center justify-center rounded-full text-lg text-[#F5F0E6] shadow-md transition-transform hover:scale-105"
                style={{ backgroundColor: track.hue }}
              >
                {playing ? "❚❚" : "▶"}
              </button>
              <button
                onClick={() => {
                  setPlaying(false);
                  setProgress(0);
                }}
                className="rounded-full border border-[#C6A66A] px-5 py-3 text-sm text-[#49382E] transition-colors hover:bg-[#C6A66A]/15"
              >
                Reprendre au début
              </button>

              <div className="ml-auto flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest text-[#49382E]/60">
                  Volume
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="h-1 w-32 cursor-pointer appearance-none rounded-full bg-[#E8DDC9] accent-[#713C46]"
                />
                <span className="w-10 text-right text-xs text-[#49382E]/60">
                  {Math.round(volume * 100)}%
                </span>
              </div>
            </div>

            {/* Caractéristiques */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { l: "Fréquences", v: track.frequency },
                { l: "Texture", v: track.texture },
                { l: "Origine", v: track.origin },
              ].map((f) => (
                <div
                  key={f.l}
                  className="rounded-xl border border-[#E8DDC9] bg-[#F5F0E6]/80 p-4"
                >
                  <p className="text-[10px] uppercase tracking-widest text-[#A5AA91]">
                    {f.l}
                  </p>
                  <p className="mt-1 text-sm text-[#49382E]">{f.v}</p>
                </div>
              ))}
            </div>

            {/* Vidéo de la séquence sonore */}
            <div className="mt-8">
              <VideoPlayer video={trackVideo} />
            </div>

            {/* Comparaison */}
            <div className="mt-8 border-t border-[#E8DDC9] pt-6">
              <p className="text-xs uppercase tracking-[0.25em] text-[#49382E]/60">
                Comparer avec un autre son
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TRACKS.filter((t) => t.id !== activeId).map((t) => (
                  <button
                    key={t.id}
                    onClick={() =>
                      setCompare((c) => (c === t.id ? null : t.id))
                    }
                    className={
                      "rounded-full border px-4 py-2 text-xs transition-colors " +
                      (compare === t.id
                        ? "border-transparent text-[#F5F0E6]"
                        : "border-[#C6A66A] text-[#49382E] hover:bg-[#C6A66A]/15")
                    }
                    style={
                      compare === t.id ? { backgroundColor: t.hue } : undefined
                    }
                  >
                    {t.title}
                  </button>
                ))}
              </div>

              {compareTrack && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[track, compareTrack].map((t, i) => (
                    <div
                      key={t.id}
                      className="rounded-2xl border border-[#E8DDC9] bg-[#F5F0E6] p-5"
                    >
                      <p
                        className="text-[10px] uppercase tracking-widest"
                        style={{ color: t.hue }}
                      >
                        {i === 0 ? "Sélection" : "Comparaison"}
                      </p>
                      <p className="mt-1 font-serif text-lg text-[#49382E]">
                        {t.title}
                      </p>
                      <p className="mt-2 text-xs text-[#49382E]/60">
                        {t.frequency}
                      </p>
                      <p className="mt-1 text-xs text-[#49382E]/60">
                        {t.texture}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}