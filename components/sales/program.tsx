import DotMatrixFeatureAccordion, {
  type DotMatrixFeature,
} from "@/components/ui/dot-matrix-feature-accordion";
import { ModuleClip } from "@/components/sales/module-clip";

function description(text: string, result: string) {
  return (
    <>
      {text}
      <span className="mt-2 block font-medium text-foreground">{result}</span>
    </>
  );
}

const features: DotMatrixFeature[] = [
  {
    id: "armes",
    title: "1. Enjeux et choix de tes armes",
    description: description(
      "Quel logiciel choisir selon ta situation, et les 4 niveaux de matériel, du minimum viable au niveau expert.",
      "À la fin, tu sais exactement avec quoi commencer, sans dépenser plus que nécessaire.",
    ),
    color: "#362a22",
    snippet: (
      <ModuleClip
        module={1}
        height={418}
        label="Le matériel et la configuration recommandée pour Premiere Pro"
      />
    ),
  },
  {
    id: "creativite",
    title: "2. Formate ton cerveau à la créativité",
    description: description(
      "La matrice ANCA pour la rétention, la technique de la bulle pour être créatif à la demande, et la méthode pour développer ton 3ème œil de monteur.",
      "À la fin, tu comprends ce qui retient un spectateur, et tu ne dépends plus de l’inspiration.",
    ),
    color: "#7b6353",
    snippet: (
      <ModuleClip
        module={2}
        height={450}
        label="Analyse d’une vidéo YouTube, puis de ses éléments visuels"
      />
    ),
  },
  {
    id: "bases",
    title: "3. Maîtrise les bases du montage",
    description: description(
      "Le logiciel repris de zéro, les bons réglages pour chaque projet, et une ressource pour utiliser n’importe quel effet même avec un ordinateur modeste.",
      "À la fin, tu es prêt à monter un projet de A à Z.",
    ),
    color: "#5c4739",
    snippet: (
      <ModuleClip
        module={3}
        height={446}
        label="Prise en main de l’espace de travail de Premiere Pro"
      />
    ),
  },
  {
    id: "vitesse",
    title: "4. Divise ton temps de montage par 2",
    description: description(
      "La méthode de l’armoire pour organiser tes projets, les raccourcis qui font gagner des heures, et comment dérusher une vidéo de 30 minutes en moins de 10 minutes.",
      "À la fin, les tâches répétitives vont vite, et tu gardes ton énergie pour la partie créative.",
    ),
    color: "#45362c",
    snippet: (
      <ModuleClip
        module={4}
        height={450}
        label="Réglage de la couleur d’un plan dans Premiere Pro"
      />
    ),
  },
  {
    id: "hypnose",
    title: "5. Le montage qui hypnotise ton audience",
    description: description(
      "L’art du cut (savoir exactement où couper), les overlays, le choix des B-rolls, et le sound design qui crée l’ambiance.",
      "À la fin, tu sais créer un montage qui retient les spectateurs jusqu’au bout.",
    ),
    color: "#8a7262",
    snippet: (
      <ModuleClip
        module={5}
        height={446}
        label="Montage d’un plan avec des effets sur la timeline"
      />
    ),
  },
  {
    id: "ia",
    title: "6. Démultiplie tes pouvoirs avec l’IA",
    description: description(
      "Les meilleurs outils du moment, des images cohérentes, des images fixes transformées en B-rolls, et la bonne musique trouvée vite.",
      "À la fin, tu crées les plans qui te manquaient, sans les tourner.",
    ),
    color: "#6b5445",
    snippet: (
      <ModuleClip
        module="ia"
        height={448}
        label="Des images et des B-rolls générés avec l’IA"
      />
    ),
  },
  {
    id: "formats",
    title: "7. Monte chaque type de vidéo",
    description: description(
      "Les codes de chaque format : short, storytelling, gaming, business, documentaire, vlog.",
      "À la fin, tu peux monter n’importe quel type de production en respectant ses codes.",
    ),
    color: "#2a201a",
    snippet: (
      <ModuleClip
        module={6}
        height={434}
        label="Les formats abordés : short, storytelling, gaming, business"
      />
    ),
  },
];

const bonuses = [
  {
    title: "La boîte à outils",
    text: "Les meilleures ressources pour trouver tes B-rolls, musiques, effets sonores, overlays, templates et plugins. Fini les heures perdues à chercher.",
  },
  {
    title: "Le montage d’une intro Marketing Mania, de A à Z",
    text: "Tu regardes par-dessus mon épaule pendant que je transforme un rush brut en introduction pour une chaîne à 485 000 abonnés.",
  },
];

export function Program() {
  return (
    <div id="programme" className="w-full">
      <DotMatrixFeatureAccordion
        className="pb-6! sm:pb-8!"
        interval={10000}
        bare
        features={features}
        heading={
          <>
            À l’intérieur de <span className="hl">l’École</span>
            <span className="mt-2 block text-[15px] font-normal leading-snug tracking-normal text-muted-foreground">
              6 modules de montage et 1 module IA, avec les étapes à suivre
              sous chaque vidéo.
            </span>
          </>
        }
      />
      <div className="mx-auto grid w-full max-w-3xl gap-4 px-4 pb-4 sm:grid-cols-2">
        {bonuses.map((bonus, index) => (
          <div
            key={bonus.title}
            className="rounded-3xl border border-border bg-card p-5 sm:p-6"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-light">
              Bonus {index + 1}
            </span>
            <h3 className="mt-1 text-lg font-semibold text-foreground">
              {bonus.title}
            </h3>
            <p className="mt-2 text-muted-foreground">{bonus.text}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto w-full max-w-3xl px-4 pb-4">
        <div className="rounded-3xl border border-border bg-card p-5 text-center sm:p-6">
          <h3 className="text-lg font-semibold text-foreground">
            Un <span className="accent-serif">certificat</span> à la fin
          </h3>
          <p className="mt-2 text-balance text-muted-foreground">
            Quand tu as suivi tout le programme, tu reçois un certificat de
            réussite à ton nom.
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/certificat.webp"
            alt="Exemple de certificat de réussite de l’École des Monteurs"
            width={1260}
            height={886}
            loading="lazy"
            className="mx-auto mt-4 h-auto w-full max-w-lg rounded-xl border border-border shadow-sm"
          />
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 text-center">
        {/* Panneau inversé, comme l’encadré « 1 à 3 clients » */}
        <div className="rounded-2xl border border-white/10 bg-[radial-gradient(120%_150%_at_0%_0%,#2f7a52_0%,#17533a_52%,#0a2b1e_100%)] px-5 py-5 shadow-[0_14px_30px_-18px_rgba(23,83,58,0.55)]">
          <p className="text-lg leading-tight font-semibold tracking-tight text-white">
            Les consultations,{" "}
            <span className="accent-serif whitespace-nowrap text-white!">
              à vie.
            </span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-balance text-white/75">
            Tu poses ta question,{" "}
            <strong className="font-semibold text-white">
              tu reçois une réponse en vidéo.
            </strong>{" "}
            Un doute sur
            le logiciel, un retour sur l’intro de ton montage.
          </p>
          <p className="mt-3 border-t border-white/15 pt-3 text-sm font-semibold text-white">
            Accès à vie, y compris aux mises à jour.
          </p>
        </div>
      </div>
    </div>
  );
}
