"use client";

import { useResteLancement } from "@/lib/lancement";

const deux = (n: number) => n.toString().padStart(2, "0");

export function BandeauLancement() {
  // Avant le montage de la page, le bandeau garde sa place, sans chiffres.
  const reste = useResteLancement();

  if (reste === 0) return null;

  const s = Math.floor((reste ?? 0) / 1000);
  const blocs = [
    { valeur: Math.floor(s / 86400), unite: "j" },
    { valeur: Math.floor(s / 3600) % 24, unite: "h" },
    { valeur: Math.floor(s / 60) % 60, unite: "min" },
    { valeur: s % 60, unite: "s" },
  ];

  return (
    <div className="sticky top-0 z-50 bg-[radial-gradient(120%_150%_at_0%_0%,#8a2b2b_0%,#5a1616_52%,#2e0b0b_100%)] px-3 py-2.5 text-center text-xs text-white shadow-[0_10px_24px_-14px_rgba(90,22,22,0.7)] sm:text-sm">
      <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 sm:gap-x-3">
        <span className="font-medium">Fin de l’offre de lancement 2027</span>
        <span
          className="flex gap-1.5 font-semibold tabular-nums sm:gap-2"
          role="timer"
        >
          {blocs.map(({ valeur, unite }) => (
            <span key={unite}>
              {reste === null ? "––" : deux(valeur)}
              <span className="ml-px font-normal text-white/70">{unite}</span>
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}
