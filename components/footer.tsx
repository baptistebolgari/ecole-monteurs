"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { motion } from "framer-motion";

const Footer = ({
  showFacebookDisclaimer = true,
}: {
  showFacebookDisclaimer?: boolean;
}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-foot w-full overflow-hidden rounded-t-[40px]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 pt-12 text-center"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background py-1 pr-3.5 pl-1.5 text-[13px] font-medium tracking-tight"
        >
          <img src="/logo-edm.webp" alt="" width={22} height={22} className="size-[22px] rounded-md" />
          L’École des Monteurs
        </Link>
        {showFacebookDisclaimer && (
          <p className="max-w-xl text-[11px] leading-relaxed text-muted-foreground">
            Ce site ne fait pas partie du site Web de Facebook ou de Facebook
            Inc. De plus, ce site n’est en aucun cas approuvé par Facebook.
            FACEBOOK est une marque commerciale de FACEBOOK, Inc.
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {[
            ["Mentions légales", "/legal"],
            ["Confidentialité", "/legal#politique-de-confidentialite"],
            ["CGV", "/cgv"],
          ].map(([label, href]) => (
            <Link
              key={label}
              href={href}
              prefetch={false}
              className="text-xs text-muted-foreground transition-colors hover:text-brand"
            >
              {label}
            </Link>
          ))}
        </div>
        <p className="w-full border-t border-highlight pt-4 text-xs leading-relaxed text-muted-foreground">
          © {year} - ecole-monteurs.com - Tous droits réservés.
        </p>
      </motion.div>
      <p aria-hidden className="site-foot-big">
        École des Monteurs
      </p>
    </footer>
  );
};

export default Footer;
