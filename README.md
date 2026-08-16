# Imperio Barber Studio

Sitio web de Imperio Barber Studio, construido con **Next.js 14 (App Router)**, **React** y **Tailwind CSS**.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Estructura

```
app/
  layout.tsx        # Layout raíz, fuentes (Cinzel + Jost), metadata
  page.tsx           # Ensambla todas las secciones
  globals.css         # Tokens globales y el divisor "pluma" (elemento de marca)
components/
  Header.tsx          # Navegación fija + botón de reserva
  Hero.tsx             # Sección de impacto inicial
  Pilares.tsx          # "El Imperio": historia y propuesta de valor
  Sedes.tsx            # Selector de sede, mapa y barberos por sede
  Servicios.tsx        # Servicios agrupados por categoría
  RedesSociales.tsx    # Botones de Instagram/TikTok + grid de video (placeholder)
  Galeria.tsx           # Fotos del local y cortes (placeholder)
  CTAReserva.tsx        # Banda de conversión final
  Footer.tsx             # Navegación, redes, contacto
lib/
  data.ts               # Modelo de datos: sedes, barberos, servicios, redes sociales
public/images/
  logo.jpeg               # Logo del negocio
```

## Cómo agregar la segunda sede

Edita `lib/data.ts` y agrega un objeto más al arreglo `sedes`, con su `id`, `direccion`, `mapaQuery` (para el embed de Google Maps), `mapsUrl`, `horario` y sus 3 `barberos`. El selector de sedes en la sección "Sedes" se activa automáticamente cuando hay más de una.

## Cómo conectar Instagram y TikTok

1. Actualiza las URLs en `redesSociales` dentro de `lib/data.ts`.
2. Reemplaza el grid de placeholders en `components/RedesSociales.tsx` por los embeds reales (por ejemplo, el widget oficial de Instagram/TikTok, o una integración con su API).

## Cómo subir las fotos de la galería

Coloca las imágenes en `public/images/galeria/` y reemplaza los bloques placeholder en `components/Galeria.tsx` por componentes `<Image />` de `next/image` apuntando a esos archivos.

## Despliegue

Este proyecto está listo para desplegar en [Vercel](https://vercel.com): conecta el repositorio o sube la carpeta con `vercel --prod`.
