import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CHECKOUT } from "@/lib/checkout-links";

export function PricingBox({
  id,
  showQuestionLink = true,
  label = "Prix de lancement",
  price = "500 €",
  oldPrice,
  href = CHECKOUT.full,
  cta = "Je rejoins la formation",
  guarantee = true,
  installments = true,
}: {
  id?: string;
  showQuestionLink?: boolean;
  label?: string;
  price?: string;
  /** Prix barré. Affiche aussi le bloc dans sa version resserrée. */
  oldPrice?: string;
  href?: string;
  cta?: string;
  guarantee?: boolean;
  installments?: boolean;
}) {
  const compact = Boolean(oldPrice);

  return (
    <div
      id={id}
      className={`mx-auto w-full px-4 ${compact ? "max-w-md py-8 sm:py-12" : "max-w-3xl py-12"}`}
    >
      <div
        className={`relative flex flex-col items-center rounded-3xl border border-border bg-card text-center ${compact ? "gap-y-3.5 px-4 py-6" : "gap-y-5 px-6 py-10"}`}
      >
        {label && (
          <span className="text-xs font-semibold uppercase tracking-widest text-light">
            {label}
          </span>
        )}

        {oldPrice ? (
          <p className="flex items-baseline justify-center gap-2.5">
            <span className="sr-only">Ancien prix :</span>
            <s className="text-xl text-muted-foreground">{oldPrice}</s>
            <span className="sr-only">Prix actuel :</span>
            <span className="text-5xl font-semibold tracking-tighter text-foreground">
              {price}
            </span>
          </p>
        ) : (
          <p className="text-4xl font-bold text-foreground">{price}</p>
        )}

        <Button
          size="lg"
          asChild
          className={
            compact
              ? "h-auto min-h-12 w-full max-w-xs px-3 py-3 text-center text-sm whitespace-normal"
              : undefined
          }
        >
          <a href={href}>
            {cta} <ArrowRight className="size-4" />
          </a>
        </Button>

        {guarantee && (
          <a
            href="#garantie"
            className="flex w-full max-w-md items-center gap-4 rounded-2xl border border-soft bg-background/70 p-4 transition-colors hover:border-soft hover:bg-background"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
              <ShieldCheck className="size-6" />
            </span>
            <span className="flex-1 text-center text-base font-semibold text-foreground">
              Garantie remboursement 14 jours
            </span>
          </a>
        )}

        {installments && (
          <p className="text-sm text-muted-foreground">
            Paiement disponible en{" "}
            <span className="font-medium text-foreground">2 × 275 €</span> ou{" "}
            <span className="font-medium text-foreground">3 × 200 €</span>
          </p>
        )}

        <p
          className={`text-muted-foreground ${compact ? "text-xs" : "text-sm"}`}
        >
          {compact && "Paiement unique · "}Accès immédiat et à vie · Paiement
          sécurisé
        </p>
        {showQuestionLink && (
          <a
            href="#faq"
            className={`-my-2 py-2 text-muted-foreground underline underline-offset-4 hover:text-light ${compact ? "text-xs" : "text-sm"}`}
          >
            J’ai une question
          </a>
        )}
      </div>
    </div>
  );
}
