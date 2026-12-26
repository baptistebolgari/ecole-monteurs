"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Diamond } from "lucide-react";

// Define the props for the PricingCard component
interface PricingCardProps {
  title: string;
  price?: string;
  priceDescription?: string;
  /** Plein tarif, affiché barré à côté du prix. */
  oldPrice?: string;
  /** Pastille au-dessus du prix, pour une offre limitée. */
  badge?: string;
  description: React.ReactNode;
  features?: string[];
  /** Éléments non compris dans cette version : affichés barrés. */
  excluded?: string[];
  buttonText: string;
  /** Lien de paiement. Sans lien, le bouton est désactivé. */
  href?: string;
  isUnique?: boolean; // A prop to handle the unique request card style
  className?: string;
  /** Fond marron foncé et texte clair, pour distinguer une version. */
  dark?: boolean;
}

// Framer Motion variants for animations
const cardVariants: Variants = {
  initial: { scale: 1, y: 0 },
  hover: {
    scale: 1.03,
    y: -5,
    boxShadow: "0px 15px 30px -5px rgba(54, 42, 34, 0.14)",
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

const PricingCard = React.forwardRef<HTMLDivElement, PricingCardProps>(
  (
    {
      className,
      title,
      price,
      priceDescription,
      oldPrice,
      badge,
      description,
      features,
      excluded,
      buttonText,
      href,
      dark,
    },
    ref,
  ) => {
    const soft = dark ? "text-white/75" : "text-muted-foreground";

    return (
      <motion.div
        ref={ref}
        variants={cardVariants}
        initial="initial"
        whileHover="hover"
        className={cn(
          "relative flex flex-col justify-between rounded-lg border bg-card p-6 text-card-foreground shadow-sm transition-shadow duration-300",
          dark &&
            "border-transparent bg-[radial-gradient(120%_150%_at_0%_0%,#6b5445_0%,#362a22_52%,#1f1712_100%)] text-white",
          className,
        )}
      >
        <div className="flex flex-col space-y-4">
          {/* Card Header */}
          <div className="text-center">
            <h3 className="text-xl font-semibold">{title}</h3>
            {price && (
              <div className="mt-2">
                {badge && (
                  <p className="mb-2">
                    <span className="inline-block rounded-full border border-white/10 bg-[radial-gradient(120%_150%_at_0%_0%,#8a2b2b_0%,#5a1616_52%,#2e0b0b_100%)] px-3 py-1 text-xs font-semibold text-white">
                      {badge}
                    </span>
                  </p>
                )}
                {oldPrice && (
                  <s className={cn("mr-2 text-2xl font-medium", soft)}>
                    <span className="sr-only">Plein tarif : </span>
                    {oldPrice}
                  </s>
                )}
                <span className="text-4xl font-bold">{price}</span>
                <p className={cn("text-sm", soft)}>
                  {priceDescription}
                </p>
              </div>
            )}
          </div>

          {/* Card Description */}
          <p className={cn("text-center text-balance", soft)}>
            {description}
          </p>

          {/* Feature List */}
          {features && (
            <ul className="space-y-2 pt-4">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Diamond
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0",
                      dark ? "text-white" : "text-primary",
                    )}
                  />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
              {excluded?.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-muted-foreground/70"
                >
                  <Diamond className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="text-sm line-through">
                    <span className="sr-only">Non compris : </span>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Card Footer with Button */}
        <div className="mt-6">
          {href ? (
            <Button
              asChild
              size="lg"
              className={cn(
                "h-12 w-full",
                dark && "bg-white text-[#362a22] hover:bg-white/90",
              )}
            >
              <a href={href}>{buttonText}</a>
            </Button>
          ) : (
            <Button
              size="lg"
              disabled
              className={cn(
                "h-12 w-full",
                dark && "bg-white/15 text-white disabled:opacity-100",
              )}
            >
              Bientôt disponible
            </Button>
          )}
        </div>
      </motion.div>
    );
  },
);
PricingCard.displayName = "PricingCard";

export { PricingCard };
