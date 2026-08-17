/* ============================================================
   EDUCACIÓN FINANCIERA
   ------------------------------------------------------------
   Contenido educativo de carácter GENERAL. No constituye
   asesoría financiera personalizada (se aclara en la interfaz).
   Estos artículos pueden administrarse posteriormente desde
   un CMS sin modificar componentes.
   ============================================================ */

export interface Article {
  slug: string;
  title: string;
  category:
    | "Ahorro"
    | "Crédito"
    | "Presupuesto"
    | "Finanzas personales"
    | "Seguridad financiera"
    | "Emprendimiento";
  readMinutes: number;
  excerpt: string;
  body: string[];
  keyPoints: string[];
}

export const articleCategories = [
  "Ahorro",
  "Crédito",
  "Presupuesto",
  "Finanzas personales",
  "Seguridad financiera",
  "Emprendimiento",
] as const;

export const articles: Article[] = [
  {
    slug: "fondo-de-emergencia",
    title: "¿Cómo crear un fondo de emergencia?",
    category: "Finanzas personales",
    readMinutes: 5,
    excerpt:
      "Un fondo de emergencia es tu colchón de tranquilidad: te permite enfrentar imprevistos sin endeudarte ni tocar tus ahorros de largo plazo.",
    body: [
      "Los imprevistos no avisan: una reparación del hogar, un gasto médico o un período sin ingresos pueden aparecer en cualquier momento. Un fondo de emergencia es dinero apartado exclusivamente para esas situaciones, de forma que no tengas que recurrir a deudas costosas ni interrumpir tus metas de ahorro.",
      "El primer paso es definir un objetivo realista. Una referencia común entre especialistas en finanzas personales es contar con el equivalente a tres meses de gastos esenciales, aunque puedes comenzar con una meta más pequeña, como un mes de gastos, e ir ampliándola con el tiempo.",
      "Para construirlo, calcula cuánto representan tus gastos esenciales mensuales: alimentación, vivienda, servicios básicos, transporte y salud. Luego decide un aporte fijo mensual, aunque sea modesto: la constancia pesa más que el monto. Muchas personas separan este dinero apenas reciben sus ingresos, tratándolo como un compromiso más.",
      "Guarda tu fondo en un lugar separado de tu dinero de uso diario, idealmente una cuenta de ahorro que puedas retirar cuando lo necesites, pero que no veas todos los días. La clave es que esté disponible ante una emergencia real y protegido de los gastos por impulso.",
      "Por último, si llegas a usar una parte, no te desanimes: repón el monto gradualmente. Un fondo de emergencia no es un lujo, es la base que sostiene el resto de tu plan financiero.",
    ],
    keyPoints: [
      "Comienza con una meta pequeña y crece gradualmente.",
      "Calcula tus gastos esenciales mensuales como referencia.",
      "Aporta una cantidad fija apenas recibas tus ingresos.",
      "Mantén el fondo separado de tu dinero de uso diario.",
    ],
  },
  {
    slug: "presupuesto-mensual",
    title: "Cómo organizar un presupuesto mensual",
    category: "Presupuesto",
    readMinutes: 6,
    excerpt:
      "Un presupuesto no es una camisa de fuerza: es el mapa que te dice a dónde va tu dinero y te permite decidir con intención.",
    body: [
      "Presupuestar es simplemente decidir, antes de que termine el mes, qué harás con cada peso que entra. Sin ese plan, es fácil sentir que el dinero “desaparece” sin saber en qué.",
      "Comienza registrando tus ingresos reales del mes y tus gastos del mes anterior. Clasifica los gastos en tres grupos: esenciales (vivienda, alimentación, servicios, transporte), compromisos (deudas, cuotas, aportes) y variables (entretenimiento, gustos, salidas). Este diagnóstico te mostrará con claridad a dónde se está yendo tu dinero.",
      "Con esa información, asigna un monto a cada grupo para el nuevo mes. Una pauta sencilla que muchas familias utilizan es la regla 50/30/20: cerca de la mitad para necesidades esenciales, una parte para gastos variables y al menos un 20 % para ahorro y compromisos financieros. Ajústala a tu realidad: lo importante es que exista una partida para el ahorro, por pequeña que sea.",
      "Durante el mes, anota tus gastos o revísalos cada semana. No se trata de perseguir cada gasto, sino de notar a tiempo cuándo una categoría se está desviando del plan.",
      "Al cerrar el mes, compara lo planeado con lo ejecutado y ajusta el presupuesto siguiente. Con dos o tres ciclos, tendrás una herramienta propia, realista y tuya, que hará más fáciles todas tus decisiones financieras.",
    ],
    keyPoints: [
      "Registra ingresos y gastos reales antes de planificar.",
      "Clasifica: esenciales, compromisos y variables.",
      "Incluye siempre una partida de ahorro, aunque sea pequeña.",
      "Revisa semanalmente y ajusta cada mes.",
    ],
  },
  {
    slug: "antes-de-solicitar-un-prestamo",
    title: "¿Qué debes considerar antes de solicitar un préstamo?",
    category: "Crédito",
    readMinutes: 5,
    excerpt:
      "Un préstamo bien pensado es una herramienta de progreso; uno impulsivo puede convertirse en una carga. Estas preguntas te ayudarán a decidir.",
    body: [
      "Solicitar un crédito es una decisión importante. Antes de iniciar el proceso, vale la pena responder con honestidad algunas preguntas: ¿para qué necesito este dinero?, ¿es una necesidad o un deseo que puede esperar?, y ¿podré pagar la cuota sin sacrificar mis gastos esenciales?",
      "Analiza tu capacidad de pago. Suma tus ingresos mensuales y réstale tus gastos esenciales y las cuotas de deudas que ya tengas. La cuota del nuevo préstamo debería caber con holgura en lo que queda, dejando espacio para imprevistos. Si la cuota te obliga a “llegar justo” cada mes, conviene revisar el monto o el plazo.",
      "Infórmate sobre las condiciones: tasa de interés, plazo, cuota mensual, cargos asociados y consecuencias de un pago tardío. Si algo no está claro, pregunta hasta entenderlo; una institución seria siempre explicará cada punto con transparencia.",
      "Compara el costo total del crédito, no solo la cuota. Un plazo más largo reduce la cuota mensual, pero aumenta el total de intereses que pagarás. Busca el equilibrio entre una cuota cómoda y un costo total razonable.",
      "Finalmente, solicita únicamente lo que necesitas. Pedir de más “por si acaso” encarece el crédito y compromete tu capacidad de pago futura. Un préstamo es una herramienta: úsala con un propósito definido y un plan de pago claro.",
    ],
    keyPoints: [
      "Pregunta: ¿necesidad o deseo? ¿puedo pagar la cuota con holgura?",
      "Calcula tu capacidad de pago real antes de comprometerte.",
      "Entiende tasa, plazo, cargos y costo total del crédito.",
      "Solicita solo el monto que necesitas, con un propósito claro.",
    ],
  },
  {
    slug: "habitos-de-ahorro",
    title: "Cómo mejorar tus hábitos de ahorro",
    category: "Ahorro",
    readMinutes: 4,
    excerpt:
      "Ahorrar no depende de ganar más, sino de pequeños hábitos repetidos con constancia. Estas prácticas hacen la diferencia.",
    body: [
      "Muchas personas creen que no pueden ahorrar porque sus ingresos no alcanzan. Sin embargo, el ahorro es más un hábito que una cifra: quienes lo logran no necesariamente ganan más, sino que han construido rutinas que lo hacen automático.",
      "El primer hábito poderoso es pagarte primero: apenas recibas tus ingresos, separa el monto de ahorro antes de pagar cualquier otra cosa. Si esperas a fin de mes para ahorrar “lo que sobre”, casi nunca sobrará.",
      "El segundo es darle nombre a tu ahorro. Ahorrar “para algo” —la educación de tus hijos, un negocio, una vivienda, una emergencia— multiplica la motivación. Una meta con nombre y fecha se defiende mejor que un ahorro abstracto.",
      "El tercero es reducir las fugas silenciosas: gastos pequeños y repetidos que no notamos. No se trata de eliminar los gustos, sino de que sean conscientes y estén dentro del plan, no fuera de él.",
      "Por último, celebra los avances y no te castigues por los tropiezos. El ahorro es una carrera de resistencia: un mes difícil no borra el hábito construido. La constancia, no la perfección, es lo que construye patrimonio.",
    ],
    keyPoints: [
      "Págate primero: separa el ahorro al recibir tus ingresos.",
      "Ponle nombre y fecha a cada meta de ahorro.",
      "Identifica y controla las fugas de gastos pequeños.",
      "Constancia sobre perfección: el hábito es el verdadero activo.",
    ],
  },
  {
    slug: "protege-tu-dinero",
    title: "Protege tu dinero: señales de fraude financiero",
    category: "Seguridad financiera",
    readMinutes: 5,
    excerpt:
      "Los estafadores perfeccionan sus métodos cada día. Reconocer las señales a tiempo es la mejor protección para tu dinero.",
    body: [
      "La seguridad financiera también se cuida. Los fraudes más comunes llegan por llamadas, mensajes o correos que se hacen pasar por instituciones serias para obtener tus datos o tu dinero.",
      "Desconfía de toda comunicación que te pida claves, contraseñas, códigos de verificación o números completos de tarjetas. Las instituciones financieras legítimas nunca solicitan esa información por teléfono, mensaje o correo.",
      "Otra señal de alerta es la urgencia artificial: “tu cuenta será bloqueada hoy”, “debes actuar ahora”. La presión para decidir rápido es una táctica clásica para que no verifiques la información.",
      "También debes dudar de ofertas demasiado buenas para ser ciertas: premios que no esperabas, inversiones con retornos garantizados muy altos o préstamos que se aprueban sin ninguna evaluación. Si suena demasiado bueno, probablemente no sea real.",
      "Ante cualquier duda, no respondas ni hagas clic en enlaces: comunícate directamente con la institución por sus canales oficiales o visita tu oficina. Un minuto de verificación puede ahorrarte grandes pérdidas. Y si sospechas que fuiste víctima de un fraude, repórtalo de inmediato.",
    ],
    keyPoints: [
      "Nunca compartas claves, códigos ni contraseñas.",
      "Desconfía de la urgencia: verifica por canales oficiales.",
      "Duda de premios inesperados y retornos “garantizados”.",
      "Ante la duda, contacta directamente a tu institución.",
    ],
  },
  {
    slug: "finanzas-de-tu-negocio",
    title: "Finanzas sanas para tu pequeño negocio",
    category: "Emprendimiento",
    readMinutes: 6,
    excerpt:
      "Separar las finanzas del negocio de las personales es el primer paso para que tu emprendimiento crezca con bases sólidas.",
    body: [
      "Muchos pequeños negocios en nuestra comunidad nacen del esfuerzo familiar. El reto llega cuando el dinero del negocio y el del hogar se mezclan: sin saber cuánto gana realmente el negocio, es imposible hacerlo crecer.",
      "El primer paso es separar: una cuenta o un espacio exclusivo para el dinero del negocio, aunque sea sencillo. De ahí salen los insumos y gastos del negocio; de tus finanzas personales salen tus gastos de hogar. Si necesitas retirar dinero para ti, asígnate una partida fija, como un sueldo.",
      "El segundo paso es registrar. Anota cada venta y cada gasto, aunque sea en un cuaderno o una hoja de cálculo. Con algunas semanas de registro sabrás qué productos dejan más margen, qué gastos pesan más y si el negocio es rentable de verdad.",
      "El tercer paso es planificar: con tu registro, arma un presupuesto mensual del negocio que incluya reposición de inventario, gastos fijos, tu partida personal y una reserva para meses bajos. La reserva es especialmente importante para negocios con ventas variables.",
      "Finalmente, cuando llegue el momento de invertir en crecer —más inventario, un local, un equipo— evalúa el financiamiento con la misma disciplina que aplicarías a tus finanzas personales: propósito claro, cuota que el negocio pueda pagar y condiciones entendidas por completo.",
    ],
    keyPoints: [
      "Separa el dinero del negocio del dinero del hogar.",
      "Registra ventas y gastos desde el primer día.",
      "Asígnate una partida personal fija, no retiros al azar.",
      "Crea una reserva para los meses de ventas bajas.",
    ],
  },
];
