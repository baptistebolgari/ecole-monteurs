import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PricingCard } from "@/components/ui/pricing-card-1";
import { CHECKOUT } from "@/lib/checkout-links";

// Lien de paiement de la version avec l’IA. Tant qu’il est vide, son bouton
// reste désactivé : à renseigner dès que l’offre existe dans SchoolMaker.
const LIEN_IA: string = "";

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

// Vignettes Unsplash : une timeline de montage, et une image d’illustration IA.
const image = (id: string) =>
  `https://images.unsplash.com/${id}?w=240&h=240&fit=crop&q=75`;

const versions = [
  {
    title: "La méthode",
    price: "47 €",
    description: "Pour apprendre à monter des vidéos YouTube, depuis zéro.",
    features: [
      "Les 6 modules de montage",
      "Les 2 bonus",
      "Les consultations, à vie",
      "Les mises à jour, à vie",
    ],
    href: CHECKOUT.light as string,
    imageSrc: image("photo-1574717024653-61fd2cf4d44d"),
    className: "",
  },
  {
    title: "La méthode + l’IA",
    price: "97 €",
    description: "La même méthode, avec tout ce qui concerne l’IA.",
    features: [
      "Toute la méthode à 47 €",
      "Le module IA : outils, images cohérentes, B-rolls animés, musique",
      "Le programme « L’IA pour les monteurs » : assistants IA, modèles, crédits",
    ],
    href: LIEN_IA,
    imageSrc: image("photo-1677442136019-21780ecad995"),
    className: "border-foreground",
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
            buttonText="Je lance ma carrière"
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
