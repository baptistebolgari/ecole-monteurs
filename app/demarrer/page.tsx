import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Check, X } from "lucide-react";
import VideoTestimonials from "@/components/ui/video-testimonials";
import { TestimonialsMarquee } from "@/components/sales/testimonials-marquee";
import { FounderSection } from "@/components/sales/founder-section";
import Faq from "@/components/faq";
import Footer from "@/components/footer";
import { Reveal } from "@/components/sales/reveal";
import {
  ArrowList,
  Section,
  Strong,
} from "@/components/sales/prose";
import { CurvedStrip } from "@/components/sales/curved-strip";
import { ThemeToggle } from "@/components/sales/theme-toggle";
import { BoutonOffres, Offres } from "@/components/sales/offres";
import { Program } from "@/components/sales/program";
import { BandeauLancement } from "@/components/sales/bandeau-lancement";

// Les accents de cette page sont en Inter italique : le vrai dessin, pas un faux penché.
const interItalic = Inter({
  subsets: ["latin"],
  style: "italic",
  axes: ["opsz"],
  variable: "--font-inter-italic",
});

export const metadata: Metadata = {
  title: "Apprends le montage vidéo YouTube | L’École des Monteurs",
  description:
    "La méthode vidéo de l’École des Monteurs pour apprendre le montage YouTube depuis zéro, à ton rythme.",
};

// Bande du haut de page : miniatures de vidéos YouTube.
const HERO = [
  "J1Z1A46FknM", // Squeezie
  "DuvQH0VwAzE", // Marketing Mania
  "XpQEN6en4cg", // Jamy
  "nEyMyVREA7Q", // Marketing Mania
  "zpRBLriayv8", // Amixem
  "jrUYwErVPa4", // Marketing Mania
  "BeBgFsY_O8w", // Legend
  "HsAoARVqftg", // Marketing Mania
  "GnNUFPdEnts", // Arte
  "0HWmhZNG_oc", // Marketing Mania
].map((id) => ({
  src: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  srcPetit: `https://i.ytimg.com/vi/${id}/sddefault.jpg`,
}));

const faq = [
  {
    title: "La méthode est-elle adaptée si je débute ?",
    content: (
      <p>
        Oui. La méthode est un chemin structuré, qui part des bases du
        logiciel et te montre comment créer un montage qui retient les
        spectateurs.
      </p>
    ),
  },
  {
    title: "En quoi est-elle différente des autres cours de montage ?",
    content: (
      <p>
        La plupart des cours se concentrent sur la technique d’un
        logiciel. Ici, tu apprends à monter des vidéos qui retiennent
        l’attention : le rythme, la coupe, les B-rolls, le sound design.
      </p>
    ),
  },
  {
    title: "Qu’est-ce qui change par rapport à l’accompagnement complet ?",
    content: (
      <p>
        Les deux versions contiennent la méthode de montage, et la version
        avec l’IA ajoute le module IA et le programme dédié à l’IA. Aucune des
        deux ne comprend les coachings, le suivi de tes exercices, la méthode
        pour trouver des clients, le job board ni la communauté.
      </p>
    ),
  },
  {
    title: "Est-ce que j’ai besoin d’un ordinateur surpuissant ?",
    content: (
      <div className="space-y-3">
        <p>
          Non. La méthode repose d’abord sur le rythme, pas sur des effets
          spectaculaires qui demandent beaucoup de ressources.
        </p>
        <p>
          Le module 1 détaille 4 niveaux de matériel, du minimum viable au
          niveau expert. Le module 3 contient une méthode pour utiliser
          n’importe quel effet même avec un ordinateur modeste.
        </p>
      </div>
    ),
  },
];

export default function DemarrerPage() {
  return (
    <main
      className={`titres-vente ${interItalic.variable} flex min-h-dvh flex-col`}
    >
      <BandeauLancement />
      <div className="hidden md:block">
        <ThemeToggle />
      </div>
      {/* Hero : titre et phrase sur le quadrillage, puis la bande courbée */}
      <section className="overflow-hidden pb-6 text-center">
        <div className="grid-bg grid-bg-serre px-4 pt-12 pb-2 sm:pt-20 sm:pb-4">
          <Reveal>
            {/* Le surlignage passe derrière le texte : les lignes peuvent être serrées */}
            <h1 className="mx-auto max-w-3xl text-[34px] leading-[1.12] font-semibold! text-balance md:text-[52px]">
              Lance ta carrière de monteur vidéo YouTube{" "}
              <span className="hl relative -z-1 whitespace-nowrap">en 2027</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground text-balance">
              Même si tu n’as jamais ouvert un{" "}
              <span className="accent-serif whitespace-nowrap">
                logiciel de montage
              </span>
            </p>
            <BoutonOffres className="mt-6" />
          </Reveal>
        </div>
        <div className="mx-auto mt-8 w-full max-w-[1400px] sm:mt-10">
          <CurvedStrip
            images={HERO}
            label="Miniatures de vidéos YouTube"
          />
        </div>
      </section>

      <Section
        title={
          <>
            Des milliers d’entreprises et créateurs ont un problème. Tu peux
            être <span className="hl">la solution.</span>
          </>
        }
      >
        <p>La vidéo a pris le dessus sur tous les réseaux.</p>
        <p>
          Et de plus en plus de créateurs en vivent : publicités, sponsors,
          vente de leurs propres produits.
        </p>
        <p>
          Dès qu’un créateur commence à gagner de l’argent, la première chose
          qu’il cherche à déléguer, <Strong>c’est le montage.</Strong>
        </p>
        <p>Mais il se heurte à un mur.</p>
        <p>
          Trouver quelqu’un qui sait utiliser un logiciel, c’est facile.
          Trouver un monteur qui :
        </p>
        <ArrowList
          items={[
            "comprend comment rythmer une vidéo pour qu’elle accroche,",
            "s’adapte aux codes de sa niche,",
            "gère un projet de façon fiable et professionnelle,",
          ]}
        />
        <p>
          <Strong>c’est presque impossible.</Strong>
        </p>
        <p>Voilà quelques exemples de messages que je reçois toutes les semaines :</p>
        <div className="mx-auto flex w-full max-w-[260px] flex-col gap-3 sm:max-w-sm sm:gap-4">
          {[
            {
              src: "/proof/demande-1.webp",
              alt: "Message d’un CEO d’agence proposant un poste de monteur",
            },
            {
              src: "/proof/demande-2.webp",
              alt: "Message LinkedIn d’un créateur cherchant un monteur YouTube",
            },
            {
              src: "/proof/demande-3.png",
              alt: "Message d’un client félicitant un montage et demandant des disponibilités",
            },
          ].map((proof) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={proof.src}
              src={proof.src}
              alt={proof.alt}
              className="h-auto w-full rounded-xl shadow-sm"
            />
          ))}
        </div>
        <p>Et quand un créateur trouve ce monteur, <Strong>il ne le lâche plus.</Strong></p>
        <p>
          Un bon monteur est complet avec 1 à 3 clients. Il sort du marché.
          Pendant ce temps, la demande continue d’augmenter.
        </p>
        {/* Panneau inversé : vert en dégradé, mélange Inter et Instrument Serif */}
        <div className="mx-auto max-w-sm rounded-2xl border border-white/10 bg-[radial-gradient(120%_150%_at_0%_0%,#2f7a52_0%,#17533a_52%,#0a2b1e_100%)] px-5 py-4 text-center shadow-[0_14px_30px_-18px_rgba(23,83,58,0.55)]">
          <p className="text-[13px] leading-snug text-balance text-white/75">
            Pour toi, ça veut dire{" "}
            <span className="accent-serif whitespace-nowrap text-white!">
              une chose
            </span>{" "}
            : tu n’as pas besoin de centaines de clients.
          </p>
          <p className="mt-2 text-lg leading-tight font-semibold tracking-tight text-white">
            1 à 3 suffisent pour{" "}
            <span className="accent-serif whitespace-nowrap text-white!">
              en vivre.
            </span>
          </p>
        </div>
      </Section>

      <Section
        title={
          <>
            La vague va devenir de plus en plus grosse,{" "}
            <br className="hidden sm:block" />
            c’est <span className="hl">le moment</span> de la prendre
          </>
        }
      >
        <p>
          Il y a régulièrement de nouvelles opportunités pour gagner ta vie
          en ligne. Mais toutes n’ont pas le même potentiel.
        </p>
        <p>
          Certaines paraissent attrayantes, mais ne sont en fait que très
          limitées dans le temps. Elles ne reposent sur rien de solide (qui se
          rappelle des NFT ?)
        </p>
        <p>
          D’autres, à l’inverse, ont pour vocation à grossir et ne
          disparaîtront pas. <Strong>C’est le cas du montage vidéo.</Strong> Tu es au tout
          début d’une belle aventure.
        </p>
        <p>
          Saute maintenant sur cette opportunité, et tu t’assureras une
          avance considérable sur la concurrence. Bien sûr, il y aura toujours
          de la place plus tard. Je suis prêt à parier qu’il manquera toujours
          d’excellents monteurs vidéo.{" "}
          <Strong>
            Mais plus tôt tu arriveras sur le marché, et plus grandes seront tes
            opportunités.
          </Strong>
        </p>
        <p>
          Tu pourras devenir avec moins d’effort une référence, et choisir tes
          clients de rêve plus facilement.
        </p>
        <p>Si tu souhaites faire une activité qui te permet :</p>
        <ArrowList
          items={[
            "D’être libre de tes horaires et de l’endroit où tu travailles,",
            "D’exprimer ta créativité, et participer au succès de tes YouTubers préférés,",
            "De gagner ta vie confortablement, sans travailler 50 heures par semaine.",
          ]}
        />
        <p>
          Le chemin le plus simple pour commencer est ici : la méthode de
          L’École des Monteurs, à suivre à ton rythme, transmise par des
          personnes qui exercent le métier.
        </p>
        <p>
          <Strong>Prends ta place, et surfe la vague.</Strong>
        </p>
        <BoutonOffres className="px-0! pt-1" />
      </Section>

      <FounderSection
        title={
          <>
            Qui <span className="hl">je suis</span> ?
          </>
        }
        photo="/baptiste-studio.webp"
      >
        <h3 className="text-xl font-semibold text-foreground">
          Moi, c’est <span className="accent-serif">Baptiste</span>.
        </h3>
        <p>
          Pendant 5 ans, j’ai géré{" "}
          <strong className="font-semibold text-foreground">
            le montage des vidéos de Marketing Mania
          </strong>
          ,{" "}
          <strong className="font-semibold text-foreground">
            une chaîne YouTube de près de 500 000 abonnés
          </strong>
          . Au total, mon travail cumule près de{" "}
          <strong className="font-semibold text-foreground">
            50 millions de vues
          </strong>
          .
        </p>
        <p>
          Avec le temps, des entreprises et des créateurs sont venus me
          chercher.{" "}
          <strong className="font-semibold text-foreground">
            Je ne pouvais pas tous les prendre
          </strong>
          , alors j’ai cherché des monteurs à recommander.
        </p>
        <p>
          Des monteurs, il y en a. Mais très peu savent{" "}
          <strong className="font-semibold text-foreground">
            accrocher dès les premières secondes et garder l’attention jusqu’au
            bout.
          </strong>{" "}
          Et à côté, des gens motivés ne savent pas par où commencer, ou
          apprennent les mauvaises choses.
        </p>
        <p>
          J’ai créé l’École des Monteurs pour faire le pont entre les deux.
        </p>
      </FounderSection>

      <Program />

      <Section
        title={
          <>
            Et <span className="hl">l’IA</span>, elle ne va pas remplacer les
            monteurs ?
          </>
        }
      >
        <p>C’est sans doute la question que tu te poses.</p>
        <p>
          L’IA change le métier, c’est certain. Elle génère des images, anime
          des plans et aide à trouver une musique en un temps record.
        </p>
        <p>
          Mais choisir quoi montrer, à quel moment couper et comment garder
          l’attention, <Strong>ça reste ton travail de monteur.</Strong>
        </p>
        <p>
          Celui qui maîtrise les deux part avec une longueur d’avance :{" "}
          <Strong>
            il va plus vite, et il crée des plans qu’il n’aurait pas pu tourner.
          </Strong>
        </p>
        <p>
          C’est pour ça qu’il existe la version <Strong>La méthode + l’IA.</Strong>{" "}
          En plus de tout le montage, tu as :
        </p>
        <ArrowList
          items={[
            "le module IA : les meilleurs outils, des images cohérentes, des images fixes transformées en B-rolls et la recherche de musique,",
            "le programme « L’IA pour les monteurs » : les assistants IA et les MCP, les modèles à connaître, où générer tes images et tes vidéos, et comment gérer les crédits sans te ruiner.",
          ]}
        />
        <p>
          <Strong>
            Apprends à monter, et apprends à le faire avec les outils
            d’aujourd’hui.
          </Strong>
        </p>
      </Section>

      <Offres />

      <section className="bloc-videos mx-auto w-full max-w-4xl px-4">
        <h2 className="mb-6 text-center text-3xl font-medium tracking-tighter text-foreground sm:text-4xl">
          Ils ont rejoint{" "}
          <span className="hl whitespace-nowrap">l’École des Monteurs</span>
        </h2>
        <VideoTestimonials compact />
      </section>

      <TestimonialsMarquee titre={false} />

      <Section
        title={
          <>
            Est-ce fait <span className="hl">pour toi</span> ?
          </>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          {/* Fond vert en dégradé : le pendant du bloc rouge */}
          <div className="rounded-3xl border border-white/10 bg-[radial-gradient(120%_150%_at_0%_0%,#2f7a52_0%,#17533a_52%,#0a2b1e_100%)] p-5 text-white shadow-[0_14px_30px_-18px_rgba(23,83,58,0.6)] sm:p-6">
            <h3 className="font-semibold text-white">
              La méthode est faite pour toi si :
            </h3>
            <ul className="mt-3 space-y-3">
              {[
                "tu pars de zéro, ou presque,",
                "tu veux d’abord apprendre à monter,",
                "tu es prêt à avancer en autonomie, avec une méthode claire.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-[#9ee6b8]" />
                  <span className="text-white/85">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Fond rouge foncé en dégradé : ce qui doit faire réfléchir */}
          <div className="rounded-3xl border border-white/10 bg-[radial-gradient(120%_150%_at_0%_0%,#8a2b2b_0%,#5a1616_52%,#2e0b0b_100%)] p-5 text-white shadow-[0_14px_30px_-18px_rgba(90,22,22,0.6)] sm:p-6">
            <h3 className="font-semibold text-white">
              Elle n’est pas faite pour toi si :
            </h3>
            <ul className="mt-3 space-y-3">
              {[
                "tu cherches un hack, un raccourci pour gagner 10 000 € par mois rapidement,",
                "tu n’aimes pas regarder du contenu.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <X className="mt-1 size-4 shrink-0 text-[#ffb4a8]" />
                  <span className="text-white/85">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Faq items={faq} className="py-12 sm:py-20" />

      <BoutonOffres className="pb-6" />

      <Footer showFacebookDisclaimer={false} />
    </main>
  );
}
