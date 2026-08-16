"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Scissors } from "lucide-react";
import { servicios, Servicio } from "@/lib/data";

const categorias: Servicio["categoria"][] = [
  "Cortes",
  "Color y Química",
  "Barba y Facial",
  "Combos",
];

function ServicioCard({ s, i }: { s: Servicio; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
      className="flex flex-col overflow-hidden border border-line bg-gradient-to-b from-ink-charcoal to-ink-soft transition-transform hover:-translate-y-1.5"
    >
      <div className="h-44 w-full overflow-hidden bg-ink-charcoal">
        {s.imagen ? (
          <Image
            src={s.imagen}
            alt={s.nombre}
            width={400}
            height={220}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Scissors className="text-gold/40" size={38} strokeWidth={1.3} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-3 text-[1.02rem] font-medium text-bone">
          {s.nombre}
        </h3>
        <div className="mt-auto flex items-baseline justify-between border-t border-line pt-3.5">
          <span className="font-display text-lg text-gold-bright">
            {s.precio ? `S/ ${s.precio}` : "Consultar"}
          </span>
          <span className="text-[0.65rem] uppercase tracking-wide text-gold-dim">
            {s.precio ? "Precio fijo" : "Precio variable"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Servicios() {
  return (
    <section id="servicios" className="bg-ink px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-xl text-center">
          <span className="mb-4 block text-[0.72rem] uppercase tracking-[0.35em] text-gold">
            El Catálogo
          </span>
          <h2 className="font-display text-3xl text-bone sm:text-4xl">
            Nuestros Servicios
          </h2>
          <p className="mt-4 leading-relaxed text-bone-dim">
            Un menú pensado para todo tipo de estilo, desde lo clásico hasta
            lo más audaz. Cada servicio, ejecutado con el mismo rigor.
          </p>
        </div>

        <div className="flex flex-col gap-16">
          {categorias.map((cat) => {
            const items = servicios.filter((s) => s.categoria === cat);
            if (items.length === 0) return null;
            return (
              <div key={cat}>
                <h3 className="mb-6 flex items-center gap-4 font-display text-sm uppercase tracking-[0.2em] text-gold-bright">
                  {cat}
                  <span className="h-px flex-1 bg-line" />
                </h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((s, i) => (
                    <ServicioCard key={s.nombre} s={s} i={i} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
