"use client";

import { motion } from "framer-motion";
import { Crown, Scissors, Sparkles, CalendarCheck } from "lucide-react";
import { pilares } from "@/lib/data";

const icons = [Crown, Scissors, Sparkles, CalendarCheck];

export default function Pilares() {
  return (
    <section id="imperio" className="bg-ink px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-16 max-w-xl text-center">
          <span className="mb-4 block text-[0.72rem] uppercase tracking-[0.35em] text-gold">
            Nuestra Historia
          </span>
          <h2 className="text-balance font-display text-3xl text-bone sm:text-4xl">
            El Imperio
          </h2>
          <p className="mt-4 leading-relaxed text-bone-dim">
            Imperio Barber Studio nació en Comas en 2014 con una idea simple:
            que cada cliente salga sintiéndose mejor de lo que entró. Hoy
            seguimos con esa misma disciplina, corte a corte.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pilares.map((p, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={p.titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="border border-line bg-ink-soft p-7"
              >
                <Icon className="mb-5 text-gold" size={26} strokeWidth={1.4} />
                <h3 className="mb-2 font-display text-base text-bone">
                  {p.titulo}
                </h3>
                <p className="text-sm leading-relaxed text-bone-dim">
                  {p.texto}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
