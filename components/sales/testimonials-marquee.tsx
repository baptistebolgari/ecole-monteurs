import { Star } from "lucide-react";
import { TEMOIGNAGES } from "@/lib/presentation-temoignages";

type Avis = { nom: string; texte: string; promo?: string; note: number };

// Avis de la page vidéo (VSL), sans les deux qui parlent des coachings et de la
// communauté.
const AVIS_VSL: Avis[] = [
  { nom: "Theo", promo: "Promo Novembre 2024", note: 5, texte: "Baptiste explique le pourquoi de chaque technique. On comprend vraiment, on ne fait pas que copier." },
  { nom: "Aurelie", promo: "Promo Juin 2024", note: 4.5, texte: "J’avais déjà des bases mais je stagnais. Baptiste m’a donné les outils concrets pour enfin facturer sérieusement." },
  { nom: "Lucie", promo: "Promo Octobre 2024", note: 5, texte: "Complète et bien organisée. Les modules sur l’analyse de contenu ont complètement changé la façon dont je regarde des vidéos." },
  { nom: "Julie", promo: "Promo Août 2024", note: 4.5, texte: "Baptiste sait vraiment comment transmettre. Même les concepts complexes deviennent accessibles. Formation au top." },
  { nom: "Romain", promo: "Promo Juillet 2024", note: 5, texte: "En partant de zéro, portfolio construit en 6 semaines. La méthode de Baptiste est progressive et adaptée aux débutants." },
  { nom: "Maxime", promo: "Promo Avril 2025", note: 5, texte: "Je cherchais une méthode sérieuse pour me professionnaliser, portée par quelqu’un qui exerce vraiment le métier. Baptiste correspondait exactement à ce que je cherchais. Je recommande." },
];

// Verbatims de la page de présentation qui ne portent pas sur les coachings.
const NOMS = ["Alain", "Myriam", "Pierre-Davy", "Nico", "Rob", "M. P."];
const AVIS_SONDAGES: Avis[] = TEMOIGNAGES.filter((t) =>
  NOMS.includes(t.nom),
).map((t) => ({ nom: t.nom, texte: t.texte, note: t.note ?? 5 }));

function Carte({ avis, copie }: { avis: Avis; copie: boolean }) {
  return (
    <li
      aria-hidden={copie ? true : undefined}
      className={`mr-2.5 flex w-[220px] shrink-0 flex-col rounded-2xl border border-t-[3px] border-border border-t-brand bg-card p-3.5 sm:mr-4 sm:w-[300px] sm:rounded-3xl sm:border-t-4 sm:p-5 ${copie ? "edm-copie" : ""}`}
    >
      <p className="text-[13px] font-semibold text-foreground sm:text-sm">
        {avis.nom}
      </p>
      {avis.promo && (
        <p className="text-[11px] text-muted-foreground italic sm:text-xs">
          {avis.promo}
        </p>
      )}
      <p className="mt-2 grow text-xs leading-relaxed text-foreground/85 sm:mt-3 sm:text-sm">
        {avis.texte}
      </p>
      <div
        className="mt-3 flex gap-0.5"
        role="img"
        aria-label={`${String(avis.note).replace(".", ",")} sur 5`}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="relative size-3 sm:size-4">
            <Star className="absolute inset-0 size-full text-muted-foreground/30" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${Math.min(Math.max(avis.note - i, 0), 1) * 100}%` }}
            >
              <Star className="size-3 max-w-none fill-[#f5b301] text-[#f5b301] sm:size-4" />
            </span>
          </span>
        ))}
      </div>
    </li>
  );
}

function Rangee({ avis, inverse }: { avis: Avis[]; inverse?: boolean }) {
  return (
    <div className="edm-rangee group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <ul
        className="edm-glisse flex w-max group-hover:[animation-play-state:paused]"
        style={{ animationDirection: inverse ? "reverse" : "normal" }}
      >
        {[false, true].map((copie) =>
          avis.map((a) => (
            <Carte key={`${copie}-${a.nom}`} avis={a} copie={copie} />
          )),
        )}
      </ul>
    </div>
  );
}

export function TestimonialsMarquee({
  titre = true,
}: {
  /** Masque le titre quand un autre bloc le porte déjà. */
  titre?: boolean;
} = {}) {
  return (
    <section className={titre ? "py-12 sm:py-16" : "pt-4 pb-6"}>
      <style>{`
        .edm-glisse{animation:edm-glisse 60s linear infinite;will-change:transform}
        @keyframes edm-glisse{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @media (prefers-reduced-motion:reduce){
          .edm-glisse{animation:none}
          .edm-copie{display:none}
          .edm-rangee{overflow-x:auto;mask-image:none;-webkit-mask-image:none}
        }
      `}</style>
      {titre && (
        <h2 className="mb-7 px-4 text-center text-3xl font-medium tracking-tighter text-foreground sm:text-4xl">
          Les retours de nos <span className="hl">étudiants</span>
        </h2>
      )}
      <div className="space-y-2.5 sm:space-y-4">
        <Rangee avis={AVIS_VSL} />
        <Rangee avis={AVIS_SONDAGES} inverse />
      </div>
    </section>
  );
}
