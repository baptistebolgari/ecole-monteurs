"use client";

import { useEffect, useRef } from "react";

/**
 * Extrait en boucle d’un module, sans le son. Il ne se charge et ne joue que
 * lorsqu’il est visible à l’écran.
 */
export function ModuleClip({
  module,
  height,
  label,
}: {
  module: number | "ia";
  /** Hauteur de la vidéo, pour une largeur de 800 px. */
  height: number;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Mouvement réduit : pas de lecture automatique, l’image reste et on peut lancer.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const vue = new IntersectionObserver(
      ([entree]) => {
        // Une carte repliée « touche » encore l’écran : seule la part visible compte.
        if (entree.intersectionRatio >= 0.2) {
          video.play().catch(() => {});
        } else {
          video.pause();
          video.currentTime = 0;
        }
      },
      { threshold: [0, 0.2, 0.5] },
    );
    vue.observe(video);
    return () => vue.disconnect();
  }, []);

  return (
    <div className="w-full overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_14px_30px_-18px_rgba(20,17,16,0.4)]">
      <video
        ref={ref}
        src={`/modules/module-${module}.mp4`}
        poster={`/modules/module-${module}.webp`}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        className="block w-full"
        style={{ aspectRatio: `800 / ${height}` }}
      />
    </div>
  );
}
