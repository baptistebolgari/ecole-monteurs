"use client";

import { useEffect, useRef } from "react";

export type StripImage = {
  src: string;
  /** Version plus légère pour les petits écrans. */
  srcPetit?: string;
  /** Hauteur à garder au centre lors du recadrage (0 = haut, 1 = bas). */
  focusY?: number;
};

const COURBE = 0.55; // hauteur en plus aux bords par rapport au centre
const VITESSE = 36; // pixels par seconde

/**
 * Bande d’images qui défile sans fin sur la face intérieure d’un cylindre :
 * à plat au centre, elle se courbe et grandit vers les bords. Dessinée sur un
 * canvas, colonne par colonne.
 */
export function CurvedStrip({
  images,
  label,
}: {
  images: StripImage[];
  label: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const bande = document.createElement("canvas");
    const pinceau = bande.getContext("2d")!;
    const chargees: (HTMLImageElement | null)[] = images.map(() => null);
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dpr = 1;
    let largeur = 0;
    let hauteur = 0;
    let tuileH = 0;
    let boucle = 0; // longueur d’un tour, en pixels de la bande
    let decalage = 0;
    let colonnes: { x: number; source: number; l: number; h: number }[] = [];
    let image = 0;
    let avant = 0;
    let visible = true;

    const dessinerBande = () => {
      const tuileL = (tuileH * 16) / 9;
      const pas = Math.round((tuileL + tuileH * 0.1) * dpr);
      const L = Math.round(tuileL * dpr);
      const H = Math.round(tuileH * dpr);
      boucle = pas * images.length;
      bande.width = boucle + pas; // une tuile de plus pour le raccord
      bande.height = H;
      for (let i = 0; i <= images.length; i++) {
        const n = i % images.length;
        const x = i * pas;
        pinceau.save();
        pinceau.beginPath();
        if (pinceau.roundRect) pinceau.roundRect(x, 0, L, H, 14 * dpr);
        else pinceau.rect(x, 0, L, H);
        pinceau.clip();
        const img = chargees[n];
        if (img) {
          // recadrage façon object-fit: cover
          const echelle = Math.max(L / img.width, H / img.height);
          const sl = L / echelle;
          const sh = H / echelle;
          const sy = (img.height - sh) * (images[n].focusY ?? 0.5);
          pinceau.drawImage(img, (img.width - sl) / 2, sy, sl, sh, x, 0, L, H);
        } else {
          pinceau.fillStyle = "rgba(127,110,98,0.15)";
          pinceau.fillRect(x, 0, L, H);
        }
        pinceau.restore();
      }
    };

    const dessiner = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const milieu = canvas.height / 2;
      for (const c of colonnes) {
        const sx = (c.source + decalage * dpr) % boucle;
        ctx.drawImage(
          bande,
          sx,
          0,
          c.l,
          bande.height,
          c.x,
          milieu - c.h / 2,
          2,
          c.h,
        );
      }
    };

    const mesurer = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      largeur = canvas.clientWidth;
      if (!largeur) return;
      // Sur téléphone, des miniatures plus petites : environ trois à l’écran
      const tuileL =
        largeur < 640
          ? Math.min(Math.max(largeur * 0.36, 140), 200)
          : Math.min(Math.max(largeur * 0.34, 210), 360);
      tuileH = (tuileL * 9) / 16;
      hauteur = Math.ceil(tuileH * (1 + COURBE));
      canvas.style.height = `${hauteur}px`;
      canvas.width = Math.round(largeur * dpr);
      canvas.height = Math.round(hauteur * dpr);

      // Pour chaque colonne : son grossissement, et l’endroit de la bande à lire
      const demi = canvas.width / 2;
      colonnes = [];
      let source = 0;
      for (let x = 0; x < canvas.width; x += 2) {
        const u = (x + 1 - demi) / demi;
        const zoom = 1 + COURBE * u * u;
        const l = 2 / zoom;
        colonnes.push({ x, source, l, h: tuileH * dpr * zoom });
        source += l;
      }
      dessinerBande();
      dessiner();
    };

    const animer = (t: number) => {
      image = requestAnimationFrame(animer);
      const ecart = avant ? Math.min(t - avant, 50) : 0;
      avant = t;
      if (!visible || !boucle) return;
      decalage = (decalage + (VITESSE * ecart) / 1000) % (boucle / dpr);
      dessiner();
    };

    const petit = window.innerWidth < 700;
    images.forEach(({ src, srcPetit }, i) => {
      const img = new Image();
      img.onload = () => {
        chargees[i] = img;
        if (!tuileH) return;
        dessinerBande();
        dessiner();
      };
      img.src = (petit && srcPetit) || src;
    });

    const taille = new ResizeObserver(() => {
      if (canvas.clientWidth !== largeur) mesurer();
    });
    taille.observe(canvas);
    const vue = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    vue.observe(canvas);
    mesurer();
    if (!calme) image = requestAnimationFrame(animer);

    return () => {
      cancelAnimationFrame(image);
      taille.disconnect();
      vue.disconnect();
    };
  }, [images]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={label}
      className="block h-[125px] w-full [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] sm:h-[314px]"
    />
  );
}
