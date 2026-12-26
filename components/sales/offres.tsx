import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PricingCard } from "@/components/ui/pricing-card-1";
import { CHECKOUT } from "@/lib/checkout-links";

/** Bouton des sections de la page : il descend vers les deux versions. */
export function BoutonOffres({ className = "" }: { className?: string }) {
  return (
    <div className={`flex justify-center px-4 ${className}`}>
      <Button size="lg" asChild className="h-12 px-7">
        <a href="#offres">
          Je lance ma carrière <ArrowRight className="size-4" />
        </a>
      </Button>
    </div>
  );
}

const METHODE = [
  "Les 6 modules de montage",
  "Les 2 bonus",
  "Les consultations, à vie",
  "Les mises à jour, à vie",
];

const IA = [
  "Le module IA : outils, images cohérentes, B-rolls animés, musique",
  "Le programme « L’IA pour les monteurs » : assistants IA, modèles, crédits",
];

const versions = [
  {
    title: "La méthode",
    price: "47 €",
    description: "Pour apprendre à monter des vidéos YouTube, depuis zéro.",
    features: METHODE,
    excluded: IA,
    href: CHECKOUT.light as string,
  },
  {
    title: "La méthode + l’IA",
    price: "97 €",
    description: (
      <>
        La même méthode,{" "}
        <strong className="font-bold text-white">
          avec tout ce qui concerne l’IA en plus
        </strong>
        .
      </>
    ),
    features: [...METHODE, ...IA],
    href: CHECKOUT.ia as string,
    dark: true,
  },
];

export function Offres() {
  return (
    <section
      id="offres"
      className="mx-auto w-full max-w-3xl scroll-mt-6 px-4 py-12 sm:py-20"
    >
      <h2 className="mb-8 text-center text-3xl font-medium tracking-tighter text-foreground sm:text-4xl">
        Choisis ta <span className="hl">version</span>
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
        {versions.map((version) => (
          <PricingCard
            key={version.title}
            priceDescription="Paiement unique"
            buttonText="Je rejoins l’École"
            {...version}
          />
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        Accès immédiat et à vie · Paiement sécurisé
      </p>
    </section>
  );
}
