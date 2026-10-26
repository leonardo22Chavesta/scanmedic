export type ZoneId =
  | "cabeza"
  | "torax"
  | "mamas"
  | "columna"
  | "abdomen"
  | "pelvis"
  | "superior"
  | "inferior"
  | "especiales";

export type Zone = {
  id: ZoneId;
  label: string;
  short: string;
  description: string;
  image: string;
  studies: string[];
};

export const zones: Zone[] = [
  {
    id: "cabeza",
    label: "Cabeza y Cuello",
    short: "Cabeza",
    description: "Encéfalo, oídos, órbitas, hipófisis y cuello con antena dedicada de cabeza.",
    image: "/images/cabeza.webp",
    studies: [
      "Encéfalo",
      "Fosa Posterior",
      "Oído",
      "Conductos auditivos internos (CAI)",
      "Región Selar y Paraselar · Hipófisis",
      "Macizo Facial",
      "Órbitas y Vías ópticas",
      "Órbitas y nervios ópticos",
      "Encéfalo + Angio RM de encéfalo",
      "Encéfalo + Espectroscopía",
      "Angio de encéfalo arterial y venosa",
      "Encéfalo y Pares craneales",
      "Espectroscopía",
      "Difusión y mapa de ADC",
      "Cuello",
    ],
  },
  {
    id: "torax",
    label: "Tórax",
    short: "Tórax",
    description: "Mediastino, esternón y pared torácica para estudios traumáticos y oncológicos.",
    image: "/images/zonas/torax.svg",
    studies: ["Mediastino", "Esternón", "Pared Torácica Traumática", "Pared Torácica Oncológica", "Parrilla Costal"],
  },
  {
    id: "mamas",
    label: "Mamas",
    short: "Mamas",
    description: "Evaluación bilateral de mama, con protocolo para prótesis y seguimiento oncológico.",
    image: "/images/zonas/mamas.svg",
    studies: ["Mama Bilateral (Prótesis)", "Mama Oncológica"],
  },
  {
    id: "columna",
    label: "Columna",
    short: "Columna",
    description: "Columna completa o por segmentos, plexos y vista panorámica en un solo estudio.",
    image: "/images/espalda.webp",
    studies: [
      "Columna Total",
      "Columna cervical",
      "Columna dorsal",
      "Columna lumbo sacra",
      "Columna sacro coxígea",
      "Vista Panorámica",
      "Plexo Braquial",
      "Plexo Lumbo sacro",
    ],
  },
  {
    id: "abdomen",
    label: "Abdomen",
    short: "Abdomen",
    description: "Hígado, vías biliares, páncreas, riñones y glándulas suprarrenales.",
    image: "/images/zonas/abdomen.svg",
    studies: [
      "Abdomen superior",
      "Abdomen total",
      "Hígado",
      "Riñones",
      "Pared abdominal",
      "Hígado – Vías Biliares",
      "Colangioresonancia",
      "Páncreas",
      "Bazo",
      "Suprarrenales",
    ],
  },
  {
    id: "pelvis",
    label: "Pelvis",
    short: "Pelvis",
    description: "Pelvis ósea, órganos pélvicos y próstata multiparamétrica.",
    image: "/images/zonas/pelvis.svg",
    studies: [
      "Abdomen Inferior o Pelvis",
      "Pelvis Ósea",
      "Útero y ovarios",
      "Vejiga",
      "Recto-Sigmoides",
      "Recto",
      "Próstata Multiparamétrica",
    ],
  },
  {
    id: "superior",
    label: "Músculo Esquelético Superior",
    short: "Brazos",
    description: "Hombro, codo, muñeca y mano con antenas dedicadas de 16 a 18 elementos.",
    image: "/images/zonas/superior.svg",
    studies: [
      "Cintura Escapular",
      "Hombro",
      "Clavícula (Art. esterno clavicular)",
      "Brazo",
      "Codo",
      "Antebrazo",
      "Muñeca",
      "Mano",
    ],
  },
  {
    id: "inferior",
    label: "Músculo Esquelético Inferior",
    short: "Piernas",
    description: "Cadera, rodilla, tobillo y pie, incluida la artroresonancia de rodilla.",
    image: "/images/zonas/inferior.svg",
    studies: [
      "Cintura Pélvica",
      "Articulaciones sacro ilíacas",
      "Glúteos (Prótesis)",
      "Glúteos",
      "Cadera Unilateral",
      "Articulación Coxo Femoral",
      "Muslo – Fémur",
      "Rodilla",
      "Pierna",
      "Tobillo",
      "Pie",
      "Pie – Mediopié",
      "Pie – Antepié",
      "Artroresonancia de Rodilla",
    ],
  },
  {
    id: "especiales",
    label: "Estudios Especiales",
    short: "Especiales",
    description: "Estudios vasculares y cardíacos de alta complejidad.",
    image: "/images/zonas/especiales.svg",
    studies: ["Aorta Torácica", "Aorta Abdominal", "Corazón Morfológico"],
  },
];

export const extraServices = ["Contraste Paramagnético", "Difusión", "Sedación", "Placa Adicional", "CD"];

export const navLinks = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#examenes", label: "Exámenes" },
  { href: "#por-que-elegirnos", label: "¿Por qué elegirnos?" },
  { href: "#nuestro-trabajo", label: "Nuestro trabajo" },
  { href: "#preguntas-frecuentes", label: "Preguntas" },
  { href: "#contacto", label: "Contacto" },
];

export const stats = [
  { value: "+15", label: "años de experiencia" },
  { value: "1.5T", label: "Siemens Aera 48" },
  { value: "70 cm", label: "de apertura del túnel" },
  { value: "99%", label: "menos ruido con Quiet Suite" },
];

export const reasons = [
  "Seguridad y confianza en el diagnóstico.",
  "Atención personalizada, calidad y rapidez en el servicio.",
  "Moderna infraestructura.",
  "Calidad y precisión en nuestras imágenes.",
  "Túnel de 70 cm de apertura, ideal para pacientes claustrofóbicos y de elevada masa corporal.",
  "Audífonos para proteger tus oídos y hacer la experiencia más placentera.",
  "Comunicación en tiempo real con el tecnólogo durante tu estudio, con timbre de llamada.",
];

export const technology = [
  {
    title: "Quiet Suite",
    text: "De 70% hasta 99% de reducción de ruido sin comprometer la calidad de imagen en Traumatología y Neurología.",
  },
  {
    title: "48 canales simultáneos",
    text: "Recepción de 48 canales de radiofrecuencia en cada escaneo: uno de los equipos más rápidos que existen.",
  },
  {
    title: "TIM 4G",
    text: "Total Imaging Matrix integra todas las bobinas conectadas y evita reposicionar al paciente entre órganos.",
  },
  {
    title: "Antenas dedicadas",
    text: "Bobinas de 16 a 18 elementos para cabeza, hombro, rodilla, mano y pie: más de tres veces la información.",
  },
];

export const gallery = [
  {
    src: "/images/fotos/scan-medic-82.webp",
    alt: "Sala de resonancia con cielo iluminado y resonador Siemens MAGNETOM Aera",
    span: "col-span-2 row-span-2",
    position: "object-center",
  },
  { src: "/images/fotos/scan-medic-124.webp", alt: "Tecnóloga colocando la antena de muñeca a una paciente", span: "", position: "object-[30%_center]" },
  { src: "/images/fotos/scan-medic-16.webp", alt: "Tecnóloga preparando a una paciente con la antena de tórax", span: "", position: "object-[center_55%]" },
  { src: "/images/fotos/scan-medic-58.webp", alt: "Tecnóloga junto a una paciente en el resonador", span: "", position: "object-[70%_center]" },
  { src: "/images/fotos/scan-medic-81.webp", alt: "Paciente con antena de cabeza ingresando al resonador", span: "", position: "object-[45%_70%]" },
];

export const partners = [
  { src: "/images/marcas/mapfre.webp", name: "Mapfre" },
  { src: "/images/marcas/sanitas.webp", name: "Sanitas" },
  { src: "/images/marcas/log-lapositiva290.webp", name: "La Positiva" },
  { src: "/images/marcas/safap.webp", name: "Safap" },
  { src: "/images/marcas/logo-tudoc-color.webp", name: "TuDoc" },
  { src: "/images/marcas/alvarez.webp", name: "Clínica Álvarez" },
  { src: "/images/marcas/mariadelsocorro.webp", name: "María del Socorro" },
];

export const faqs = [
  {
    question: "¿Es necesario algún tipo de preparación?",
    answer:
      "Para una resonancia simple no hay preparación previa. Acude con ropa cómoda, sin cierres ni elementos metálicos. Si es de encéfalo, asiste con el cabello seco. Si el estudio es con contraste y tienes más de 60 años, necesitarás un examen previo de Urea y Creatinina. Antes de la cita te damos todas las pautas.",
  },
  {
    question: "¿Es un procedimiento doloroso?",
    answer:
      "No, en absoluto. Puede resultar algo incómodo por tener que permanecer inmóvil, pero es uno de los procedimientos más seguros de la medicina actual. Además contamos con herramientas para reducir al mínimo la incomodidad del sonido.",
  },
  {
    question: "¿Qué debería hacer si soy claustrofóbico?",
    answer:
      "Nuestro resonador Siemens Aera 48 de 1.5T tiene uno de los túneles de exploración más grandes del país (70 cm), pensado para pacientes claustrofóbicos, además de accesorios para mayor confort.",
  },
  {
    question: "¿Cuál es la duración del examen?",
    answer:
      "Depende del área de estudio, el número de secuencias, si es simple o con contraste y la cantidad de exámenes solicitados. En promedio, unos 30 minutos.",
  },
  {
    question: "¿Qué diferencia hay entre una Resonancia Magnética y una Tomografía?",
    answer:
      "La tomografía utiliza radiaciones ionizantes. La resonancia magnética no usa radiación sino ondas magnéticas, y no se ha demostrado ningún efecto dañino para el organismo.",
  },
  {
    question: "¿Qué pasa con los objetos metálicos?",
    answer:
      "No se puede ingresar a la sala con objetos metálicos. Comunica siempre cualquier antecedente quirúrgico con estructuras metálicas en el cuerpo. La resonancia no se puede realizar en portadores de clip de aneurisma o dispositivo auricular.",
  },
  {
    question: "¿Si soy gestante, puedo realizarme una resonancia?",
    answer:
      "Sí, ya que no utiliza radiación. Si el estudio es necesario durante el primer trimestre, se recomienda una evaluación previa por un médico.",
  },
  {
    question: "¿Es necesario llevar mis estudios previos?",
    answer:
      "Es recomendable. Resonancias, tomografías, ecografías, rayos X o biopsias relacionadas ayudan al médico radiólogo a orientar mejor tu informe.",
  },
];

export const contact = {
  address: "Calle Vía Láctea Nº 454, Santiago de Surco – Lima",
  phones: ["+51 (1) 355 2265", "+51 988 849 993", "+51 932 951 986"],
  whatsapp: "51988849993",
  emails: ["consultas@scanmedic.com.pe", "servicioalcliente@scanmedic.com.pe"],
  hours: "Lunes a Sábado · 8:00 a.m. a 8:00 p.m.",
  mapUrl: "https://maps.google.com/?q=Calle+Via+Lactea+454+Santiago+de+Surco+Lima",
};

export const studyOptions = zones.flatMap((zone) => zone.studies.map((study) => `${zone.label} · ${study}`));

export function findZone(id: ZoneId) {
  return zones.find((item) => item.id === id) ?? zones[0];
}
