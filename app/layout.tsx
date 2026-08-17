import type { Metadata } from "next";
import { Cinzel, Jost } from "next/font/google";
import "./globals.css";

// ⚠️ IMPORTANTE: reemplaza esta URL por tu dominio real cuando lo configures.
const SITE_URL = "https://imperiowebsite.vercel.app";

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Imperio Barber Studio — Barbería en Comas, Lima",
    template: "%s | Imperio Barber Studio",
  },
  description:
    "Imperio Barber Studio: la barbería referente de Comas, Lima desde 2014. Cortes, fades, diseño, color, barba y combos. Reserva tu cita en minutos.",
  keywords: [
    "Imperio Barber Studio",
    "barbería en Comas",
    "barbería Comas Lima",
    "barbershop Comas",
    "cortes de cabello Comas",
    "fade Comas",
    "barbería Lima Norte",
  ],
  authors: [{ name: "Imperio Barber Studio" }],
  creator: "Imperio Barber Studio",
  publisher: "Imperio Barber Studio",
  applicationName: "Imperio Barber Studio",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITE_URL,
    siteName: "Imperio Barber Studio",
    title: "Imperio Barber Studio — Barbería en Comas, Lima",
    description:
      "La barbería referente de Comas, Lima desde 2014. Cortes, fades, diseño, color, barba y combos. Reserva tu cita en minutos.",
    images: [
      {
        url: "/images/logo.png",
        width: 512,
        height: 512,
        alt: "Imperio Barber Studio",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Imperio Barber Studio — Barbería en Comas, Lima",
    description:
      "La barbería referente de Comas, Lima desde 2014. Cortes, fades, diseño, color, barba y combos.",
    images: ["/images/logo.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Barbershop",
  name: "Imperio Barber Studio",
  image: `${SITE_URL}/images/logo.png`,
  url: SITE_URL,
  telephone: "",
  priceRange: "S/ 10 - S/ 50",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Micaela Bastidas 299",
    addressLocality: "Comas",
    addressRegion: "Lima",
    postalCode: "Lima 01",
    addressCountry: "PE",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "21:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/imperiobarberstudio/",
    "https://www.tiktok.com/@imperio_barber.studi0",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${cinzel.variable} ${jost.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body font-light antialiased">{children}</body>
    </html>
  );
}