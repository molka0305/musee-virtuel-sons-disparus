import { useState } from "react";
import type { PageId } from "@/App";
import { ROOMS, ARTIFACTS } from "@/data/collection";
import { PHOTOS, VIDEOS } from "@/data/media";
import { PhotoFrame } from "@/components/PhotoFrame";
import { VideoPlayer } from "@/components/VideoPlayer";

export function Voyage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  const [active, setActive] = useState(ROOMS[0].id);
  const room = ROOMS.find((r) => r.id === active)!;
  const roomArtifacts = ARTIFACTS.filter((a) => room.artifacts.includes(a.id));
  const roomIndex = ROOMS.findIndex((r) => r.id === active);
  const roomPhoto = PHOTOS[roomIndex % PHOTOS.length];
  const roomVideo = VIDEOS[roomIndex % VIDEOS.length];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <header className="mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.3em] text-[#A5AA91]">
          Voyage · Les salles de la mémoire
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-[#49382E] md:text-5xl">
          Le plan du musée
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#49382E]/70">
          Six salles, six atmosphères. Sélectionnez un espace sur le plan pour
          découvrir son univers, son ambiance et les objets qui y sont conservés.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Plan architectural */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-[#E8DDC9] bg-[#E8DDC9]/40 p-6 shadow-sm">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#49382E]/60">
              Plan interactif
            </p>
            <div className="grid grid-cols-2 gap-3">
              {ROOMS.map((r, i) => {
                const isActive = r.id === active;
                return (
                  <button
                    key={r.id}
                    onClick={() => setActive(r.id)}
                    className={
                      "relative flex h-28 flex-col justify-between rounded-xl border p-4 text-left transition-all " +
                      (isActive
                        ? "border-transparent shadow-md"
                        : "border-[#E8DDC9] bg-[#F5F0E6] hover:border-[#C6A66A] hover:shadow-sm")
                    }
                    style={
                      isActive
                        ? { backgroundColor: r.hue, color: "#F5F0E6" }
                        : undefined
                    }
                  >
                    <span
                      className="text-[10px] uppercase tracking-widest"
                      style={{ color: isActive ? "#F5F0E6cc" : "#A5AA91" }}
                    >
                      Salle {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-sm leading-tight">
                      {r.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Photographie de la salle */}
          <div className="mt-6">
            <PhotoFrame photo={roomPhoto} />
          </div>
        </div>

        {/* Détail de la salle */}
        <div className="lg:col-span-7">
          <div
            className="relative overflow-hidden rounded-3xl border border-[#E8DDC9] p-8 shadow-sm md:p-10"
            style={{ backgroundColor: room.hue + "12" }}
          >
            <div
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-20 blur-3xl"
              style={{ backgroundColor: room.accent }}
            />
            <div className="relative">
              <p
                className="text-xs uppercase tracking-[0.3em]"
                style={{ color: room.hue }}
              >
                {room.subtitle}
              </p>
              <h2 className="mt-3 font-serif text-3xl text-[#49382E] md:text-4xl">
                {room.name}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#49382E]/75">
                {room.intro}
              </p>

              {/* Vidéo d'ambiance de la salle */}
              <div className="mt-8">
                <VideoPlayer video={roomVideo} />
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {roomArtifacts.map((a) => (
                  <div
                    key={a.id}
                    className="rounded-2xl border border-[#E8DDC9] bg-[#F5F0E6]/80 p-5"
                  >
                    <div
                      className="mb-3 flex h-20 items-center justify-center rounded-lg"
                      style={{ backgroundColor: a.hue + "22" }}
                    >
                      <span
                        className="font-serif text-3xl"
                        style={{ color: a.hue }}
                      >
                        ♪
                      </span>
                    </div>
                    <p className="font-serif text-lg text-[#49382E]">
                      {a.name}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-[#49382E]/50">
                      {a.year} · {a.sound}
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate("archives")}
                className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm text-[#F5F0E6] shadow-sm transition-transform hover:translate-x-1"
                style={{ backgroundColor: room.hue }}
              >
                Consulter les fiches dans les Archives →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}