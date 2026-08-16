"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { bookingUrl } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-radial-glow px-6 pb-20 pt-36 text-center"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <Image
            src="/images/logo.jpeg"
            alt="Imperio Barber Studio"
            width={150}
            height={150}
            className="mx-auto mb-8 rounded-full shadow-gold"
            priority
          />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mb-4 block text-[0.75rem] uppercase tracking-[0.4em] text-gold"
        >
          Comas · Lima · Perú · Desde 2014
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-balance font-display text-[2.6rem] leading-[1.05] text-bone sm:text-6xl lg:text-7xl"
        >
          Donde cada corte
          <br />
          se gana su <em className="not-italic text-gold-bright">corona</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mx-auto mt-6 max-w-xl text-[1.02rem] leading-relaxed text-bone-dim"
        >
          Más de una década de oficio en Comas. En Imperio combinamos
          precisión clásica con estilo moderno, en un espacio pensado para
          que confíes en cada visita.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gold bg-gold px-9 py-4 font-display text-[0.85rem] uppercase tracking-[0.12em] text-ink transition-all hover:bg-transparent hover:text-gold-bright"
          >
            Reservar una Cita
          </a>
          <a
            href="#imperio"
            className="border border-line px-9 py-4 text-[0.85rem] uppercase tracking-[0.12em] text-bone-dim transition-colors hover:border-gold hover:text-gold-bright"
          >
            Conocer Imperio
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-14 inline-flex items-center gap-2.5 text-[0.78rem] uppercase tracking-[0.1em] text-gold-dim"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_#c9a15d]" />
          Abierto todos los días · 10:00 AM – 9:00 PM
        </motion.div>
      </div>
    </section>
  );
}
