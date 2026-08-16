import type { Metadata } from "next";
import { Cinzel, Jost } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Imperio Barber Studio — Comas, Lima",
  description:
    "Imperio Barber Studio: barbería en Comas, Lima desde 2014. Cortes, color, barba y combos. Reserva tu cita en minutos.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${cinzel.variable} ${jost.variable}`}>
      <body className="font-body font-light antialiased">{children}</body>
    </html>
  );
}
