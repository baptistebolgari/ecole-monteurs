"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Une erreur est survenue.");
      }
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
      setStatus("error");
    }
  }

  return (
    <section className={cn("mx-auto w-full max-w-2xl px-4 pb-8", className)}>
      <div className="relative isolate flex flex-col items-center gap-4 overflow-hidden rounded-3xl bg-primary px-6 py-8 text-center text-primary-foreground sm:px-10">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-48 w-2/3 -translate-x-1/2 rounded-full bg-soft/40 blur-[80px]"
        />
        <h2 className="text-balance text-xl font-bold tracking-[-0.04em] sm:text-2xl">
          Rejoins <span className="font-serif text-[1.18em] font-normal italic">+1&nbsp;900 passionnés</span> de
          montage vidéo&nbsp;!
        </h2>
        <p className="max-w-lg text-balance text-sm text-primary-foreground/70 sm:text-base">
          Chaque semaine, je te partage mon expérience de monteur vidéo
          YouTube professionnel, mes meilleurs conseils, ou encore des
          inspirations&nbsp;!
        </p>

        {status === "done" ? (
          <p className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-3 font-medium">
            <Check className="size-4" />
            C&apos;est noté, tu es inscrit !
          </p>
        ) : (
          <form
            onSubmit={onSubmit}
            className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Adresse email
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              autoComplete="email"
              placeholder="votre@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 flex-1 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-4 text-base text-primary-foreground outline-none transition-colors placeholder:text-primary-foreground/50 focus:border-soft focus:ring-[3px] focus:ring-soft/35"
            />
            <Button
              type="submit"
              disabled={status === "loading"}
              className="bg-background text-primary hover:bg-background"
            >
              {status === "loading" ? "Inscription…" : "Je m'inscris"}
              {status !== "loading" && <ArrowRight className="size-4" />}
            </Button>
          </form>
        )}

        {status === "error" && (
          <p className="text-sm text-[#f0a48e]">{error}</p>
        )}
        <p className="max-w-md text-xs text-primary-foreground/50">
          Désinscription en 1 clic.
        </p>
      </div>
    </section>
  );
}
