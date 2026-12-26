import { useState } from "react";
import { getPhoto } from "@/lib/media";

/**
 * Cadre photographique muséal : affiche une photographie réelle avec
 * légende, source et licence. En cas d'échec de chargement, un
 * remplacement élégant est affiché.
 */
export function PhotoFrame({
  id,
  ratio = "aspect-[4/3]",
  legende = true,
  className = "",
}: {
  id: string;
  ratio?: string;
  legende?: boolean;
  className?: string;
}) {
  const photo = getPhoto(id);
  const [failed, setFailed] = useState(false);

  if (!photo) return null;

  return (
    <figure className={"overflow-hidden rounded-xl border border-[#B79552]/40 bg-[#E8DCC4] " + className}>
      <div className={"relative w-full " + ratio}>
        {!failed ? (
          <img
            src={photo.url}
            alt={photo.legende}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#EDE3D2] p-4 text-center">
            <span className="font-serif text-3xl text-[#B79552]">◈</span>
            <span className="text-xs uppercase tracking-widest text-[#9B7950]">
              Photographie indisponible
            </span>
            <span className="text-[10px] text-[#302721]/50">{photo.legende}</span>
          </div>
        )}
      </div>
      {legende && (
        <figcaption className="border-t border-[#B79552]/30 bg-[#F5F0E6] px-4 py-3">
          <p className="text-xs leading-relaxed text-[#302721]/80">{photo.legende}</p>
          <p className="mt-1 text-[10px] uppercase tracking-widest text-[#9B7950]">
            {photo.source} · {photo.licence}
          </p>
        </figcaption>
      )}
    </figure>
  );
}