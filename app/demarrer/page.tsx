import type { Metadata } from "next";
import { ArrowRight, Check, X } from "lucide-react";
import Partners from "@/components/partners";
import VideoTestimonials from "@/components/ui/video-testimonials";
import { TestimonialsMarquee } from "@/components/sales/testimonials-marquee";
import { FounderSection } from "@/components/sales/founder-section";
import Faq from "@/components/faq";
import Footer from "@/components/footer";
import { Reveal } from "@/components/sales/reveal";
import {
  ArrowList,
  Callout,
  Section,
  Strong,
} from "@/components/sales/prose";
import { PricingBox } from "@/components/sales/pricing-box";
import { CHECKOUT } from "@/lib/checkout-links";
import { CurvedStrip } from "@/components/sales/curved-strip";
import { ThemeToggle } from "@/components/sales/theme-toggle";

export const metadata: Metadata = {
  title: "Apprends le montage vidéo YouTube | L’École des Monteurs",
  description:
    "La formation vidéo de l’École des Monteurs pour apprendre le montage YouTube depuis zéro, à ton rythme.",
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

const PRIX = {
  label: "",
  cta: "Je rejoins l’École des Monteurs",
  price: "47 €",
  oldPrice: "97 €",
  href: CHECKOUT.light,
  guarantee: false,
  installments: false,
};

const quotes = [
  "« Je n’ai aucune connaissance. »",
  "« Trop d’informations contradictoires, je ne sais pas par où commencer. »",
  "« Trop de formations sur le web, je suis perdu. »",
];

const modules = [
  {
    title: "Enjeux et choix de tes armes",
    text: "Quel logiciel choisir selon ta situation (Premiere Pro, DaVinci Resolve, CapCut, Final Cut Pro), et les 4 niveaux de matériel, du minimum viable au niveau expert.",
    result:
      "À la fin, tu sais exactement avec quoi commencer, sans dépenser plus que nécessaire.",
  },
  {
    title: "Formate ton cerveau à la créativité",
    text: "La matrice ANCA pour optimiser la rétention de n’importe quelle vidéo, la technique de la bulle pour être créatif à la demande, et la méthode pour développer ton 3ème œil de monteur.",
    result:
      "À la fin, tu comprends ce qui retient un spectateur, et tu ne dépends plus de l’inspiration.",
  },
  {
    title: "Maîtrise les bases du montage",
    text: "Le logiciel repris de zéro, les bons réglages pour chaque projet, et une ressource pour utiliser n’importe quel effet même avec un ordinateur modeste.",
    result: "À la fin, tu es prêt à monter un projet de A à Z.",
  },
  {
    title: "Divise ton temps de montage par 2",
    text: "La méthode de l’armoire pour organiser tes projets, les raccourcis qui font gagner des heures, et comment dérusher une vidéo de 30 minutes en moins de 10 minutes.",
    result:
      "À la fin, les tâches répétitives vont vite, et tu gardes ton énergie pour la partie créative.",
  },
  {
    title: "Le montage qui hypnotise ton audience",
    text: "L’art du cut (savoir exactement où couper), les overlays, le choix des B-rolls, et le sound design qui crée l’ambiance.",
    result:
      "À la fin, tu sais créer un montage qui retient les spectateurs jusqu’au bout.",
  },
  {
    title: "Monte chaque type de vidéo",
    text: "Les codes de chaque format : short, storytelling, gaming, business, documentaire, vlog.",
    result:
      "À la fin, tu peux monter n’importe quel type de production en respectant ses codes.",
  },
];

const bonuses = [
  {
    label: "Bonus 1",
    title: "La boîte à outils",
    text: "Les meilleures ressources pour trouver tes B-rolls, musiques, effets sonores, overlays, templates et plugins. Fini les heures perdues à chercher.",
  },
  {
    label: "Bonus 2",
    title: "Le montage d’une intro Marketing Mania, de A à Z",
    text: "Tu regardes par-dessus mon épaule pendant que je transforme un rush brut en introduction pour une chaîne à 485 000 abonnés.",
  },
];

const faq = [
  {
    title: "La formation est-elle adaptée si je débute ?",
    content: (
      <p>
        Oui. La formation est un chemin structuré, qui part des bases du
        logiciel et te montre comment créer un montage qui retient les
        spectateurs.
      </p>
    ),
  },
  {
    title: "En quoi est-elle différente des autres formations au montage ?",
    content: (
      <p>
        La plupart des formations se concentrent sur la technique d’un
        logiciel. Ici, tu apprends à monter des vidéos qui retiennent
        l’attention : le rythme, la coupe, les B-rolls, le sound design.
      </p>
    ),
  },
  {
    title: "Qu’est-ce qui change par rapport à l’accompagnement complet ?",
    content: (
      <p>
        Cette version contient la formation au montage. Elle ne comprend ni les
        coachings, ni le suivi de tes exercices, ni la méthode pour trouver des
        clients, ni le module sur l’intelligence artificielle, ni le job board,
        ni la communauté.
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
  {
    title: "Puis-je financer la formation avec mon CPF ?",
    content: <p>Non, le financement par CPF n’est pas possible.</p>,
  },
];

export default function DemarrerPage() {
  return (
    <main className="flex min-h-dvh flex-col max-sm:[&_h2]:text-[26px] max-sm:[&_h2]:leading-tight">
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
          </Reveal>
        </div>
        <div className="mx-auto mt-8 w-full max-w-[1400px] sm:mt-10">
          <CurvedStrip
            images={HERO}
            label="Miniatures de vidéos YouTube"
          />
        </div>
      </section>

      <Section title="Des milliers d’entreprises et créateurs ont un problème. Tu peux être la solution.">
        <p>La vidéo a pris le dessus sur tous les réseaux.</p>
        <p>
          Et de plus en plus de créateurs en vivent : publicités, sponsors,
          vente de leurs propres produits.
        </p>
        <p>
          Dès qu’un créateur commence à gagner de l’argent, la première chose
          qu’il cherche à déléguer, c’est le montage.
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
        <p>c’est presque impossible.</p>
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
        <p>Et quand un créateur trouve ce monteur, il ne le lâche plus.</p>
        <p>
          Un bon monteur est complet avec 1 à 3 clients. Il sort du marché.
          Pendant ce temps, la demande continue d’augmenter.
        </p>
        <Callout>
          Pour toi, ça veut dire une chose : tu n’as pas besoin de centaines
          de clients. <Strong>1 à 3 suffisent pour en vivre.</Strong>
        </Callout>
      </Section>

      <Section title="Le vrai problème">
        <p>
          Si tu n’as pas encore commencé, ce n’est pas un manque de
          motivation.
        </p>
        <p>Voici ce que des centaines de personnes nous ont écrit :</p>
        <div className="grid gap-3">
          {quotes.map((quote) => (
            <blockquote
              key={quote}
              className="rounded-2xl border border-border bg-card p-5 text-foreground italic"
            >
              {quote}
            </blockquote>
          ))}
        </div>
        <p>Tu l’as peut-être vécu.</p>
        <p>
          Un tuto sur un effet. Un autre sur un logiciel différent. Un
          troisième qui contredit le premier.
        </p>
        <p>
          Des heures de vidéos regardées, et toujours la même question : par
          quoi je commence ?
        </p>
        <p>
          <Strong>Le problème n’est pas toi.</Strong> C’est que les tutos
          t’apprennent à utiliser un logiciel. Personne ne t’apprend :
        </p>
        <ArrowList
          items={[
            "comment créer un montage qui retient les spectateurs jusqu’à la fin,",
            "comment adapter ton montage aux codes d’une niche,",
          ]}
        />
        <p>Or c’est exactement ce que les créateurs recherchent.</p>
        <Callout>
          Ce qu’il te manque, ce n’est pas plus d’informations.{" "}
          <Strong>C’est un cadre.</Strong>
        </Callout>
      </Section>

      <Section
        title={
          <>
            La vague va devenir de plus en plus grosse,{" "}
            <br className="hidden sm:block" />
            c’est le moment de la prendre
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
          disparaîtront pas. C’est le cas du montage vidéo. Tu es au tout
          début d’une belle aventure.
        </p>
        <p>
          Saute maintenant sur cette opportunité, et tu t’assureras une
          avance considérable sur la concurrence. Bien sûr, il y aura toujours
          de la place plus tard. Je suis prêt à parier qu’il manquera toujours
          d’excellents monteurs vidéo. Mais plus tôt tu arriveras sur le
          marché, et plus grandes seront tes opportunités.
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
      </Section>

      <PricingBox id="rejoindre" {...PRIX} />

      <Section title="Ils partaient de zéro">
        <div className="grid gap-4">
          <div className="overflow-hidden rounded-3xl border border-border bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/students/laetitia-call.webp"
              alt="Appel entre Baptiste et Laetitia, élève de l’École des Monteurs"
              className="w-full"
            />
            <div className="p-5 sm:p-8">
            <h3 className="text-lg font-semibold text-foreground">
              Laetitia travaillait dans une grande surface.
            </h3>
            <p className="mt-3">
              Elle n’avait jamais ouvert un logiciel de montage. Ses deux
              peurs : que ce soit trop compliqué, et ne pas trouver de clients.
            </p>
            <div className="mt-4">
              <ArrowList
                items={[
                  <>
                    <Strong>Son premier client :</Strong> elle a appliqué la
                    méthode de prospection de la formation. Elle a remonté
                    l’intro d’une vidéo d’un créateur, puis la lui a envoyée par
                    mail.
                  </>,
                  <>
                    <Strong>Son deuxième client :</Strong> grâce aux missions
                    relayées aux élèves.
                  </>,
                  <>
                    <Strong>Aujourd’hui :</Strong> 3 clients réguliers
                    (publicités, podcast, Reels) qui la payent 3 600 € par
                    mois.
                  </>,
                ]}
              />
            </div>
            <a
              href="#temoignage-laetitia"
              className="mt-4 inline-block py-1 text-[13px] text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Voir son témoignage
            </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/students/vincent-call.webp"
              alt="Appel entre Vincent, élève de l’École des Monteurs, et Baptiste"
              className="w-full"
            />
            <div className="p-5 sm:p-8">
            <h3 className="text-lg font-semibold text-foreground">
              Vincent était au chômage.
            </h3>
            <p className="mt-3">
              Avant, il était conseiller en insertion professionnelle. Il
              n’avait jamais utilisé un vrai logiciel de montage.
            </p>
            <div className="mt-4">
              <ArrowList
                items={[
                  <>
                    <Strong>Son plus gros client :</Strong> une chaîne YouTube
                    trouvée grâce à une annonce relayée aux élèves.
                  </>,
                  <>
                    <Strong>Quelques mois plus tard :</Strong> il facturait
                    1 000 € des vidéos de 25 minutes, montées en 5 jours.
                  </>,
                ]}
              />
            </div>
            <a
              href="#temoignage-vincent"
              className="mt-4 inline-block py-1 text-[13px] text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Voir son témoignage
            </a>
            </div>
          </div>
        </div>
        <p className="text-sm">
          Laetitia et Vincent ont suivi l’accompagnement complet. Les
          coachings, la méthode de prospection et les missions relayées aux
          élèves ne sont pas inclus dans cette version.
        </p>
      </Section>

      <Partners />

      <TestimonialsMarquee />

      <Section
        eyebrow="L’École des Monteurs : la formation"
        title="Ce que tu reçois"
      >
        <p>
          <Strong>La formation vidéo</Strong>, avec les étapes à suivre sous
          chaque vidéo.
        </p>
        <div className="space-y-4">
          {modules.map((module, index) => (
            <Reveal
              key={module.title}
              className="rounded-3xl border border-border bg-card p-5 sm:p-6"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-light">
                Module {index + 1}
              </span>
              <h3 className="mt-1 text-lg font-semibold text-foreground">
                {module.title}
              </h3>
              <p className="mt-2">{module.text}</p>
              <p className="mt-3 flex gap-2 text-sm text-foreground">
                <ArrowRight className="mt-0.5 size-4 shrink-0 text-light" />
                {module.result}
              </p>
            </Reveal>
          ))}
        </div>

        <h3 className="pt-4 text-xl font-semibold text-foreground">
          Et en cas de question :
        </h3>
        <ArrowList
          items={[
            <>
              <Strong>Les consultations, à vie.</Strong> Tu poses ta
              question, tu reçois une réponse en vidéo. Un doute sur le
              logiciel, un retour sur l’intro de ton montage.
            </>,
          ]}
        />
        <Callout>
          <Strong>Accès à vie, y compris aux mises à jour.</Strong>
        </Callout>
      </Section>

      <PricingBox {...PRIX} />

      <Section title="Les bonus">
        <div className="grid gap-4 sm:grid-cols-2">
          {bonuses.map((bonus) => (
            <Reveal
              key={bonus.title}
              className="rounded-3xl border border-border bg-card p-5 sm:p-6"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-light">
                {bonus.label}
              </span>
              <h3 className="mt-1 text-lg font-semibold text-foreground">
                {bonus.title}
              </h3>
              <p className="mt-2">{bonus.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Est-ce fait pour toi ?">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-5 sm:p-6">
            <h3 className="font-semibold text-foreground">
              Cette version est faite pour toi si :
            </h3>
            <ul className="mt-3 space-y-3">
              {[
                "tu pars de zéro, ou presque,",
                "tu veux d’abord apprendre à monter,",
                "tu es prêt à avancer en autonomie, avec une méthode claire.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-light" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-card p-5 sm:p-6">
            <h3 className="font-semibold text-foreground">
              Elle n’est pas faite pour toi si :
            </h3>
            <ul className="mt-3 space-y-3">
              <li className="flex gap-3">
                <X className="mt-1 size-4 shrink-0 text-destructive" />
                <span>
                  tu cherches une méthode pour trouver des clients, ou un suivi
                  chaque semaine. Dans ce cas, l’accompagnement complet te
                  conviendra mieux.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <FounderSection title="Ton formateur" />

      <PricingBox {...PRIX} />

      <section className="mx-auto w-full max-w-4xl px-4 pt-10 sm:pt-16">
        <h2 className="mb-6 text-center text-3xl font-medium tracking-tighter text-foreground sm:text-4xl">
          Ils ont rejoint{" "}
          <span className="hl whitespace-nowrap">l’École des Monteurs</span>
        </h2>
        <VideoTestimonials compact />
      </section>

      <TestimonialsMarquee titre={false} />

      <Faq items={faq} className="py-12 sm:py-20" />

      <PricingBox showQuestionLink={false} {...PRIX} />

      <Footer showFacebookDisclaimer={false} />
    </main>
  );
}
