import { useEffect, useRef, useState } from "react";
import { getCtx, playSequence } from "@/lib/audio";

interface Station {
  freq: number;
  year: string;
  name: string;
  description: string;
  habit: string;
  fact: string;
  subtitle: string;
  colors: [string, string];
  melody: () => void;
}

const STATIONS: Station[] = [
  {
    freq: 20,
    year: "1920",
    name: "La valse du salon",
    description:
      "Une valse au piano, diffusée depuis un studio parisien. Le son grésille, mais la famille se tait pour l'écouter.",
    habit: "On se réunit le soir autour du poste, comme autour d'un feu.",
    fact: "En 1920, on payait une redevance pour posséder un poste de radio.",
    subtitle: "« … et maintenant, mesdames et messieurs, une valse de Chopin… »",
    colors: ["#3a1f14", "#8a6f3a"],
    melody: () =>
      playSequence([
        { f: 523, d: 0.4 }, { f: 587, d: 0.4 }, { f: 659, d: 0.4 },
        { f: 698, d: 0.4 }, { f: 659, d: 0.4 }, { f: 587, d: 0.4 },
        { f: 523, d: 0.8 },
      ]),
  },
  {
    freq: 45,
    year: "1950",
    name: "Le swing du dancing",
    description:
      "Un orchestre de swing, capté en direct d'une salle de bal. Les cuivres brillent, les couples dansent.",
    habit: "On écoute en dansant, la radio devient un orchestre à domicile.",
    fact: "Les premiers transistors portables apparaissent à la fin des années 1950.",
    subtitle: "« … et l'orchestre continue, ne partez pas, on revient dans un instant… »",
    colors: ["#4a2a10", "#c9a24a"],
    melody: () =>
      playSequence([
        { f: 392, d: 0.25, t: "square" }, { f: 494, d: 0.25, t: "square" },
        { f: 587, d: 0.25, t: "square" }, { f: 494, d: 0.25, t: "square" },
        { f: 392, d: 0.5, t: "square" },
      ]),
  },
  {
    freq: 70,
    year: "1970",
    name: "Le funk de la discothèque",
    description:
      "Une basse ronde, des cuivres serrés, une voix qui appelle à danser. Le disco envahit les ondes.",
    habit: "On enregistre l'émission sur cassette pour la réécouter en voiture.",
    fact: "Le walkman, inventé en 1979, rend la musique totalement personnelle.",
    subtitle: "« … c'est le tube de l'été, on le réécoute ensemble… »",
    colors: ["#5a1a2a", "#e0a040"],
    melody: () =>
      playSequence([
        { f: 220, d: 0.3, t: "sawtooth" }, { f: 220, d: 0.3, t: "sawtooth" },
        { f: 330, d: 0.3, t: "sawtooth" }, { f: 440, d: 0.3, t: "sawtooth" },
        { f: 330, d: 0.6, t: "sawtooth" },
      ]),
  },
  {
    freq: 95,
    year: "1990",
    name: "Le synthé pop",
    description:
      "Des nappes de synthétiseur, une boîte à rythmes, une voix filtrée. La pop devient électronique.",
    habit: "On zappe d'une station à l'autre, la radio devient un flux permanent.",
    fact: "Le CD remplace peu à peu la cassette dans les foyers des années 1990.",
    subtitle: "« … le nouveau single, en exclusivité sur cette station… »",
    colors: ["#2a1a4a", "#b060c0"],
    melody: () =>
      playSequence([
        { f: 440, d: 0.3, t: "triangle" }, { f: 554, d: 0.3, t: "triangle" },
        { f: 659, d: 0.3, t: "triangle" }, { f: 880, d: 0.6, t: "triangle" },
      ]),
  },
];

export function Ressentir() {
  const [dial, setDial] = useState(0);
  const [captured, setCaptured] = useState<Set<string>>(new Set());
  const [playing, setPlaying] = useState(false);
  const [noiseGain, setNoiseGain] = useState(0);
  const dragging = useRef(false);
  const lastY = useRef(0);
  const noiseRef = useRef<{ stop: () => void } | null>(null);

  const nearest = STATIONS.reduce((best, s) =>
    Math.abs(s.freq - dial) < Math.abs(best.freq - dial) ? s : best
  );
  const distance = Math.abs(nearest.freq - dial);
  const onStation = distance < 4;

  // Parasites : volume inversement proportionnel à la distance
  useEffect(() => {
    const target = onStation ? 0 : Math.min(0.18, distance / 100);
    setNoiseGain(target);
  }, [distance, onStation]);

  // Jouer les parasites en continu
  useEffect(() => {
    if (noiseGain <= 0.001) {
      noiseRef.current?.stop();
      noiseRef.current = null;
      return;
    }
    if (noiseRef.current) return;
    const c = getCtx();
    const bufferSize = c.sampleRate * 2;
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1200;
    const gain = c.createGain();
    gain.gain.value = noiseGain;
    src.connect(filter).connect(gain).connect(c.destination);
    src.start();
    noiseRef.current = {
      stop: () => {
        try { src.stop(); } catch { /* noop */ }
        src.disconnect();
      },
    };
    return () => {
      noiseRef.current?.stop();
      noiseRef.current = null;
    };
  }, [noiseGain]);

  // Mélodie de la station
  useEffect(() => {
    if (!playing || !onStation) return;
    nearest.melody();
    const id = setInterval(() => nearest.melody(), 4000);
    return () => clearInterval(id);
  }, [playing, onStation, nearest]);

  // Capturer la station
  useEffect(() => {
    if (onStation && playing) {
      setCaptured((s) => new Set(s).add(nearest.year));
    }
  }, [onStation, playing, nearest]);

  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setDial((d) => Math.max(0, Math.min(100, d - e.deltaY * 0.1)));
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp" || e.key === "ArrowRight")
      setDial((d) => Math.min(100, d + 2));
    if (e.key === "ArrowDown" || e.key === "ArrowLeft")
      setDial((d) => Math.max(0, d - 2));
  };
  const onDown = (e: React.PointerEvent) => {
    dragging.current = true;
    lastY.current = e.clientY;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dy = lastY.current - e.clientY;
    lastY.current = e.clientY;
    setDial((d) => Math.max(0, Math.min(100, d + dy * 0.4)));
  };
  const onUp = () => { dragging.current = false; };

  const allCaptured = captured.size === STATIONS.length;

  return (
    <div className="bg-[#F3EBDD]">
      {/* ===== EN-TÊTE ===== */}
      <section className="bg-[#35151D] px-5 py-16 text-center text-[#F3EBDD]">
        <p className="text-xs uppercase tracking-[0.4em] text-[#B79552]">
          Salle IV · Ressentir
        </p>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl">Le Voyage des Ondes</h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#F3EBDD]/80">
          Tournez le bouton pour syntoniser quatre époques. Entre deux stations,
          les parasites vous guident.
        </p>
      </section>

      {/* ===== RADIO ===== */}
      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
          {/* Radio */}
          <div className="lg:col-span-5">
            <div
              className="rounded-3xl border-4 border-[#B79552]/70 p-6 shadow-2xl"
              style={{ background: "linear-gradient(180deg, #5a3a24, #2e1c11)" }}
            >
              {/* Cadran */}
              <div className="rounded-xl border-2 border-[#B79552]/50 bg-[#F3EBDD] p-4">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#35151D]/60">
                  <span>1920</span><span>1950</span><span>1970</span><span>1990</span>
                </div>
                <div className="relative mt-2 h-3 rounded-full bg-[#35151D]/20">
                  {STATIONS.map((s) => (
                    <span
                      key={s.year}
                      className="absolute top-1/2 h-4 w-1 -translate-y-1/2 rounded-full bg-[#B79552]"
                      style={{ left: `${s.freq}%` }}
                    />
                  ))}
                  <span
                    className="absolute top-1/2 h-5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#35151D] shadow"
                    style={{ left: `${dial}%` }}
                  />
                </div>
                <p className="mt-3 text-center font-serif text-lg text-[#35151D]">
                  {onStation ? nearest.year : "— parasites —"}
                </p>
              </div>

              {/* Bouton rotatif */}
              <div className="mt-6 flex items-center justify-center">
                <button
                  onPointerDown={onDown}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                  onWheel={onWheel}
                  onKeyDown={onKey}
                  tabIndex={0}
                  aria-label="Bouton de syntonisation"
                  className="relative h-32 w-32 cursor-grab rounded-full border-4 border-[#B79552] shadow-xl active:cursor-grabbing focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B79552]/50"
                  style={{
                    background: "radial-gradient(circle at 35% 30%, #8a6f3a, #35151D)",
                    transform: `rotate(${dial * 3.6}deg)`,
                  }}
                >
                  <span className="absolute left-1/2 top-3 h-6 w-1 -translate-x-1/2 rounded-full bg-[#F3EBDD]" />
                </button>
              </div>

              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  onClick={() => setPlaying((p) => !p)}
                  className="rounded-full bg-[#B79552] px-6 py-3 text-xs uppercase tracking-widest text-[#35151D] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3EBDD]"
                >
                  {playing ? "❚❚ Silence" : "▶ Allumer"}
                </button>
                <span className="text-xs text-[#F3EBDD]/70">
                  {captured.size}/4 captées
                </span>
              </div>
            </div>
          </div>

          {/* Décor + fiche */}
          <div className="lg:col-span-7">
            <div
              className="relative h-64 overflow-hidden rounded-3xl border border-[#B79552]/40 shadow-lg md:h-72"
              style={{
                background: `linear-gradient(135deg, ${nearest.colors[0]}, ${nearest.colors[1]})`,
                transition: "background 1s ease",
              }}
            >
              {/* Formes décoratives */}
              <svg viewBox="0 0 400 200" className="absolute inset-0 h-full w-full opacity-40">
                <circle cx="80" cy="100" r="60" fill="#F3EBDD" opacity="0.15">
                  <animate attributeName="r" values="60;70;60" dur="4s" repeatCount="indefinite" />
                </circle>
                <circle cx="320" cy="80" r="40" fill="#F3EBDD" opacity="0.1">
                  <animate attributeName="r" values="40;50;40" dur="3s" repeatCount="indefinite" />
                </circle>
                <path d="M0 160 Q100 120 200 160 T400 160" fill="none" stroke="#F3EBDD" strokeWidth="1" opacity="0.3" />
              </svg>

              <div className="relative z-10 flex h-full flex-col justify-end p-6 text-[#F3EBDD]">
                <p className="text-xs uppercase tracking-[0.3em] text-[#F3EBDD]/70">
                  {onStation ? nearest.year : "Recherche…"}
                </p>
                <h2 className="mt-1 font-serif text-3xl">
                  {onStation ? nearest.name : "Bruit de fond"}
                </h2>
                <p className="mt-2 max-w-lg text-sm italic text-[#F3EBDD]/85">
                  {onStation ? nearest.subtitle : "…crr… crr… aucune station…"}
                </p>
              </div>
            </div>

            {onStation && (
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#B79552]/40 bg-[#F3EBDD] p-5 shadow-sm">
                  <p className="text-[10px] uppercase tracking-widest text-[#B79552]">Ce qu'on entend</p>
                  <p className="mt-2 text-sm text-[#35151D]/80">{nearest.description}</p>
                </div>
                <div className="rounded-2xl border border-[#B79552]/40 bg-[#F3EBDD] p-5 shadow-sm">
                  <p className="text-[10px] uppercase tracking-widest text-[#B79552]">Une habitude</p>
                  <p className="mt-2 text-sm text-[#35151D]/80">{nearest.habit}</p>
                </div>
                <div className="rounded-2xl border border-[#B79552]/40 bg-[#F3EBDD] p-5 shadow-sm">
                  <p className="text-[10px] uppercase tracking-widest text-[#B79552]">Le saviez-vous ?</p>
                  <p className="mt-2 text-sm text-[#35151D]/80">{nearest.fact}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Message final */}
        {allCaptured && (
          <div className="mx-auto mt-12 max-w-2xl rounded-2xl border-2 border-[#B79552] bg-[#35151D] p-8 text-center text-[#F3EBDD] shadow-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
              Voyage accompli
            </p>
            <p className="mt-3 font-serif text-xl italic">
              « Vous avez traversé quatre époques. Chacune avait sa manière
              d'écouter le monde. La nôtre, plus silencieuse, se souvient encore. »
            </p>
          </div>
        )}
      </section>
    </div>
  );
}