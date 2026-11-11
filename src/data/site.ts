// Datos centrales del sitio. Todo lo marcado con PENDIENTE debe confirmarlo Nadia.
export const site = {
  name: 'Nadia Cruz',
  title: 'Nadia Cruz · Corrección de estilo académica',
  tagline: 'Corrección de estilo para textos académicos',
  description:
    'Corrección de estilo, asesoría estructural, maquetación y revisión de originalidad de tesis, artículos y ensayos académicos.',
  url: 'https://www.nadiacruz.mx', // PENDIENTE: dominio definitivo
  email: 'hola@nadiacruz.mx', // PENDIENTE
  whatsapp: '520000000000', // PENDIENTE: número con lada, sin signos
  city: 'Ciudad de México', // PENDIENTE
  country: 'MX',
  // Servicio de formularios sin servidor (Web3Forms, Formspree o Netlify Forms).
  formAction: 'https://api.web3forms.com/submit',
  formKey: 'PENDIENTE-CLAVE-WEB3FORMS',
  // Analítica sin cookies. Deja vacío para desactivarla.
  // Plausible: { provider: 'plausible', domain: 'nadiacruz.mx' }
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
    lead: 'Descubre qué verá tu universidad o tu revista antes de que entregues tu texto.',
    summary:
      'Analizo tu texto con herramientas profesionales de similitud y de detección de IA, y te entrego un informe interpretado: qué coincidencias son citas correctas, cuáles requieren atención y qué corregir.',
    for: ['Tesis antes de entregarla a tu universidad', 'Artículos antes de enviarlos a una revista', 'Ensayos y trabajos finales', 'Autores que quieren entregar con tranquilidad'],
  },
] as const;
