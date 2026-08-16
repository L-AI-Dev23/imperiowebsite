"use client";

import { motion } from "framer-motion";
import { Instagram, Music2, Play } from "lucide-react";
import { redesSociales } from "@/lib/data";

const placeholders = Array.from({ length: 8 });

export default function RedesSociales() {
  return (
    <section id="redes" className="border-y border-line bg-ink-soft px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <span className="mb-4 block text-[0.72rem] uppercase tracking-[0.35em] text-gold">
            Síguenos
          </span>
          <h2 className="font-display text-3xl text-bone sm:text-4xl">
            En Redes
          </h2>
          <p className="mt-4 leading-relaxed text-bone-dim">
            Cortes, transformaciones y el día a día del estudio. Cuando
            conectemos las cuentas, aquí verás nuestros últimos videos de
            Instagram y TikTok en tiempo real.
          </p>
        </div>

        <div className="mb-14 flex flex-wrap items-center justify-center gap-4">
          <a
            href={redesSociales.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 border border-line px-6 py-3 text-sm text-bone-dim transition-colors hover:border-gold hover:text-gold-bright"
          >
            <Instagram size={18} />
            {redesSociales.instagram.usuario}
          </a>
          <a
            href={redesSociales.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 border border-line px-6 py-3 text-sm text-bone-dim transition-colors hover:border-gold hover:text-gold-bright"
          >
            <Music2 size={18} />
            {redesSociales.tiktok.usuario}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {placeholders.map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 8) * 0.04 }}
              className="group relative flex aspect-[9/16] items-center justify-center overflow-hidden border border-line bg-ink-charcoal"
            >
              <Play
                className="text-gold/50 transition-transform group-hover:scale-110"
                size={22}
                strokeWidth={1.4}
                fill="currentColor"
              />
              <span className="absolute bottom-2 left-2 right-2 text-center text-[0.55rem] uppercase tracking-wider text-gold-dim">
                Video próximamente
              </span>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs uppercase tracking-widest text-gold-dim">
          Espacio reservado para el feed de Instagram y TikTok
        </p>
      </div>
    </section>
  );
}
