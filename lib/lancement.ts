"use client";

import { useEffect, useState } from "react";

// Fin de l'offre de lancement : vendredi 8 janvier 2027 à minuit, heure de Paris.
const FIN = new Date("2027-01-09T00:00:00+01:00").getTime();

/**
 * Temps restant en millisecondes, mis à jour chaque seconde.
 * null tant que la page n'est pas montée, 0 une fois le lancement terminé.
 */
export function useResteLancement() {
  const [reste, setReste] = useState<number | null>(null);

  useEffect(() => {
    const maj = () => setReste(Math.max(0, FIN - Date.now()));
    maj();
    const id = setInterval(maj, 1000);
    return () => clearInterval(id);
  }, []);

  return reste;
}
