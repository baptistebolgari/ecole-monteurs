import type { ReactNode } from "react";
import { Section } from "@/components/sales/prose";

const avatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100",
];

export function FounderSection({
  title = "Votre enseignant",
  photo = "/baptiste.webp",
  children,
}: {
  title?: ReactNode;
  photo?: string;
  /** Remplace le texte de présentation à côté de la photo. */
  children?: ReactNode;
} = {}) {
  return (
    <Section title={title}>
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,260px)_1fr] md:gap-10">
        <div className="relative mx-auto mb-4 w-full max-w-xs md:mx-0">
          <div className="overflow-hidden rounded-2xl shadow-2xl shadow-black/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo}
              alt="Baptiste, fondateur de l’École des Monteurs"
              className="h-auto w-full object-cover"
            />
          </div>
          {/* Pastille à cheval sur le bas de la photo et le fond de la page */}
          <div className="absolute bottom-0 left-1/2 flex w-max -translate-x-1/2 translate-y-1/2 items-center gap-2 rounded-full border border-border bg-card py-1.5 pr-3.5 pl-1.5 whitespace-nowrap shadow-lg shadow-black/10">
            <div className="flex shrink-0 -space-x-2">
              {avatars.map((src, index) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="size-6 rounded-full border-2 border-card object-cover"
                  style={{ zIndex: index + 1 }}
                />
              ))}
              <div className="z-40 flex size-6 items-center justify-center rounded-full border-2 border-card bg-primary text-[9px] font-medium text-primary-foreground">
                80+
              </div>
            </div>
            <p className="text-xs font-medium text-foreground">
              + 80 monteurs formés
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {children ?? (
            <>
              <h3 className="text-lg font-semibold text-foreground">
                Baptiste, le fondateur de l’école
              </h3>
              <p>
                Baptiste est le monteur de Marketing Mania depuis plus de 4 ans,
                l’une des plus grosses chaînes business en France (près de 500 000
                abonnés). Il a monté plusieurs centaines de vidéos qui cumulent
                environ 50 millions de vues. Il exerce toujours le métier au
                quotidien et forme depuis 3 ans les élèves de l’École des Monteurs.
              </p>
              <p>
                C’est lui qui a mis en place la méthode enseignée aux élèves pour
                maîtriser le montage vidéo YouTube rapidement et être opérationnel
                en 3 mois.
              </p>
            </>
          )}
        </div>
      </div>
    </Section>
  );
}
