import Image from "next/image";
import { Instagram, Music2 } from "lucide-react";
import { sedes, redesSociales, bookingUrl } from "@/lib/data";

export default function Footer() {
  const sede = sedes[0];

  return (
    <footer className="border-t border-line bg-ink px-6 pb-8 pt-14 text-center">
      <div className="mx-auto flex max-w-6xl flex-col items-center">
        <div className="mb-5 flex items-center gap-3">
          <Image
            src="/images/logo-header.png"
            alt="Imperio Barber Studio"
            width={44}
            height={44}
            className="h-10 w-10 object-contain"
          />
          <div className="text-left">
            <span className="block font-display tracking-widest text-bone">
              IMPERIO
            </span>
            <span className="block text-[0.58rem] uppercase tracking-[0.3em] text-gold">
              Barber Studio
            </span>
          </div>
        </div>

        <div className="plume-divider my-6">
          <span className="line" />
          <svg viewBox="0 0 24 24" fill="#c9a15d" className="h-5 w-5 flex-none">
            <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z" />
          </svg>
          <span className="line" />
        </div>

        <nav className="mb-6 flex flex-wrap justify-center gap-7 text-xs uppercase tracking-[0.1em] text-bone-dim">
          <a href="#imperio" className="hover:text-gold">
            El Imperio
          </a>
          <a href="#sedes" className="hover:text-gold">
            Sedes
          </a>
          <a href="#servicios" className="hover:text-gold">
            Servicios
          </a>
          <a href="#redes" className="hover:text-gold">
            Redes
          </a>
          <a href="#ubicacion" className="hover:text-gold">
            Ubicación
          </a>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold"
          >
            Reservar
          </a>
        </nav>

        <div className="mb-6 flex gap-4">
          <a
            href={redesSociales.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-line p-2.5 text-bone-dim transition-colors hover:border-gold hover:text-gold-bright"
            aria-label="Instagram"
          >
            <Instagram size={17} />
          </a>
          <a
            href={redesSociales.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-line p-2.5 text-bone-dim transition-colors hover:border-gold hover:text-gold-bright"
            aria-label="TikTok"
          >
            <Music2 size={17} />
          </a>
        </div>

        <p className="max-w-md text-xs leading-relaxed text-bone-dim">
          {sede.direccion} · {sede.horario}
        </p>

        <p className="mt-6 text-[0.7rem] tracking-[0.08em] text-gold-dim">
          EST. DESDE 2014 · COMAS, LIMA, PERÚ · © IMPERIO BARBER STUDIO
        </p>
      </div>
    </footer>
  );
}