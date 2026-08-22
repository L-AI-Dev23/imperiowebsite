"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock } from "lucide-react";
import { sedes, bookingUrl } from "@/lib/data";

const AUTO_INTERVAL = 6000;

export default function Sedes() {
  const [activa, setActiva] = useState(sedes[0].id);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((id: string) => {
    setActiva(id);
  }, []);

  const next = useCallback(() => {
    setActiva((curr) => {
      const idx = sedes.findIndex((s) => s.id === curr);
      return sedes[(idx + 1) % sedes.length].id;
    });
  }, []);

  useEffect(() => {
    if (paused || sedes.length <= 1) return;
    timerRef.current = setInterval(next, AUTO_INTERVAL);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, next, activa]);

  const sede = sedes.find((s) => s.id === activa)!;

  return (
    <section
      id="sedes"
      className="border-y border-line bg-ink-soft px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <span className="mb-4 block text-[0.72rem] uppercase tracking-[0.35em] text-gold">
            Nuestros Locales
          </span>
          <h2 className="text-balance font-display text-3xl text-bone sm:text-4xl">
            Sedes
          </h2>
          <p className="mt-4 leading-relaxed text-bone-dim">
            Contamos con dos sedes para atenderte. Conoce cada una de nuestras
            ubicaciones y reserva tu cita en la que más te acomode.
          </p>
        </div>

        {sedes.length > 1 && (
          <div className="mb-12 flex justify-center gap-3">
            {sedes.map((s) => (
              <button
                key={s.id}
                onClick={() => goTo(s.id)}
                className={`border px-6 py-2.5 text-xs uppercase tracking-[0.14em] transition-colors ${
                  activa === s.id
                    ? "border-gold bg-gold text-ink"
                    : "border-line text-bone-dim hover:border-gold-dim"
                }`}
              >
                {s.nombre}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={sede.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 gap-10 lg:grid-cols-2"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="flex flex-col justify-center border border-line bg-ink p-8 sm:p-10">
              <h3 className="mb-5 font-display text-2xl text-bone">
                {sede.nombre}
              </h3>

              <div className="mb-4 flex items-start gap-3.5">
                <MapPin className="mt-0.5 flex-none text-gold" size={19} />
                <div>
                  <h4 className="text-[0.8rem] uppercase tracking-[0.08em] text-gold-bright">
                    Dirección
                  </h4>
                  <p className="text-sm text-bone-dim">{sede.direccion}</p>
                </div>
              </div>

              <div className="mb-7 flex items-start gap-3.5">
                <Clock className="mt-0.5 flex-none text-gold" size={19} />
                <div>
                  <h4 className="text-[0.8rem] uppercase tracking-[0.08em] text-gold-bright">
                    Horario
                  </h4>
                  <p className="text-sm text-bone-dim">{sede.horario}</p>
                </div>
              </div>

              <div className="mb-8 flex gap-3">
                <a
                  href={sede.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-gold px-6 py-3 text-xs uppercase tracking-[0.14em] text-gold-bright transition-colors hover:bg-gold hover:text-ink"
                >
                  Cómo Llegar
                </a>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gold px-6 py-3 text-xs uppercase tracking-[0.14em] text-ink transition-opacity hover:opacity-90"
                >
                  Reservar Aquí
                </a>
              </div>

              <div>
                <h4 className="mb-4 text-[0.8rem] uppercase tracking-[0.14em] text-gold-bright">
                  Barberos en esta sede
                </h4>
                <div className="flex flex-wrap gap-4">
                  {sede.barberos.map((b) => (
                    <div key={b.nombre} className="flex items-center gap-3">
                      <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-gold">
                        <Image
                          src={b.avatar}
                          alt={b.nombre}
                          width={48}
                          height={48}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm text-bone">{b.nombre}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-[420px] overflow-hidden border border-line grayscale-[30%] contrast-[1.05] lg:h-auto">
              <iframe
                src={`https://www.google.com/maps?q=${sede.mapaQuery}&output=embed`}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Mapa ${sede.nombre}`}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
