export type Barbero = {
  nombre: string;
  especialidad: string;
  avatar: string;
};

export type Sede = {
  id: string;
  nombre: string;
  direccion: string;
  mapaQuery: string; // used for Google Maps embed query
  mapsUrl: string;
  horario: string;
  barberos: Barbero[];
};

export const sedes: Sede[] = [
  {
    id: "comas",
    nombre: "Imperio Comas",
    direccion: "Av. Micaela Bastidas 299, Comas, Lima 01",
    mapaQuery: "IMPERIO+Barber+Studio+Av+Micaela+Bastidas+299+Comas+Lima",
    mapsUrl: "https://maps.app.goo.gl/UnkLC96xjX7DyNy98",
    horario: "Lunes a Domingo · 10:00 AM – 9:00 PM",
    barberos: [
      {
        nombre: "Obed Flores",
        especialidad: "Fades y diseño",
        avatar:
          "https://etaeiojyhplvtjbdmgfm.supabase.co/storage/v1/object/public/avatars/0b4521fc-3449-4ea1-bdb0-11db51cac60c/avatar.jpeg?t=1785637078823",
      },
      {
        nombre: "Piero Panta",
        especialidad: "Color y platinado",
        avatar:
          "https://etaeiojyhplvtjbdmgfm.supabase.co/storage/v1/object/public/avatars/20308bac-eb45-4bb0-8e78-0a9293d8a059/avatar.jpg?t=1785889313902",
      },
      {
        nombre: "Pool",
        especialidad: "Barba y clásicos",
        avatar:
          "https://etaeiojyhplvtjbdmgfm.supabase.co/storage/v1/object/public/avatars/8c8245cc-1bdb-442b-8a7e-499df9c6a3c0/avatar.jpeg?t=1785893626011",
      },
    ],
  },
  {
    id: "praderas",
    nombre: "Imperio Praderas",
    direccion: "Av. Micaela Bastidas 299, Comas, Lima 01",
    mapaQuery: "IMPERIO+Barber+Studio+Av+Micaela+Bastidas+299+Comas+Lima",
    mapsUrl: "https://maps.app.goo.gl/UnkLC96xjX7DyNy98",
    horario: "Lunes a Domingo · 10:00 AM – 9:00 PM",
    barberos: [
      {
        nombre: "Obed Flores",
        especialidad: "Fades y diseño",
        avatar:
          "https://etaeiojyhplvtjbdmgfm.supabase.co/storage/v1/object/public/avatars/0b4521fc-3449-4ea1-bdb0-11db51cac60c/avatar.jpeg?t=1785637078823",
      },
      {
        nombre: "Piero Panta",
        especialidad: "Color y platinado",
        avatar:
          "https://etaeiojyhplvtjbdmgfm.supabase.co/storage/v1/object/public/avatars/20308bac-eb45-4bb0-8e78-0a9293d8a059/avatar.jpg?t=1785889313902",
      },
      {
        nombre: "Pool",
        especialidad: "Barba y clásicos",
        avatar:
          "https://etaeiojyhplvtjbdmgfm.supabase.co/storage/v1/object/public/avatars/8c8245cc-1bdb-442b-8a7e-499df9c6a3c0/avatar.jpeg?t=1785893626011",
      },
    ],
  },
];

export type Servicio = {
  nombre: string;
  precio: string | null; // null = variable
  imagen: string | null;
  categoria: "Cortes" | "Color y Química" | "Barba y Facial" | "Combos";
};

export const servicios: Servicio[] = [
  { nombre: "Corte", precio: "30.00", imagen: "https://fadeartist.ca/wp-content/uploads/2026/06/styling-the-burst-fade.webp", categoria: "Cortes" },
  { nombre: "Marcado", precio: "10.00", imagen: null, categoria: "Cortes" },
  { nombre: "Corte Adulto Mayor", precio: "20.00", imagen: null, categoria: "Cortes" },
  { nombre: "Corte + Diseño Grande", precio: "35.00", imagen: null, categoria: "Cortes" },
  { nombre: "Ondulación", precio: null, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgZVt2gs3ZV2XDtFoWauQ4kMkCClVhc5idK5-KgxfYjIZY2MVRw-rLSlCB&s=10", categoria: "Color y Química" },
  { nombre: "Platinado", precio: null, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuDoHBsMrX3Efkj6akIgolxOiPvwRSfc8PWNJNX03JAyx0e1bSFRlWo6FL&s=10", categoria: "Color y Química" },
  { nombre: "Mechas Platinadas", precio: null, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_pmiV4B8T4_8u9oQkowz83tJy12SP7G6_HWrW03U7KMwbrmloeXHeyBpJ&s=10", categoria: "Color y Química" },
  { nombre: "Alisado", precio: null, imagen: null, categoria: "Color y Química" },
  { nombre: "Corte + Barba", precio: "40.00", imagen: "https://img.magnific.com/foto-gratis/hombre-joven-consiguiendo-su-barba-estilo-peluquero_23-2148985728.jpg?semt=ais_test_b&w=740&q=80", categoria: "Combos" },
  { nombre: "Corte + Barba + Facial", precio: "50.00", imagen: "https://i.pinimg.com/736x/38/fc/e7/38fce7a2251506384635964b659bd41a.jpg", categoria: "Combos" },
];

export const redesSociales = {
  instagram: {
    usuario: "@imperiobarberstudio",
    url: "https://www.instagram.com/imperiobarberstudio/",
  },
  tiktok: {
    usuario: "@imperio_barber.studi0",
    url: "https://www.tiktok.com/@imperio_barber.studi0",
  },
};

export type VideoRedes = {
  plataforma: "instagram" | "tiktok";
  url: string; // URL completa del post/reel/video (la que copias desde la app)
};

// Agrega aquí los links de tus reels de Instagram y videos de TikTok.
// Instagram: copia el link del reel/post (ej: https://www.instagram.com/reel/XXXXXXXXXXX/)
// TikTok: copia el link del video (ej: https://www.tiktok.com/@usuario/video/1234567890123456789)
// El video se muestra automáticamente en la sección "En Redes", sin tocar ningún componente.
export const videosRedes: VideoRedes[] = [
  { plataforma: "tiktok", url: "https://www.tiktok.com/@imperio_barber.studi0/video/7674117870405668116" },
  { plataforma: "tiktok", url: "https://www.tiktok.com/@imperio_barber.studi0/video/7672987252783418644" },
  { plataforma: "tiktok", url: "https://www.tiktok.com/@imperio_barber.studi0/video/7669935263753227541" },
  { plataforma: "tiktok", url: "https://www.tiktok.com/@imperio_barber.studi0/video/7666901105984490773" },
];

export const bookingUrl = "https://barberiaimperio.vercel.app/sedes";

export const pilares = [
  {
    titulo: "Desde 2014",
    texto:
      "Más de una década perfeccionando el oficio en Comas. Imperio nació como una barbería de barrio y se convirtió en referente.",
  },
  {
    titulo: "Barberos con oficio",
    texto:
      "Cada barbero se especializa en un estilo propio: fades, diseño, color o los cortes clásicos de toda la vida.",
  },
  {
    titulo: "Ambiente y detalle",
    texto:
      "Un espacio pensado para que la visita se sienta como un ritual, no como un trámite: música, orden y atención real.",
  },
  {
    titulo: "Reserva sin fricción",
    texto:
      "Agenda tu cita en menos de un minuto y llega directo a tu turno, sin esperas innecesarias.",
  },
];