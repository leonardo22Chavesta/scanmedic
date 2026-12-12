// Textos copiados tal cual de las landings de venta en scanmedic.com.pe/resonancia/<slug>/.
// Solo cambian el título, la franja de precio, el título de contacto, la promo y una pregunta frecuente.

// Mensaje predeterminado con el que se abre el chat de WhatsApp.
export const WHATSAPP_MESSAGE = "Hola, quiero consultar los servicios de resonancia magnética";
export const WHATSAPP_URL = `https://wa.me/51932951986?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
export const PHONE_URL = "tel:+51932951986";

// Videos de la portada: cada landing usa uno de estos dos.
// q_auto,w_960 hace que Cloudinary entregue un mp4 H.264 liviano (~3 MB en vez de ~18 MB en HEVC).
const VIDEO_SCAN = {
  url: "https://res.cloudinary.com/dehmmdpau/video/upload/q_auto,w_960/v1792615292/0505_3.mp4",
  poster: "/images/videos/portada%20resonancia%20scan.webp",
};
const VIDEO_OFERTA = {
  url: "https://res.cloudinary.com/dehmmdpau/video/upload/q_auto,w_960/v1792616932/0505_6.mp4",
  poster: "/images/videos/scan%20medic%20resonancia%20oferta.webp",
};

export type Landing = {
  slug: string;
  metaTitle: string;
  title: string;
  contactTitle: string;
  showPromo: boolean;
  video: { url: string; poster: string };
  showPromoBar: boolean;
  priceQuestion: string;
};

export const landings: Landing[] = [
  {
    slug: "resonancia-mama-lima",
    video: VIDEO_SCAN,
    showPromoBar: false,
    metaTitle: "resonancia mama lima – Resonancia Magnetica en Surco, Lima",
    title: "Obtén tu resonancia de mama en 24 horas",
    contactTitle: "Agenda tu resonancia magnética de mama HOY y recibe tus resultados en 24 horas",
    showPromo: true,
    priceQuestion: "¿Sus precios de resonancia de mama son más caros que en otros lugares?",
  },
  {
    slug: "rm-columna-lumbar",
    video: VIDEO_OFERTA,
    showPromoBar: true,
    metaTitle: "rm columna lumbar – Resonancia Magnetica en Surco, Lima",
    title: "Obtén tu resonancia magnética de Columna y Lumbar en 24 horas",
    contactTitle: "Agenda tu resonancia magnética HOY y recibe tus resultados en 24 horas",
    showPromo: true,
    priceQuestion: "¿Sus precios son más caros que en otros lugares?",
  },
  {
    slug: "rm-cabeza",
    video: VIDEO_OFERTA,
    showPromoBar: true,
    metaTitle: "rm cabeza – Resonancia Magnetica en Surco, Lima",
    title: "Obtén tu resonancia magnética cerebral en 24 horas",
    contactTitle: "Agenda tu resonancia magnética HOY y recibe tus resultados en 24 horas",
    showPromo: false,
    priceQuestion: "¿Sus precios son más caros que en otros lugares?",
  },
  {
    slug: "colangioresonancia",
    video: VIDEO_SCAN,
    showPromoBar: false,
    metaTitle: "colangioresonancia – Resonancia Magnetica en Surco, Lima",
    title: "Obtén tu colangioresonancia en 24 horas",
    contactTitle: "Agenda tu resonancia magnética HOY y recibe tus resultados en 24 horas",
    showPromo: false,
    priceQuestion: "¿Sus precios son más caros que en otros lugares?",
  },
  {
    slug: "rodilla",
    video: VIDEO_OFERTA,
    showPromoBar: true,
    metaTitle: "rodilla – Resonancia Magnetica en Surco, Lima",
    title: "Obtén tu resonancia magnética de Rodilla en 24 horas",
    contactTitle: "Agenda tu resonancia magnética HOY y recibe tus resultados en 24 horas",
    showPromo: true,
    priceQuestion: "¿Sus precios son más caros que en otros lugares?",
  },
  {
    slug: "resonancias-magneticas",
    video: VIDEO_OFERTA,
    showPromoBar: true,
    metaTitle: "Resonancias Magneticas – Resonancia Magnetica en Surco, Lima",
    title: "Obtén tu resonancia magnética en 24 horas",
    contactTitle: "Agenda tu resonancia magnética HOY y recibe tus resultados en 24 horas",
    showPromo: false,
    priceQuestion: "¿Sus precios son más caros que en otros lugares?",
  },
];

export function findLanding(slug: string) {
  return landings.find((landing) => landing.slug === slug);
}

export const landingCopy = {
  promoText: "Resonancias desde",
  promoPrice: "s/490",
  headerCta: "Agendar mi cita ahora",
  cta: "Deseo agendar mi cita",
  heroText: "**Agenda en menos de 5 minutos** y obtén imágenes claras y precisas para tu médico.",
  heroPoints: ["**Sin esperas largas** , atención inmediata", "**Cero riesgos** , resonancia sin radiación", "Precios y **tarifas accesibles**"],
  heroExpress: "**¿Urgente?** Informe en 3 horas por **S/45 más**.",
  heroProof: "Más de 50,000 estudios hechos",
  counters: [
    { label: "Pacientes", from: 45000, to: 50000, prefix: "+", suffix: "", decimals: 0 },
    { label: "Años", from: 1, to: 15, prefix: "+", suffix: "", decimals: 0 },
    { label: "Satisfacción", from: 1, to: 96, prefix: "", suffix: "%", decimals: 0 },
    { label: "Estrellas en Google", from: 1, to: 4.7, prefix: "", suffix: "", decimals: 1 },
  ],
  worry: "¿Te preocupa hacerte una resonancia magnética?",
  differenceTitle: "Asi hacemos la diferencia",
  differencePoints: [
    "**Citas inmediatas**, incluso el mismo día.",
    "Al terminar tu examen, recibes las imágenes digitales de inmediato y **las placas en 10 minutos**",
    "**Informe médico en 24 horas** .",
    "Respondemos todas tus dudas.",
    "**Si tienes claustrofobia**, contamos con un resonador más amplio para tu comodidad.",
  ],
  express: {
    question: "¿Lo necesitas hoy?",
    title: "Informe Express en 3 horas",
    price: "**+S/45** · Lunes a viernes",
    note: "Todos los exámenes, excepto corazón",
  },
  specialtiesTitle: "Resonancias para cada especialidad médica",
  specialtiesText: "Nuestro equipo médico está listo para atenderte. Tecnología avanzada, sin dolor.",
  specialties: [
    { title: "RM Cerebral", alt: "Resonancia magnética cerebral", image: "/images/cabeza.webp", items: ["Angioresonancia,", "Espectroscopia,", "Hipofisis,", "entre otros"] },
    { title: "RM Columna", alt: "Resonancia magnética de columna", image: "/images/espalda.webp", items: ["Cervical,", "Dorsal,", "Lumbar,", "Panorámica", "entre otros"] },
    { title: "RM Abdominal", alt: "Resonancia magnética abdominal", image: "/images/zonas/abdomen.svg", items: ["Colangioresonancia,", "Uroresonancia,", "entre otros"] },
    { title: "Otros:", alt: "Otras resonancias magnéticas", image: "/images/zonas/especiales.svg", items: ["Muñecas,", "Rodillas,", "Mama,", "Prostata,", "Corazon, entre otros"] },
  ],
  accreditationsLabel: "Acreditaciones",
  whyTitle: "¿Por que elegirnos?",
  whyText: "Porque sabemos lo que buscas: rapidez, confianza y sin obstáculos.",
  whyPoints: [
    "Respaldados por **INDECI Y SUSALUD**",
    "Autorizados por el **MINSA**",
    "Con una puntación de **4.7 estrellas** de satisfacción.",
    "**Precios justos** para que no pagues de mas.",
  ],
  // Falta el logo de SUSALUD: agregarlo aquí cuando esté en /public/images/landing.
  accreditationLogos: [
    { src: "/images/landing/indeci.webp", name: "INDECI" },
    { src: "/images/landing/minsa.webp", name: "MINSA" },
  ],
  testimonialsTitle: "Lo que nuestros pacientes piensan",
  testimonials: [
    {
      title: "Cuidaron a mi mamá",
      quote: "“El personal fue atento y humano. Mi mamá se sintió cómoda y acompañada durante todo el procedimiento. Un servicio de gran calidad.”",
      name: "Dora Díaz",
      avatar: "/images/testimonios/dora-diaz.webp",
    },
    {
      title: "Servicio rápido y de calidad",
      quote: "“Todo el proceso fue ágil y cómodo, con un personal amable y profesional. Excelente atención, realmente A1. ¡Muy recomendado!”",
      name: "Christian Carlos",
      avatar: "/images/testimonios/christian-carlos.webp",
    },
    {
      title: "Precios accesibles",
      quote: "“Me explicaron cada paso con claridad. Atención excelente, equipos modernos y precios accesibles. Lo recomiendo con total confianza.”",
      name: "Milagritos Stephany",
      avatar: "/images/testimonios/milagritos-stephany.webp",
    },
  ],
  testimonialRole: "Paciente",
  locationLabel: "Resonancia mágnetica en surco",
  locationText: "**Olvídate de las largas esperas**, imágenes borrosas o resultados demorados. Nosotros te brindamos:",
  locationPoints: [
    "**Atención inmediata**, incluso el mismo día",
    "**Cero riesgos** , resonancia sin radiación",
    "**Informe médico en 24 hrs**",
    "Promo Digital s/445 para ciertos estudios",
    "Tecnología Alemana Siemens 1.5T para máxima precisión",
    "Y si tienes Claustrofobia, contamos con un resonador amplio para mayor comodidad.",
  ],
  promoPoint: "Promo Digital s/445 para ciertos estudios",
  partnersTitle: "Convenios con establecimientos como:",
  faqTitle: "Preguntas Frecuentes",
  faqs: [
    {
      question: "¿La resonancia magnética duele o puede ser peligrosa?",
      answer: "No duele en absoluto y tampoco es dañina ya que no emite radiación. Es un estudio seguro, incluso para niños y adultos mayores.",
    },
    {
      question: "¿Qué pasa si me da claustrofobia y no puedo terminar el examen?",
      answer:
        "Si te da claustrofobia, contamos con un resonador mas amplio. De ser necesario también reprogramamos tu cita y te ofrecemos sedación para que puedas realizar el examen con total tranquilidad. Siempre nos adaptamos a ti y a tu bienestar.",
    },
    {
      question: "¿Cuánto tiempo tendré que esperar por los resultados?",
      answer: "24 horas sin costo adicional, o 3 horas con el Informe Express (S/45, lunes a viernes).",
    },
    {
      question: "PRICE_QUESTION",
      answer:
        "No. Tenemos una de las tarifas más accesibles en Lima, con descuentos en horario nocturno y convenios con seguros. Además, el precio incluye un lugar limpio, atención personalizada y la paciencia para atender todas tus dudas y darte el tiempo que necesites.",
    },
    {
      question: "¿Realmente puedo conseguir una cita rápida?",
      answer:
        "Sí. Tenemos una agenda flexible que nos permite atender urgencias el mismo día. A diferencia de los seguros o clínicas donde una cita puede tardar semanas, con nosotros recibes atención rápida y sin esperas largas.",
    },
  ],
  finalTitle: "Listos para atenderte con la calidad que mereces",
  finalText: "Agenda hoy tu resonancia magnética y recibe resultados confiables 24 horas.",
  copyright: "© All Rights Reserved.",
};

/** Puntos de la sección de ubicación según la landing (la promo no aparece en todas). */
export function locationPointsFor(landing: Landing) {
  return landingCopy.locationPoints.filter((point) => landing.showPromo || point !== landingCopy.promoPoint);
}

/** Preguntas frecuentes con la pregunta de precios propia de cada landing. */
export function faqsFor(landing: Landing) {
  return landingCopy.faqs.map((faq) => (faq.question === "PRICE_QUESTION" ? { ...faq, question: landing.priceQuestion } : faq));
}
