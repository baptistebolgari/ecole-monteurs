import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CHECKOUT } from "@/lib/checkout-links";

export function PricingBox({
  id,
  showQuestionLink = true,
}: {
  id?: string;
  showQuestionLink?: boolean;
}) {
  return (
    <div id={id} className="mx-auto w-full max-w-3xl px-4 py-12">
      <div className="relative flex flex-col items-center gap-y-5 rounded-3xl border border-border bg-card px-6 py-10 text-center">

        <span className="text-xs font-semibold uppercase tracking-widest text-light">
          Prix de lancement
        </span>

        <p className="text-4xl font-bold text-foreground">500 €</p>

        <Button size="lg" asChild>
          <a href={CHECKOUT.full}>
            Je rejoins la formation <ArrowRight className="size-4" />
          </a>
        </Button>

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

        <p className="text-sm text-muted-foreground">
          Paiement disponible en{" "}
          <span className="font-medium text-foreground">2 × 275 €</span> ou{" "}
          <span className="font-medium text-foreground">3 × 200 €</span>
        </p>

        <p className="text-sm text-muted-foreground">
          Accès immédiat et à vie · Paiement sécurisé
        </p>
        {showQuestionLink && (
          <a
            href="#faq"
            className="text-sm text-muted-foreground underline underline-offset-4 hover:text-light"
          >
            J’ai une question
          </a>
        )}
      </div>
    </div>
  );
}
