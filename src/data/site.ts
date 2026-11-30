// Datos centrales del sitio. Todo lo marcado con PENDIENTE debe confirmarlo Nadia.
export const site = {
  name: 'Nadia Cruz',
  title: 'Nadia Cruz · Corrección de estilo académica',
  tagline: 'Corrección de estilo para textos académicos',
  description:
    'Corrección de estilo, asesoría estructural, maquetación y revisión de originalidad de tesis, artículos y ensayos académicos.',
  url: 'https://www.nadiacruz.com', // Dominio definitivo
  // Correo solo para el aviso de privacidad (derechos ARCO); no se muestra en el resto del sitio.
  privacyEmail: 'adi.cor130@gmail.com',
  whatsapp: '525613939451',
  // Enlace del botón de WhatsApp, con mensaje prellenado.
  whatsappLink: 'https://wa.me/525613939451?text=Hola%2C%20Nadia.%20Me%20gustar%C3%ADa%20cotizar%20un%20servicio%20editorial%20para%20mi%20texto.%20Te%20comparto%20los%20detalles%20y%20una%20muestra%20de%203%20p%C3%A1ginas%20para%20que%20me%20indiques%20disponibilidad%20y%20presupuesto.%0A%0ATipo%20de%20documento%3A%0A%0AServicios%20que%20me%20interesan%3A%0A%0AN%C3%BAmero%20de%20p%C3%A1ginas%20o%20caracteres%3A%0A%0AFecha%20tentativa%20de%20entrega%3A%0A%0AEstoy%20al%20pendiente%20de%20tu%20respuesta.%20%C2%A1Gracias!',
  city: 'Ecatepec de Morelos',
  region: 'Estado de México',
  country: 'MX',
  // Servicio de formularios sin servidor (Web3Forms, Formspree o Netlify Forms).
  formAction: 'https://api.web3forms.com/submit',
  formKey: '1d97bdcc-5904-413a-bf2e-b629fe1e8420',
  // Analítica sin cookies. Deja vacío para desactivarla.
  // Plausible: { provider: 'plausible', domain: 'nadiacruz.com' }
  // Umami: { provider: 'umami', src: 'https://tu-umami/script.js', id: 'UUID' }
  analytics: null as null | { provider: 'plausible'; domain: string } | { provider: 'umami'; src: string; id: string },
  social: {
    instagram: '', // PENDIENTE (opcional)
    linkedin: '',
  },
};

export const nav = [
  { href: '/servicios/', label: 'Servicios' },
  { href: '/como-trabajo/', label: 'Cómo trabajo' },
  { href: '/sobre-mi/', label: 'Sobre mí' },
  { href: '/blog/', label: 'Blog' },
];

export const services = [
  {
    slug: 'correccion-de-estilo-academica',
    short: 'Corrección de estilo',
    title: 'Corrección de estilo académica',
    lead: 'Tu texto, con tu voz, pero claro, preciso y sin errores.',
    summary:
      'Reviso ortografía, gramática, puntuación, léxico y fluidez de tesis, artículos, ensayos y libros académicos, respetando las normas de tu institución o revista.',
    for: ['Tesis de licenciatura, maestría y doctorado', 'Artículos para revistas indexadas', 'Ensayos, capítulos y libros académicos', 'Ponencias y protocolos de investigación'],
  },
  {
    slug: 'asesoria-estructural-de-textos-academicos',
    short: 'Asesoría estructural',
    title: 'Asesoría estructural de textos académicos',
    lead: 'Un diagnóstico honesto de si tu argumento se sostiene.',
    summary:
      'Leo tu texto como lo haría un sinodal o un dictaminador: identifico tesis poco claras, argumentos ausentes, saltos lógicos y problemas de coherencia, y te digo cómo resolverlos.',
    for: ['Borradores de tesis antes de entregar al asesor', 'Artículos rechazados o con dictamen de “cambios mayores”', 'Ensayos argumentativos', 'Introducciones y marcos teóricos que no terminan de convencer'],
  },
  {
    slug: 'maquetacion-de-tesis-y-articulos',
    short: 'Maquetación',
    title: 'Maquetación de tesis y artículos',
    lead: 'Un documento impecable, listo para imprimir o enviar.',
    summary:
      'Doy formato profesional a tu documento según los lineamientos de tu universidad, revista o editorial: estilos, índices, tablas, figuras, notas y referencias. Te entrego el archivo final; la impresión y la publicación corren por tu cuenta.',
    for: ['Tesis con lineamientos institucionales', 'Artículos con plantilla de revista', 'Libros y memorias académicas (interiores)', 'Documentos en Google Docs, Word u OpenDocument'],
  },
  {
    slug: 'revision-de-plagio-e-ia',
    short: 'Revisión de plagio e IA',
    title: 'Revisión de plagio y uso de IA',
    lead: 'Entrega con la tranquilidad de saber qué verá tu universidad o tu revista.',
    summary:
      'Analizo tu texto con herramientas profesionales de similitud y de detección de IA, y te entrego un informe interpretado: qué coincidencias son citas correctas, cuáles requieren atención y qué corregir.',
    for: ['Tesis antes de entregarla a tu universidad', 'Artículos antes de enviarlos a una revista', 'Ensayos y trabajos finales', 'Autores que quieren entregar con tranquilidad'],
  },
] as const;
