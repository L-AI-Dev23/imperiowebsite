"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { bookingUrl } from "@/lib/data";

const links = [
  { href: "#imperio", label: "El Imperio" },
  { href: "#sedes", label: "Sedes" },
  { href: "#servicios", label: "Servicios" },
  { href: "#redes", label: "Redes" },
  { href: "#galeria", label: "Galería" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-line bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a href="#top" className="flex items-center">
          <Image
            src="/images/logo-header.png"
            alt="Imperio Barber Studio"
            width={759}
            height={329}
            className="h-11 w-auto object-contain"
            priority
          />
        </a>

        <nav className="hidden gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-[0.75rem] uppercase tracking-[0.14em] text-bone-dim transition-colors hover:text-gold-bright"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden border border-gold px-5 py-2.5 text-[0.7rem] uppercase tracking-[0.16em] text-gold-bright transition-colors hover:bg-gold hover:text-ink md:inline-block"
        >
          Reservar Cita
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="text-gold md:hidden"
          aria-label="Abrir menú"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-ink px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.14em] text-bone-dim"
              >
                {l.label}
              </a>
            ))}
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 border border-gold px-5 py-3 text-center text-xs uppercase tracking-[0.16em] text-gold-bright"
            >
              Reservar Cita
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
