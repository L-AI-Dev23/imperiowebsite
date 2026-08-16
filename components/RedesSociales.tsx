"use client";

import Script from "next/script";
import { motion } from "framer-motion";
import { Instagram, Music2, Play } from "lucide-react";
import { redesSociales, videosRedes } from "@/lib/data";

const placeholders = Array.from({ length: 8 });

function extractInstagramEmbedUrl(url: string) {
  // Acepta /reel/ID/, /p/ID/, /tv/ID/ — con o sin barra final, con o sin query params
  const clean = url.split("?")[0].replace(/\/$/, "");
  return `${clean}/embed`;
}

function extractTikTokVideoId(url: string) {
  const match = url.match(/\/video\/(\d+)/);
  return match ? match[1] : null;
}

function VideoEmbed({ v }: { v: (typeof videosRedes)[number] }) {
  if (v.plataforma === "instagram") {
    return (
      <div className="aspect-[9/16] w-full overflow-hidden border border-line bg-ink-charcoal">
        <iframe
          src={extractInstagramEmbedUrl(v.url)}
          className="h-full w-full border-0"
          loading="lazy"
          allow="autoplay; encrypted-media"
          title="Reel de Instagram"
        />
      </div>
    );
  }

  // TikTok: embed oficial (blockquote + embed.js). El atributo
  // data-video-id es OBLIGATORIO según la documentación de TikTok — sin
  // él, el widget carga pero muestra "video no disponible".
  const tiktokId = extractTikTokVideoId(v.url);
  if (!tiktokId) return null;

  return (
    <div className="flex aspect-[9/16] w-full items-center justify-center overflow-hidden border border-line bg-ink-charcoal [&_section]:!m-0 [&_section]:!min-w-0">
      <blockquote
        className="tiktok-embed"
        cite={v.url}
        data-video-id={tiktokId}
        style={{ maxWidth: "100%", minWidth: "100%" }}
      >
        <a href={v.url} target="_blank" rel="noopener noreferrer" />
      </blockquote>
    </div>
  );
}

export default function RedesSociales() {
  const hayVideos = videosRedes.length > 0;
  const hayTiktok = videosRedes.some((v) => v.plataforma === "tiktok");

  return (
    <section id="redes" className="border-y border-line bg-ink-soft px-6 py-28">
      {hayTiktok && (
        <Script src="https://www.tiktok.com/embed.js" strategy="afterInteractive" />
      )}
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <span className="mb-4 block text-[0.72rem] uppercase tracking-[0.35em] text-gold">
            Síguenos
          </span>
          <h2 className="font-display text-3xl text-bone sm:text-4xl">
            En Redes
          </h2>
          <p className="mt-4 leading-relaxed text-bone-dim">
            Cortes, transformaciones y el día a día del estudio. Nuestros
            últimos videos de Instagram y TikTok.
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

        {hayVideos ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {videosRedes.map((v, i) => (
              <motion.div
                key={v.url}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 8) * 0.04 }}
              >
                <VideoEmbed v={v} />
              </motion.div>
            ))}
          </div>
        ) : (
          <>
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
              Agrega tus videos en lib/data.ts (videosRedes) para que aparezcan aquí
            </p>
          </>
        )}
      </div>
    </section>
  );
}