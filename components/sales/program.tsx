import type { ReactNode } from "react";
import {
  CircleDashed,
  Eye,
  FolderTree,
  Grid2x2,
  Keyboard,
  Laptop,
  Play,
  Scissors,
  SlidersHorizontal,
  Timer,
  type LucideIcon,
} from "lucide-react";
import DotMatrixFeatureAccordion, {
  type DotMatrixFeature,
} from "@/components/ui/dot-matrix-feature-accordion";

// Vignettes posées sur les cartes de couleur : toujours blanches, en clair comme en sombre.
function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="w-[min(288px,100%)] rounded-2xl bg-white p-3.5 text-left text-[#141110] shadow-[0_8px_28px_rgba(0,0,0,0.18)]">
      <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-widest text-[#606060]">
        {title}
      </p>
      {children}
    </div>
  );
}

function Lines({ items }: { items: [LucideIcon, string][] }) {
  return (
    <ul className="space-y-1.5">
      {items.map(([Icon, label]) => (
        <li key={label} className="flex items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#362a22] text-white">
            <Icon className="size-3.5" />
          </span>
          <span className="text-[13px] font-medium leading-tight">{label}</span>
        </li>
      ))}
    </ul>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-[#efebe8] px-2.5 py-1 text-[12.5px] font-medium text-[#362a22]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

// Trois pistes d'une timeline, coupées au même endroit.
function Timeline() {
  const tracks: [string, number[]][] = [
    ["Overlays", [22, 34, 18]],
    ["B-rolls", [40, 26, 24]],
    ["Sound design", [30, 46, 16]],
  ];
  return (
    <div className="space-y-1.5">
      {tracks.map(([label, blocks]) => (
        <div key={label} className="flex items-center gap-2">
          <span className="w-[82px] shrink-0 text-[11.5px] font-medium text-[#606060]">
            {label}
          </span>
          <span className="flex h-5 flex-1 gap-1">
            {blocks.map((width, i) => (
              <span
                key={i}
                className={`h-full rounded ${i === 1 ? "bg-[#362a22]" : "bg-[#b5a79d]"}`}
                style={{ flexGrow: width }}
              />
            ))}
          </span>
        </div>
      ))}
      <p className="flex items-center gap-1.5 pt-1 text-[12.5px] font-medium">
        <Scissors className="size-3.5" /> L’art du cut
      </p>
    </div>
  );
}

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
      <Card title="Quel logiciel pour toi ?">
        <Chips
          items={["Premiere Pro", "DaVinci Resolve", "CapCut", "Final Cut Pro"]}
        />
      </Card>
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
      <Card title="Ta boîte à idées">
        <Lines
          items={[
            [Grid2x2, "La matrice ANCA"],
            [CircleDashed, "La technique de la bulle"],
            [Eye, "Le 3ème œil du monteur"],
          ]}
        />
      </Card>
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
      <Card title="Un projet de A à Z">
        <Lines
          items={[
            [Play, "Le logiciel depuis zéro"],
            [SlidersHorizontal, "Les bons réglages"],
            [Laptop, "Les effets, même sur un petit PC"],
          ]}
        />
      </Card>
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
      <Card title="Va plus vite">
        <Lines
          items={[
            [FolderTree, "La méthode de l’armoire"],
            [Keyboard, "Les raccourcis clavier"],
            [Timer, "30 min de rush en moins de 10"],
          ]}
        />
      </Card>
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
      <Card title="Ta timeline">
        <Timeline />
      </Card>
    ),
  },
  {
    id: "formats",
    title: "6. Monte chaque type de vidéo",
    description: description(
      "Les codes de chaque format : short, storytelling, gaming, business, documentaire, vlog.",
      "À la fin, tu peux monter n’importe quel type de production en respectant ses codes.",
    ),
    color: "#2a201a",
    snippet: (
      <Card title="Les formats">
        <Chips
          items={[
            "Short",
            "Storytelling",
            "Gaming",
            "Business",
            "Documentaire",
            "Vlog",
          ]}
        />
      </Card>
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
    <div className="w-full">
      <DotMatrixFeatureAccordion
        className="pb-6! sm:pb-8!"
        interval={6000}
        features={features}
        heading={
          <>
            Ce que tu apprends dans l’École
            <span className="mt-2 block text-[15px] font-normal leading-snug tracking-normal text-muted-foreground">
              La méthode vidéo en 6 modules, avec les étapes à suivre sous
              chaque vidéo.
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
      <div className="mx-auto max-w-3xl px-4 pb-10 text-center">
        {/* Panneau inversé, comme l’encadré « 1 à 3 clients » */}
        <div className="rounded-2xl border border-white/10 bg-[radial-gradient(120%_150%_at_0%_0%,#6b5445_0%,#362a22_52%,#1f1712_100%)] px-5 py-5 shadow-[0_14px_30px_-18px_rgba(54,42,34,0.55)]">
          <p className="text-lg leading-tight font-semibold tracking-tight text-white">
            Les consultations,{" "}
            <span className="accent-serif whitespace-nowrap text-[#e6dfda]!">
              à vie.
            </span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-balance text-white/75">
            Tu poses ta question, tu reçois une réponse en vidéo. Un doute sur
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
