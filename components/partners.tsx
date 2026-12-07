"use client";
/* eslint-disable @next/next/no-img-element */

import { motion } from "framer-motion";

const LOGOS = [
  { src: "/partners/les-strateges.webp", name: "Les Stratèges" },
  { src: "/partners/arthur-villecourt.webp", name: "Arthur Villecourt" },
  { src: "/partners/waalaxy.webp", name: "Waalaxy" },
  { src: "/partners/logo-2.jpg", name: "Ahrefs" },
  { src: "/partners/mouratoglou.webp", name: "Patrick Mouratoglou" },
];

export default function Partners() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 px-4 py-14 text-center md:px-8">
      <motion.p
        initial={{ y: 16, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, type: "spring", bounce: 0 }}
        className="text-sm font-semibold tracking-tight"
      >
        Ils nous ont fait confiance :
      </motion.p>
      <div className="flex w-full flex-wrap justify-center gap-y-5">
        {LOGOS.map((logo, index) => (
          <motion.div
            key={logo.name}
            initial={{ y: 16, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.08, type: "spring", bounce: 0 }}
            className="flex w-1/3 flex-col items-center gap-2 px-1 text-center sm:w-1/5"
          >
            <img
              src={logo.src}
              alt={`Logo ${logo.name}`}
              className="size-14 rounded-full border border-border object-cover"
            />
            <span className="text-xs leading-tight font-semibold">{logo.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
