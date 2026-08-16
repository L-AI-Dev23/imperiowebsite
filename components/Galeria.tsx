"use client";

import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";

const espacios = [
  { label: "El local", span: "sm:col-span-2 sm:row-span-2" },
  { label: "Corte", span: "" },
  { label: "Barba", span: "" },
  { label: "Estación de trabajo", span: "" },
  { label: "Detalle", span: "" },
  { label: "Corte + diseño", span: "sm:col-span-2" },
  { label: "El equipo", span: "" },
];

export default function Galeria() {
  return (
    <section id="galeria" className="bg-ink px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <span className="mb-4 block text-[0.72rem] uppercase tracking-[0.35em] text-gold">
            Galería
          </span>
          <h2 className="font-display text-3xl text-bone sm:text-4xl">
            El Local y los Cortes
          </h2>
          <p className="mt-4 leading-relaxed text-bone-dim">
            Muy pronto: fotos reales de nuestro espacio y de los trabajos del
            equipo. Este es el espacio reservado para esas imágenes.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:[grid-auto-rows:180px]">
          {espacios.map((e, i) => (
            <motion.div
              key={e.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 7) * 0.06 }}
              className={`group relative flex min-h-[150px] items-center justify-center overflow-hidden border border-line bg-ink-charcoal ${e.span}`}
            >
              <div className="flex flex-col items-center gap-2.5 text-center">
                <ImagePlus
                  className="text-gold/40 transition-transform group-hover:scale-110"
                  size={26}
                  strokeWidth={1.3}
                />
                <span className="text-[0.65rem] uppercase tracking-wider text-gold-dim">
                  {e.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
