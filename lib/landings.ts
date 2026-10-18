// Textos copiados tal cual de las landings de venta en scanmedic.com.pe/resonancia/<slug>/.
// Solo cambian el título, la franja de precio, el título de contacto, la promo y una pregunta frecuente.

export const WHATSAPP_URL = "http://wa.link/towq5r";

// Video de Vimeo de la portada (el mismo en las 6 landings).
export const VIDEO_EMBED_URL = "https://player.vimeo.com/video/1189569917";

export type Landing = {
  slug: string;
  metaTitle: string;
  title: string;
  contactTitle: string;
  showPromo: boolean;
  priceQuestion: string;
};

export const landings: Landing[] = [
  {
    slug: "resonancia-mama-lima",
    metaTitle: "resonancia mama lima – Resonancia Magnetica en Surco, Lima",
    title: "Obtén tu resonancia de mama en 24 horas",
    contactTitle: "Agenda tu resonancia magnética de mama HOY y recibe tus resultados en 24 horas",
    showPromo: true,
    priceQuestion: "¿Sus precios de resonancia de mama son más caros que en otros lugares?",
  },
  {
    slug: "rm-columna-lumbar",
    metaTitle: "rm columna lumbar – Resonancia Magnetica en Surco, Lima",
    title: "Obtén tu resonancia magnética de Columna y Lumbar en 24 horas",
    contactTitle: "Agenda tu resonancia magnética HOY y recibe tus resultados en 24 horas",
    showPromo: true,
    priceQuestion: "¿Sus precios son más caros que en otros lugares?",
  },
  {
    slug: "rm-cabeza",
    metaTitle: "rm cabeza – Resonancia Magnetica en Surco, Lima",
    title: "Obtén tu resonancia magnética cerebral en 24 horas",
    contactTitle: "Agenda tu resonancia magnética HOY y recibe tus resultados en 24 horas",
    showPromo: false,
    priceQuestion: "¿Sus precios son más caros que en otros lugares?",
  },
  {
    slug: "colangioresonancia",
    metaTitle: "colangioresonancia – Resonancia Magnetica en Surco, Lima",
    title: "Obtén tu colangioresonancia en 24 horas",
    contactTitle: "Agenda tu resonancia magnética HOY y recibe tus resultados en 24 horas",
    showPromo: false,
    priceQuestion: "¿Sus precios son más caros que en otros lugares?",
  },
  {
    slug: "rodilla",
    metaTitle: "rodilla – Resonancia Magnetica en Surco, Lima",
    title: "Obtén tu resonancia magnética de Rodilla en 24 horas",
    contactTitle: "Agenda tu resonancia magnética HOY y recibe tus resultados en 24 horas",
    showPromo: true,
    priceQuestion: "¿Sus precios son más caros que en otros lugares?",
  },
  {
    slug: "resonancias-magneticas",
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
  headerCta: "Agendar mi cita ahora",
  cta: "Deseo agendar mi cita",
  heroText: "Agenda en menos de 5 minutos y obtén imágenes claras y precisas para tu médico.",
  heroPoints: ["Sin esperas largas , atención inmediata", "Cero riesgos , resonancia sin radiación", "Precios y tarifas accesibles"],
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
    "Citas inmediatas, incluso el mismo día.",
    "Al terminar tu examen, recibes las imágenes digitales de inmediato y las placas en 10 minutos",
    "Informe médico en 24 horas .",
    "Respondemos todas tus dudas.",
    "Si tienes claustrofobia, contamos con un resonador más amplio para tu comodidad.",
  ],
  specialtiesTitle: "Resonancias para cada especialidad médica",
  specialtiesText: "Nuestro equipo médico está listo para atenderte. Tecnología avanzada, sin dolor.",
  specialties: [
    { title: "RM Cerebral", items: ["Angioresonancia,", "Espectroscopia,", "Hipofisis,", "entre otros"], image: "/images/landing/cerebral.png" },
    { title: "RM Columna", items: ["Cervical,", "Dorsal,", "Lumbar,", "Panorámica", "entre otros"], image: "/images/landing/columna.png" },
    { title: "RM Abdominal", items: ["Colangioresonancia,", "Uroresonancia,", "entre otros"], image: "/images/landing/abdominal.png" },
    { title: "Otros:", items: ["Muñecas,", "Rodillas,", "Mama,", "Prostata,", "Corazon, entre otros"], image: "/images/landing/otros.png" },
  ],
  accreditationsLabel: "Acreditaciones",
  whyTitle: "¿Por que elegirnos?",
  whyText: "Porque sabemos lo que buscas: rapidez, confianza y sin obstáculos.",
  whyPoints: [
    "Respaldados por INDECI Y SUSALUD",
    "Autorizados por el MINSA",
    "Con una puntación de 4.7 estrellas de satisfacción.",
    "Precios justos para que no pagues de mas.",
  ],
  testimonialsTitle: "Lo que nuestros pacientes piensan",
  testimonials: [
    {
      title: "Cuidaron a mi mamá",
      quote: "“El personal fue atento y humano. Mi mamá se sintió cómoda y acompañada durante todo el procedimiento. Un servicio de gran calidad.”",
      name: "Dora Díaz",
      image: "/images/landing/cliente-1.png",
    },
    {
      title: "Servicio rápido y de calidad",
      quote: "“Todo el proceso fue ágil y cómodo, con un personal amable y profesional. Excelente atención, realmente A1. ¡Muy recomendado!”",
      name: "Christian Carlos",
      image: "/images/landing/cliente-2.png",
    },
    {
      title: "Precios accesibles",
      quote: "“Me explicaron cada paso con claridad. Atención excelente, equipos modernos y precios accesibles. Lo recomiendo con total confianza.”",
      name: "Milagritos Stephany",
      image: "/images/landing/cliente-3.png",
    },
  ],
  testimonialRole: "Paciente",
  locationLabel: "Ubicados en Santiago de Surco",
  locationText: "Olvídate de las largas esperas, imágenes borrosas o resultados demorados. Nosotros te brindamos:",
  locationPoints: [
    "Atención inmediata, incluso el mismo día",
    "Cero riesgos , resonancia sin radiación",
    "Informe médico en 24 hrs",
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
      answer:
        "Las imágenes digitales se entregan de inmediato y el informe médico al día siguiente, siempre antes de las 6 p. m. En caso de emergencia, podemos entregarlo el mismo día.",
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
