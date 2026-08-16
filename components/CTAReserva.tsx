"use client";

import { motion } from "framer-motion";
import { bookingUrl } from "@/lib/data";

export default function CTAReserva() {
  return (
    <section className="border-y border-line bg-gradient-to-br from-ink-soft to-ink-charcoal px-6 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="mb-5 font-display text-3xl text-bone sm:text-4xl">
          Tu próximo corte te espera
        </h2>
        <p className="mx-auto mb-9 max-w-md leading-relaxed text-bone-dim">
          Reserva en segundos y asegura tu lugar en el trono.
        </p>
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border border-gold bg-gold px-10 py-4 font-display text-sm uppercase tracking-[0.12em] text-ink transition-all hover:bg-transparent hover:text-gold-bright"
        >
          Reservar Cita Ahora
        </a>
      </motion.div>
    </section>
  );
}
