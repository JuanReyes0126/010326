/* ============================================================
   CONFIGURACIÓN CENTRAL DEL SITIO
   ------------------------------------------------------------
   Toda la información institucional vive en este archivo.
   Para actualizar teléfonos, dirección, productos, textos o
   tasas, edite SOLO este archivo (y src/data/articles.ts).

   REGLA: los campos en `null` son información aún NO confirmada
   por la Cooperativa. La interfaz los muestra como "a consultar"
   hasta que se completen aquí. No los llene con datos ficticios.
   ============================================================ */

export type IconName =
  | "coin" | "piggy" | "calculator" | "phone" | "pin" | "clock"
  | "arrow" | "arrowUpRight" | "home" | "car" | "graduation" | "briefcase"
  | "pulse" | "users" | "shield" | "book" | "scale" | "handHeart"
  | "eye" | "sprout" | "doc" | "check" | "menu" | "close" | "chevron"
  | "user" | "card" | "lock" | "mail" | "directions" | "chat" | "calendar" | "bell";

/* ---------- Identidad ---------- */
export const site = {
  name: "Cooperativa San Francisco Javier, INC.",
  shortName: "San Francisco Javier",
  legalType: "Cooperativa de ahorro y crédito",
  city: "Santiago de los Caballeros",
  country: "República Dominicana",
  tagline: "Construimos juntos tu futuro financiero.",
  // TODO(logo): sustituir por el logotipo oficial cuando sea entregado.
  logoPending: true,
};

/* ---------- Fotografía ----------
   PENDING: sustituir por fotografía institucional oficial.
   Las imágenes actuales son de referencia. */
export const images = {
  heroPrincipal:
    "https://image.qwenlm.ai/generated-images/db008ee2-18a4-4e78-ad9d-561f91ec45c3/_result.png",
  heroEmprendedor:
    "https://image.qwenlm.ai/generated-images/99593fd8-d5af-48ec-825d-5762c973903c/_result.png",
  ahorroFamilia:
    "https://image.qwenlm.ai/generated-images/db920638-dfc9-402f-84da-91aafe7689ce/_result.png",
  santiago:
    "https://image.qwenlm.ai/generated-images/6ff5f9a0-60e8-477a-b9f9-32a0968dadab/_result.png",
  comunidad:
    "https://image.qwenlm.ai/generated-images/ae7b6daa-757c-4d5b-abdf-1242708da5d2/_result.png",
  hogarLlaves:
    "https://image.qwenlm.ai/generated-images/731ecec0-37d1-4fda-b965-5bab1278d1e2/_result.png",
};

/* ---------- Contacto (datos públicos confirmados) ---------- */
export const contactInfo = {
  phoneDisplay: "(829) 864-8524",
  phoneHref: "tel:+18298648524",
  // PENDING: correo institucional oficial
  email: null as string | null,
  // PENDING: número oficial de WhatsApp (NO usar otro número)
  whatsapp: null as string | null,
  addressLines: [
    "Carretera Luperón esquina Calle Olivo, frente a Trébol II",
    "Los Cerros de Gurabo",
    "Santiago de los Caballeros, República Dominicana",
  ],
  /* VERIFICADO: ficha oficial de Google (place_id obtenido del listado público
     de Google/Waze de la cooperativa, con teléfono coincidente (829) 864-8524).
     Coordenadas 19.4796, -70.6657 decodificadas del plus code oficial F8HM+RQM
     (estándar Open Location Code). */
  placeId: "ChIJD67Q3KbFsY4RfyTEWhTz2s4",
  coords: { lat: 19.4796, lng: -70.6657 },
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination_place_id=ChIJD67Q3KbFsY4RfyTEWhTz2s4",
  mapEmbedUrl:
    "https://www.google.com/maps?q=place_id:ChIJD67Q3KbFsY4RfyTEWhTz2s4&output=embed",
};

/* ---------- Horario (dato público confirmado) ---------- */
export interface DayHours {
  /** 0 = domingo … 6 = sábado */
  day: number;
  name: string;
  open: string;
  close: string;
  /** minutos desde medianoche, para cálculo de estado en vivo */
  startMin: number | null;
  endMin: number | null;
}
export const hours: DayHours[] = [
  { day: 1, name: "Lunes", open: "8:00 AM", close: "5:00 PM", startMin: 480, endMin: 1020 },
  { day: 2, name: "Martes", open: "8:00 AM", close: "5:00 PM", startMin: 480, endMin: 1020 },
  { day: 3, name: "Miércoles", open: "8:00 AM", close: "5:00 PM", startMin: 480, endMin: 1020 },
  { day: 4, name: "Jueves", open: "8:00 AM", close: "5:00 PM", startMin: 480, endMin: 1020 },
  { day: 5, name: "Viernes", open: "8:00 AM", close: "5:00 PM", startMin: 480, endMin: 1020 },
  { day: 6, name: "Sábado", open: "8:00 AM", close: "12:00 PM", startMin: 480, endMin: 720 },
  { day: 0, name: "Domingo", open: "Cerrado", close: "", startMin: null, endMin: null },
];

/* ---------- Navegación ---------- */
/* ============================================================
   UBICACIONES
   ------------------------------------------------------------
   Sede Principal: Gurabo (dirección, teléfono y coordenadas
   verificados). Sucursales: Pedro García (inaugurada en
   noviembre de 2024) y Maimón (nueva sucursal).
   IMPORTANTE: no agregar teléfonos, direcciones exactas ni
   coordenadas de las sucursales hasta que sean confirmados.
   ============================================================ */

export type LocationBadgeTone = "primary" | "neutral" | "gold";

export interface Location {
  id: string;
  name: string;
  fullName: string;
  badge: string;
  badgeTone: LocationBadgeTone;
  /** Dato adicional, p. ej. fecha de inauguración */
  extra?: string;
  /** Marca la etiqueta elegante "Nueva" */
  isNew?: boolean;
  addressLines: string[];
  phoneDisplay: string | null;
  phoneHref: string | null;
  directionsUrl: string;
  /** Solo para ubicaciones con coordenadas verificadas */
  mapEmbedUrl: string | null;
}

export const locations: Location[] = [
  {
    id: "gurabo",
    name: "Gurabo",
    fullName: "Sede Principal — Gurabo",
    badge: "Sede Principal",
    badgeTone: "primary",
    addressLines: contactInfo.addressLines,
    phoneDisplay: contactInfo.phoneDisplay,
    phoneHref: contactInfo.phoneHref,
    directionsUrl: contactInfo.directionsUrl,
    mapEmbedUrl: contactInfo.mapEmbedUrl,
  },
  {
    id: "pedro-garcia",
    name: "Pedro García",
    fullName: "Sucursal Pedro García",
    badge: "Sucursal",
    badgeTone: "neutral",
    extra: "Inaugurada en noviembre de 2024",
    addressLines: ["Distrito Municipal Pedro García", "Santiago, República Dominicana"],
    phoneDisplay: null,
    phoneHref: null,
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Pedro García, Santiago, República Dominicana"),
    mapEmbedUrl: null,
  },
  {
    id: "maimon",
    name: "Maimón",
    fullName: "Sucursal Maimón",
    badge: "Nueva",
    badgeTone: "gold",
    isNew: true,
    addressLines: ["Maimón, República Dominicana"],
    phoneDisplay: null,
    phoneHref: null,
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Maimón, República Dominicana"),
    mapEmbedUrl: null,
  },
];

export interface NavItem {
  label: string;
  to: string;
  short?: string;
}

export const navigation: NavItem[] = [
  { label: "Inicio", to: "/" },
  { label: "Nosotros", to: "/nosotros" },
  { label: "Ahorros", to: "/ahorros" },
  { label: "Préstamos", to: "/prestamos" },
  { label: "Servicios", to: "/servicios" },
  { label: "Calculadoras", to: "/calculadoras", short: "Calcula" },
  { label: "Educación Financiera", to: "/educacion-financiera", short: "Educación" },
  { label: "Noticias", to: "/noticias" },
  { label: "Sucursales", to: "/sucursales", short: "Sucursal" },
  { label: "Contacto", to: "/contacto" },
];

/* ---------- Redes sociales ----------
   PENDING: colocar las URLs oficiales cuando existan.
   Mientras tanto se muestran como "próximamente" (sin enlaces). */
export const socialLinks = [
  { name: "Facebook", url: null as string | null },
  { name: "Instagram", url: null as string | null },
  { name: "YouTube", url: null as string | null },
];

/* ---------- Accesos rápidos (Inicio) ---------- */
export const quickAccess: {
  icon: IconName;
  title: string;
  text: string;
  to: string;
  featured?: boolean;
}[] = [
  {
    icon: "briefcase",
    title: "Solicitar préstamo",
    text: "Conocer opciones de financiamiento para tus metas y proyectos.",
    to: "/prestamos",
    featured: true,
  },
  { icon: "piggy", title: "Abrir una cuenta de ahorro", text: "Comienza a construir tus metas financieras.", to: "/ahorros" },
  { icon: "users", title: "Hazte socio", text: "Conoce los beneficios y el proceso de afiliación.", to: "/hazte-socio" },
  { icon: "calculator", title: "Calculadora de préstamos", text: "Estima tu cuota mensual en segundos.", to: "/calculadoras" },
  { icon: "phone", title: "Contáctanos", text: "Habla con nuestro equipo de atención.", to: "/contacto" },
  { icon: "pin", title: "Nuestras sucursales", text: "Gurabo (Sede Principal), Pedro García y Maimón.", to: "/sucursales" },
];

/* ---------- Productos de ahorro ----------
   PENDING: nombre definitivo, tasa, monto mínimo, beneficios y
   requisitos oficiales de cada producto. rate/minAmount en null
   hasta recibir la información confirmada. */
export interface SavingsProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  rate: number | null;
  minAmount: number | null;
  benefits: string[];
  requirements: string[] | null;
  icon: IconName;
}
export const savingsProducts: SavingsProduct[] = [
  {
    id: "ahorro",
    name: "Ahorro",
    tagline: "Tu base para crecer",
    description:
      "Una cuenta pensada para que guardar dinero sea un hábito constante, con la cercanía y el acompañamiento que nos caracterizan.",
    rate: null,
    minAmount: null,
    benefits: ["Hábito de ahorro constante", "Acompañamiento cercano", "Condiciones claras en oficina"],
    requirements: null,
    icon: "coin",
  },
  {
    id: "ahorro-programado",
    name: "Ahorro programado",
    tagline: "Metas con fecha",
    description:
      "Define una meta y un plan de aportes periódicos para alcanzarla paso a paso, con disciplina y constancia.",
    rate: null,
    minAmount: null,
    benefits: ["Metas definidas", "Aportes periódicos", "Disciplina financiera"],
    requirements: null,
    icon: "calendar",
  },
  {
    id: "ahorro-infantil",
    name: "Ahorro infantil",
    tagline: "El futuro de los más pequeños",
    description:
      "Una opción para que las familias comiencen a construir el futuro educativo y personal de sus hijos desde hoy.",
    rate: null,
    minAmount: null,
    benefits: ["Pensado para familias", "Fomenta la cultura del ahorro", "Mirada de largo plazo"],
    requirements: null,
    icon: "sprout",
  },
  {
    id: "certificados",
    name: "Certificados y depósitos",
    tagline: "Ahorro a plazo",
    description:
      "Alternativas de ahorro a plazo para quienes buscan planificar sus finanzas con horizontes definidos.",
    rate: null,
    minAmount: null,
    benefits: ["Horizontes definidos", "Planificación financiera", "Asesoría personalizada"],
    requirements: null,
    icon: "doc",
  },
  {
    id: "otros-ahorros",
    name: "Otros productos",
    tagline: "Soluciones que crecen contigo",
    description:
      "Estamos ampliando nuestra oferta de ahorro. Consulta en oficina las opciones disponibles para tu perfil.",
    rate: null,
    minAmount: null,
    benefits: ["Oferta en crecimiento", "Atención personalizada"],
    requirements: null,
    icon: "card",
  },
];

/* ---------- Productos de crédito ----------
   PENDING: montos, plazos, tasas, requisitos y documentación
   oficial de cada línea. Los campos en null se muestran como
   "según evaluación" hasta recibir la información confirmada. */
export interface LoanProduct {
  id: string;
  name: string;
  icon: IconName;
  summary: string;
  description: string;
  amount: string | null;
  term: string | null;
  rate: number | null;
  requirements: string[] | null;
  documents: string[] | null;
}
export const loanProducts: LoanProduct[] = [
  {
    id: "personal",
    name: "Préstamos personales",
    icon: "user",
    summary: "Para tus metas y necesidades del día a día.",
    description:
      "Un financiamiento flexible para consolidar proyectos personales, imprevistos o planes que no pueden esperar.",
    amount: null,
    term: null,
    rate: null,
    requirements: null,
    documents: null,
  },
  {
    id: "vehiculos",
    name: "Vehículos",
    icon: "car",
    summary: "Estrena o renueva tu vehículo.",
    description:
      "Apoyo financiero para la adquisición de tu vehículo, con acompañamiento durante todo el proceso.",
    amount: null,
    term: null,
    rate: null,
    requirements: null,
    documents: null,
  },
  {
    id: "vivienda",
    name: "Vivienda",
    icon: "home",
    summary: "El hogar propio, más cerca.",
    description:
      "Alternativas de financiamiento orientadas a la adquisición, mejora o construcción de tu vivienda familiar.",
    amount: null,
    term: null,
    rate: null,
    requirements: null,
    documents: null,
  },
  {
    id: "educacion",
    name: "Educación",
    icon: "graduation",
    summary: "Invierte en tu formación.",
    description:
      "Financiamiento para estudios, cursos y desarrollo profesional tuyo o de tu familia.",
    amount: null,
    term: null,
    rate: null,
    requirements: null,
    documents: null,
  },
  {
    id: "negocios",
    name: "Negocios",
    icon: "briefcase",
    summary: "Impulsa tu emprendimiento.",
    description:
      "Capital de trabajo e inversión para pequeños negocios y emprendimientos de nuestra comunidad.",
    amount: null,
    term: null,
    rate: null,
    requirements: null,
    documents: null,
  },
  {
    id: "emergencias",
    name: "Emergencias",
    icon: "pulse",
    summary: "Respuesta cuando más lo necesitas.",
    description:
      "Una alternativa ágil para atender situaciones imprevistas con la tranquilidad de una institución cercana.",
    amount: null,
    term: null,
    rate: null,
    requirements: null,
    documents: null,
  },
  {
    id: "otros",
    name: "Otros destinos",
    icon: "card",
    summary: "Cuéntanos tu proyecto.",
    description:
      "¿Tienes una necesidad de financiamiento distinta? Conversa con nuestro equipo y evaluemos juntos tu caso.",
    amount: null,
    term: null,
    rate: null,
    requirements: null,
    documents: null,
  },
];

/* ---------- Beneficios del modelo cooperativo ----------
   Beneficios generales del cooperativismo (no financieros). */
export const memberBenefits: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "piggy",
    title: "Hábitos de ahorro",
    text: "El modelo cooperativo fomenta la constancia: ahorrar se convierte en parte de tu vida financiera.",
  },
  {
    icon: "briefcase",
    title: "Soluciones financieras",
    text: "Acceso a alternativas de ahorro y financiamiento pensadas para las personas de nuestra comunidad.",
  },
  {
    icon: "users",
    title: "Atención cercana",
    text: "No eres un número: te conocemos por tu nombre y acompañamos cada etapa de tus metas.",
  },
  {
    icon: "handHeart",
    title: "Participación cooperativa",
    text: "Cada socio es parte de la institución: el cooperativismo se construye entre todos.",
  },
  {
    icon: "book",
    title: "Educación financiera",
    text: "Contenidos y actividades para que tomes mejores decisiones con tu dinero.",
  },
  {
    icon: "sprout",
    title: "Apoyo para tus metas",
    text: "Desde el primer ahorro hasta un gran proyecto, caminamos contigo hacia tus objetivos.",
  },
];

/* ---------- Proceso de afiliación ---------- */
export const membershipSteps = [
  {
    title: "Conoce los requisitos",
    text: "Infórmate sobre las condiciones de afiliación vigentes en nuestra oficina o por teléfono.",
  },
  {
    title: "Completa tu solicitud",
    text: "Llena el formulario de ingreso con tus datos personales y de contacto.",
  },
  {
    title: "Entrega la documentación",
    text: "Presenta los documentos solicitados para completar tu evaluación.",
  },
  {
    title: "Forma parte de la comunidad",
    text: "Una vez aprobado tu ingreso, comienza a disfrutar del modelo cooperativo.",
  },
];

/* ---------- Valores ----------
   PENDING: sustituir por los valores institucionales oficiales.
   Los textos actuales son descriptivos generales. */
export const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "scale", title: "Integridad", text: "Actuamos con rectitud y coherencia en cada decisión." },
  { icon: "shield", title: "Responsabilidad", text: "Cuidamos los recursos de nuestros socios con diligencia." },
  { icon: "handHeart", title: "Servicio", text: "Las personas están en el centro de todo lo que hacemos." },
  { icon: "users", title: "Solidaridad", text: "Crecemos juntos: el bienestar de uno fortalece a todos." },
  { icon: "eye", title: "Transparencia", text: "Información clara y rendición de cuentas a nuestros socios." },
  { icon: "sprout", title: "Compromiso", text: "Trabajamos por el desarrollo sostenido de nuestra comunidad." },
];

/* ---------- Consejo / Directivos ----------
   PENDING: agregar fotos, nombres y cargos oficiales.
   NO se muestran personas ficticias mientras el array esté vacío. */
export interface BoardMember {
  name: string;
  role: string;
  photo: string | null;
}
export const boardMembers: BoardMember[] = [];

/* ---------- Servicios ---------- */
export const services: { icon: IconName; title: string; text: string; to: string; cta: string }[] = [
  {
    icon: "piggy",
    title: "Ahorro",
    text: "Opciones para construir hábitos financieros y alcanzar metas con constancia.",
    to: "/ahorros",
    cta: "Ver opciones de ahorro",
  },
  {
    icon: "briefcase",
    title: "Financiamiento",
    text: "Alternativas de crédito para proyectos personales, familiares y de negocio.",
    to: "/prestamos",
    cta: "Ver líneas de crédito",
  },
  {
    icon: "book",
    title: "Educación financiera",
    text: "Artículos y contenidos para tomar mejores decisiones con tu dinero.",
    to: "/educacion-financiera",
    cta: "Leer artículos",
  },
  {
    icon: "users",
    title: "Atención al socio",
    text: "Un equipo cercano, en oficina y por teléfono, para acompañarte siempre.",
    to: "/contacto",
    cta: "Contactar",
  },
];

/* ---------- Noticias ----------
   PENDING: las noticias oficiales se publicarán aquí (actividades,
   asambleas, talleres, comunicados…). Mientras tanto la sección
   muestra su estado "en preparación". */
export const newsCategories = [
  "Actividades",
  "Asambleas",
  "Talleres",
  "Educación",
  "Responsabilidad social",
  "Nuevos servicios",
  "Comunicados",
  "Aniversarios",
];
export interface NewsPost {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string | null;
  body: string[];
}
export const newsPosts: NewsPost[] = [];

/* ---------- Calculadora de préstamos ----------
   PENDING: la tasa oficial se definirá cuando la Cooperativa la
   proporcione. El valor `defaultRate` es SOLO un valor de ejemplo
   para que la herramienta funcione; la interfaz aclara que la
   tasa debe ser ajustada según la indicada por la institución. */
export const calculatorConfig = {
  defaultAmount: 250_000,
  minAmount: 10_000,
  maxAmount: 3_000_000,
  stepAmount: 5_000,
  defaultRate: 18, // ← EJEMPLO configurable. Sustituir por la tasa oficial.
  minRate: 1,
  maxRate: 60,
  stepRate: 0.5,
  defaultTermMonths: 36,
  minTermMonths: 3,
  maxTermMonths: 120,
  disclaimer:
    "Esta simulación es únicamente informativa. Las condiciones finales del préstamo están sujetas a evaluación y aprobación de la Cooperativa San Francisco Javier.",
};

/* ---------- Palabras del modelo cooperativo (franja animada) ---------- */
export const cooWords = [
  "Ahorro",
  "Confianza",
  "Comunidad",
  "Crecimiento",
  "Solidaridad",
  "Transparencia",
  "Educación financiera",
  "Compromiso",
];
