import { useEffect, useRef, useState } from "react";
import { TIMELINE } from "@/data/collection";
import { PHOTOS, VIDEOS } from "@/data/media";
import { VideoPlayer } from "@/components/VideoPlayer";

const F = {
  bordeaux: "#2b1519",
  bordeauxLight: "#48252c",
  or: "#b08d4a",
  orClair: "#d4b068",
  creme: "#f4ece0",
  cremeFonce: "#e6d9c3",
  texte: "#3a2a22",
  muted: "#78685c",
};

export function Timeline() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [trackProgress, setTrackProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const track = trackRef.current;
      if (track) {
        const rect = track.getBoundingClientRect();
        const vh = window.innerHeight;
        const total = rect.height;
        const visible = Math.min(Math.max(vh * 0.5 - rect.top, 0), total);
        setTrackProgress((visible / total) * 100);
      }

      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const inView = r.top < window.innerHeight * 0.8 && r.bottom > 0;
        if (inView) {
          el.classList.add("visible");
          setActive((prev) => (prev !== i ? i : prev));
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (i: number) => {
    itemRefs.current[i]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <div
      className="font-serif"
      style={{ backgroundColor: F.creme, color: F.texte }}
    >
      {/* ============ HERO ============ */}
      <section
        className="relative flex min-h-[560px] items-center justify-center overflow-hidden text-center"
        style={{
          background: `linear-gradient(rgba(43,21,25,.88), rgba(43,21,25,.95)), radial-gradient(circle at 30% 30%, ${F.or}55, transparent 55%), radial-gradient(circle at 70% 70%, ${F.bordeauxLight}, ${F.bordeaux})`,
          borderBottom: `4px solid ${F.or}`,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at center, ${F.or}2e, transparent 60%)`,
            animation: "friseGlow 7s ease-in-out infinite alternate",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(43,21,25,.2), transparent)",
          }}
        />
        <div
          className="relative z-10 max-w-3xl px-6 py-14"
          style={{ animation: "heroReveal 1.3s ease both" }}
        >
          <p
            className="text-[10px] font-semibold uppercase"
            style={{ letterSpacing: "5px", color: F.orClair }}
          >
            Le Musée des Sons Disparus
          </p>
          <h1
            className="my-8 font-serif leading-[0.9]"
            style={{ fontSize: "clamp(56px, 10vw, 120px)", color: F.creme }}
          >
            Le Temps
            <br />
            <span style={{ color: F.orClair, fontStyle: "italic" }}>
              du Son
            </span>
          </h1>
          <p
            className="mx-auto max-w-2xl font-serif leading-relaxed"
            style={{ fontSize: "22px", color: F.cremeFonce }}
          >
            Cent cinquante ans d'inventions qui ont transformé notre manière
            d'écouter, de conserver et de partager le monde sonore.
          </p>
          <button
            onClick={() => scrollTo(0)}
            className="mt-9 inline-block border px-8 py-4 text-[10px] uppercase transition-all hover:-translate-y-1"
            style={{
              borderColor: F.or,
              color: F.orClair,
              letterSpacing: "3px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = F.or;
              e.currentTarget.style.color = F.bordeaux;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = F.orClair;
            }}
          >
            Commencer la traversée
          </button>
        </div>
        <p
          className="absolute bottom-7 left-0 right-0 text-center text-[9px] uppercase"
          style={{ letterSpacing: "4px", color: F.orClair }}
        >
          1857 — 1999 · Huit étapes décisives
        </p>
      </section>

      {/* ============ INTRODUCTION ============ */}
      <section className="px-6 py-24 text-center md:px-16">
        <p
          className="text-[9px] font-bold uppercase"
          style={{ letterSpacing: "4px", color: F.or }}
        >
          Chronologie
        </p>
        <h2
          className="mx-auto mt-6 max-w-3xl font-serif leading-tight"
          style={{ fontSize: "clamp(34px, 5.5vw, 65px)", color: F.bordeaux }}
        >
          Une histoire faite de{" "}
          <span style={{ fontStyle: "italic", color: F.or }}>vibrations</span>
        </h2>
        <p
          className="mx-auto mt-8 max-w-3xl font-serif leading-relaxed"
          style={{ fontSize: "21px", color: F.muted }}
        >
          Du phonautographe au partage en ligne, chaque étape a redéfini notre
          rapport au son. Faites défiler pour révéler la progression de la
          mémoire sonore.
        </p>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { n: "1857", l: "Première trace" },
            { n: "1877", l: "Première écoute" },
            { n: "1963", l: "Enregistrement personnel" },
            { n: "1999", l: "Dématérialisation" },
          ].map((s) => (
            <div
              key={s.n}
              className="px-3 py-6"
              style={{
                borderTop: `1px solid ${F.or}`,
                borderBottom: `1px solid ${F.cremeFonce}`,
              }}
            >
              <strong
                className="block font-serif"
                style={{ fontSize: "40px", color: F.bordeaux }}
              >
                {s.n}
              </strong>
              <span
                className="mt-2 block text-[10px] uppercase"
                style={{ color: F.muted, letterSpacing: "2px" }}
              >
                {s.l}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ============ SÉQUENCE VIDÉO HISTORIQUE ============ */}
      <section className="px-6 pb-24 md:px-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="text-[9px] font-bold uppercase"
              style={{ letterSpacing: "4px", color: F.or }}
            >
              Séquence d'archives
            </p>
            <h2
              className="mt-5 font-serif leading-tight"
              style={{ fontSize: "clamp(30px, 4vw, 44px)", color: F.bordeaux }}
            >
              Le sillon du disque
            </h2>
            <p
              className="mt-5 font-serif leading-relaxed"
              style={{ fontSize: "19px", color: F.muted }}
            >
              Reconstitution animée du geste fondateur de l'ère du disque :
              l'aiguille posée sur la spirale gravée, tour après tour.
            </p>
          </div>
          <div className="lg:col-span-7">
            <VideoPlayer video={VIDEOS[2]} />
          </div>
        </div>
      </section>

      {/* ============ TIMELINE ============ */}
      <section
        className="px-6 py-24 md:px-16"
        style={{
          background: `radial-gradient(circle at 50% 20%, ${F.or}14, transparent 50%), #eee3d2`,
        }}
      >
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p
            className="text-[9px] font-bold uppercase"
            style={{ letterSpacing: "4px", color: F.or }}
          >
            La ligne du temps
          </p>
          <h2
            className="my-6 font-serif leading-tight"
            style={{ fontSize: "clamp(34px, 5.5vw, 65px)", color: F.bordeaux }}
          >
            Huit{" "}
            <span style={{ fontStyle: "italic", color: F.or }}>révolutions</span>{" "}
            sonores
          </h2>
          <p
            className="mx-auto max-w-2xl font-serif leading-relaxed"
            style={{ fontSize: "21px", color: F.muted }}
          >
            Chaque étape est un jalon : une invention, un geste, une
            conséquence sur la société.
          </p>
        </div>

        {/* Compteur sticky */}
        <div
          className="sticky top-4 z-20 mx-auto mb-14 flex max-w-3xl items-center gap-5 px-6 py-4"
          style={{
            backgroundColor: "rgba(43,21,25,.95)",
            color: F.orClair,
            border: `1px solid ${F.or}4d`,
            boxShadow: "0 8px 25px rgba(43,21,25,.1)",
            backdropFilter: "blur(10px)",
          }}
        >
          <span
            className="whitespace-nowrap text-[9px] uppercase"
            style={{ letterSpacing: "2px" }}
          >
            Étape {active + 1} / {TIMELINE.length}
          </span>
          <div
            className="h-[3px] flex-1"
            style={{ backgroundColor: "rgba(255,255,255,.15)" }}
          >
            <div
              className="h-full transition-all duration-500"
              style={{
                width: `${((active + 1) / TIMELINE.length) * 100}%`,
                backgroundColor: F.orClair,
              }}
            />
          </div>
          <span
            className="whitespace-nowrap font-serif text-sm"
            style={{ color: F.orClair }}
          >
            {TIMELINE[active].year}
          </span>
        </div>

        {/* Ligne du temps */}
        <div className="relative mx-auto max-w-6xl pb-6">
          <div
            ref={trackRef}
            className="absolute bottom-0 left-1/2 top-0 w-[2px] -translate-x-1/2"
            style={{ backgroundColor: `${F.or}40` }}
          >
            <div
              className="absolute left-0 top-0 w-full transition-[height] duration-150"
              style={{
                height: `${trackProgress}%`,
                background: `linear-gradient(to bottom, ${F.orClair}, ${F.or})`,
                boxShadow: `0 0 12px ${F.or}66`,
              }}
            />
          </div>

          {TIMELINE.map((t, i) => {
            const isEven = i % 2 === 0;
            const isActive = i === active;
            const photo = PHOTOS[i % PHOTOS.length];
            return (
              <div
                key={t.year}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className={
                  "timeline-item relative w-full pb-20 opacity-25 transition-all duration-700 md:w-1/2 md:pb-24 " +
                  (isEven ? "md:pr-14 md:text-right" : "md:ml-[50%] md:pl-14")
                }
                style={{ transform: "translateY(40px)" }}
              >
                {/* Node */}
                <div
                  className={
                    "absolute top-9 z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-500 " +
                    (isEven
                      ? "right-0 translate-x-1/2 md:-right-6 md:translate-x-1/2"
                      : "left-0 -translate-x-1/2 md:-left-6 md:-translate-x-1/2")
                  }
                  style={{
                    borderColor: F.or,
                    backgroundColor: isActive ? F.bordeaux : F.creme,
                    color: isActive ? F.orClair : F.bordeaux,
                    boxShadow: isActive
                      ? `0 0 0 8px ${F.or}1f, 0 0 25px ${F.or}4d`
                      : undefined,
                    transform: isActive
                      ? "translateX(-50%) scale(1.1)"
                      : undefined,
                  }}
                >
                  <span
                    className="font-serif font-bold"
                    style={{ fontSize: "18px" }}
                  >
                    {t.year.slice(2)}
                  </span>
                </div>

                {/* Card */}
                <div
                  className="overflow-hidden transition-shadow duration-500"
                  style={{
                    backgroundColor: "#fffaf1",
                    border: `1px solid ${F.cremeFonce}`,
                    boxShadow: isActive
                      ? "0 20px 50px rgba(43,21,25,.15)"
                      : "0 15px 40px rgba(43,21,25,.08)",
                  }}
                >
                  {/* Photographie d'archive */}
                  <div
                    className="group relative h-56 overflow-hidden md:h-72"
                    style={{ backgroundColor: F.bordeaux }}
                  >
                    <div
                      className="flex h-full w-full items-center justify-center transition-transform duration-1000 group-hover:scale-105"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, ${photo.hue}66, transparent 60%), linear-gradient(135deg, ${F.bordeaux}, ${F.bordeauxLight})`,
                      }}
                    >
                      <span
                        className="font-serif italic"
                        style={{
                          fontSize: "clamp(60px, 8vw, 90px)",
                          color: F.orClair,
                          opacity: 0.85,
                        }}
                      >
                        {t.year}
                      </span>
                    </div>
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{ boxShadow: "inset 0 0 90px rgba(0,0,0,.5)" }}
                    />
                    <span
                      className="absolute left-5 top-5 font-serif"
                      style={{ fontSize: "42px", color: F.creme }}
                    >
                      {t.year}
                    </span>
                    <span
                      className="absolute bottom-5 left-5 text-[9px] uppercase"
                      style={{ letterSpacing: "3px", color: F.orClair }}
                    >
                      {t.title}
                    </span>
                    <span
                      className="absolute right-5 top-5 rounded-full px-3 py-1 text-[9px] uppercase tracking-widest"
                      style={{
                        backgroundColor: "rgba(244,236,224,.85)",
                        color: F.bordeaux,
                      }}
                    >
                      Archive · {photo.year}
                    </span>
                  </div>

                  {/* Contenu */}
                  <div className="p-8">
                    <p
                      className="text-[9px] font-bold uppercase"
                      style={{ letterSpacing: "3px", color: F.or }}
                    >
                      Innovation · {t.year}
                    </p>
                    <h3
                      className="my-4 font-serif leading-tight"
                      style={{ fontSize: "34px", color: F.bordeaux }}
                    >
                      {t.title}
                    </h3>
                    <p
                      className="text-[13px] leading-relaxed"
                      style={{ color: F.muted }}
                    >
                      {t.description}
                    </p>

                    <div
                      className="mt-6 grid gap-2 p-5 font-serif"
                      style={{
                        backgroundColor: F.creme,
                        borderLeft: `2px solid ${F.or}`,
                        fontSize: "16px",
                        lineHeight: 1.5,
                        color: F.texte,
                      }}
                    >
                      <span>
                        <strong style={{ color: F.or }}>Innovation —</strong>{" "}
                        {t.innovation}
                      </span>
                      <span>
                        <strong style={{ color: F.or }}>Impact —</strong>{" "}
                        {t.impact}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============ FINALE ============ */}
      <section
        className="px-6 py-24 text-center md:px-16"
        style={{
          background: `linear-gradient(rgba(43,21,25,.92), rgba(43,21,25,.96)), radial-gradient(circle at 50% 50%, ${F.or}33, transparent 60%)`,
          borderTop: `4px solid ${F.or}`,
        }}
      >
        <p
          className="text-[9px] font-bold uppercase"
          style={{ letterSpacing: "4px", color: F.orClair }}
        >
          Épilogue
        </p>
        <h2
          className="mx-auto mt-6 max-w-3xl font-serif leading-tight"
          style={{ fontSize: "clamp(34px, 5.5vw, 65px)", color: F.creme }}
        >
          Le son continue de{" "}
          <span style={{ fontStyle: "italic", color: F.orClair }}>
            disparaître
          </span>
        </h2>
        <p
          className="mx-auto mt-8 max-w-2xl font-serif leading-relaxed"
          style={{ fontSize: "21px", color: F.cremeFonce }}
        >
          Chaque époque abandonne un peu de son paysage sonore. Ce musée en
          conserve la trace, pour que la mémoire ne s'efface pas.
        </p>
      </section>

      <style>{`
        @keyframes friseGlow {
          from { opacity: .6; }
          to { opacity: 1; }
        }
        @keyframes heroReveal {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .timeline-item.visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </div>
  );
}