type Detail = {
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  includes: { title: string; text: string }[];
  excludes: string[];
  deliverables: string[];
  pricing: string;
  faq: { q: string; a: string }[];
  packages?: { name: string; who: string; includes: string; prices: [string, string][]; delivery: string }[];
  packagesNote?: string;
  notice?: string;
};

export const details: Record<string, Detail> = {
  'correccion-de-estilo-academica': {
    metaTitle: 'Corrección de estilo de tesis y artículos académicos',
    metaDescription:
      'Corrección de estilo y ortotipográfica de tesis, artículos y ensayos. Control de cambios, normas MLA, APA 7, Chicago u otro y cotización en 24 horas.',
    intro: [
      'Escribir una tesis o un artículo exige meses de investigación, y es normal que, después de tanto tiempo, ya no veas sus errores. La corrección de estilo es la lectura profesional que lo deja claro, correcto y coherente sin cambiar lo que quieres decir.',
      'Reviso tu documento palabra por palabra en control de cambios, para que veas cada ajuste y decidas qué aceptar. Además, dejo comentarios al margen cuando una decisión merece explicación, para que puedas aplicarla en el resto de tu escritura.',
    ],
    includes: [
      { title: 'Corrección ortotipográfica', text: 'Ortografía, acentuación, puntuación, mayúsculas, cursivas, abreviaturas, cifras y uso uniforme de comillas y guiones.' },
      { title: 'Gramática y sintaxis', text: 'Concordancias, uso de preposiciones (“con base en”, no “en base a”), gerundios, oraciones demasiado largas y construcciones ambiguas.' },
      { title: 'Léxico y registro académico', text: 'Precisión terminológica, repeticiones, muletillas, coloquialismos y anglicismos innecesarios.' },
      { title: 'Claridad y fluidez', text: 'Reordeno frases y ajusto conectores para que cada párrafo se lea con naturalidad y avance hacia su idea central.' },
      { title: 'Revisión de citas y referencias', text: 'Verifico que las citas en el texto coincidan con la lista de referencias y que ambas sigan el estilo solicitado (MLA, APA 7, Chicago u otro).' },
      { title: 'Uniformidad', text: 'Criterios consistentes en todo el documento: siglas, nombres propios, numeración de tablas y figuras, y títulos.' },
    ],
    excludes: [
      'No reescribo el contenido ni redacto por ti: el texto y las ideas siguen siendo tuyos.',
      'La revisión del texto dentro de figuras y tablas no está incluida: se cotiza aparte.',
      'No verifico datos, cálculos ni resultados estadísticos.',
      'Si detecto problemas de argumentación, te los señalo; resolverlos a fondo corresponde a la asesoría estructural.',
    ],
    deliverables: [
      'Archivo con control de cambios y comentarios al margen.',
      'Versión limpia con todos los cambios aceptados.',
      'Una ronda de dudas sobre las correcciones, por correo o videollamada breve.',
    ],
    pricing:
      'El precio depende de la extensión (por cuartilla o por palabra), del estado del texto y del plazo. Para darte un precio cerrado, necesito ver el documento o una muestra de hasta 3 páginas de un capítulo intermedio (no de la introducción, que suele estar más trabajada). La revisión de figuras y tablas se cotiza aparte.',
    faq: [
      { q: '¿Cuál es la diferencia entre corrección de estilo y corrección ortotipográfica?', a: 'La ortotipográfica atiende errores de ortografía, puntuación y tipografía. La de estilo va más allá: mejora la claridad, la sintaxis, el léxico y la fluidez. En mis servicios de corrección de estilo siempre incluyo también la ortotipográfica.' },
      { q: '¿Cuánto tiempo tardas en corregir una tesis?', a: 'Depende de la extensión y del estado del texto. Como referencia, una tesis de licenciatura de unas 100 páginas suele tomar entre 7 y 10 días hábiles. Si tienes una fecha límite cercana, dímelo al pedir tu cotización y lo revisamos.' },
      { q: '¿Corriges textos de cualquier disciplina?', a: 'Me especializo en ciencias sociales, humanidades y textos de divulgación. En otras áreas, como ciencias de la salud, exactas o ingenierías, corrijo la redacción, la estructura y el formato; el contenido disciplinar lo validan tú y tu asesor.' },
      { q: '¿Corriges textos en inglés?', a: 'Me especializo en textos en español. Si tu artículo está en otro idioma, puedo recomendarte a un colega de confianza.' },
      { q: '¿Mi texto está seguro contigo?', a: 'Sí. Tu documento solo se usa para el trabajo acordado, no lo comparto con terceros y lo elimino al terminar.' },
    ],
  },
  'asesoria-estructural-de-textos-academicos': {
    metaTitle: 'Asesoría de argumentación y estructura para tesis',
    metaDescription:
      'Diagnóstico de coherencia, argumentación y estructura para tesis y artículos: detecto argumentos ausentes y saltos lógicos y te digo cómo resolverlos.',
    intro: [
      'A veces el problema de un texto no está en las comas, sino en su arquitectura: una tesis que no se enuncia con claridad, capítulos que no dialogan entre sí, afirmaciones sin sustento o un marco teórico que no conduce a ninguna parte. Ninguna corrección de estilo puede arreglar eso.',
      'En la asesoría estructural leo tu texto como lo haría un sinodal o un dictaminador exigente y te entrego un diagnóstico claro: qué funciona, qué falta y qué hacer para que tu argumento se sostenga. Tú haces los cambios; yo te indico el camino.',
    ],
    includes: [
      { title: 'Claridad de la tesis o pregunta central', text: 'Compruebo que el texto plantee con precisión qué se defiende o qué se investiga, y que lo sostenga hasta las conclusiones.' },
      { title: 'Argumentación', text: 'Identifico afirmaciones sin respaldo, argumentos ausentes o débiles, falacias y contraargumentos que conviene atender.' },
      { title: 'Coherencia y cohesión', text: 'Señalo saltos lógicos, contradicciones, repeticiones de ideas y apartados que no se conectan con el objetivo general.' },
      { title: 'Estructura y orden', text: 'Evalúo si el índice responde a una progresión lógica y propongo reorganizaciones cuando el orden dificulta la lectura.' },
      
    ],
    excludes: [
      'No evalúo la validez científica de tu metodología ni de tus datos; eso corresponde a tu asesor o comité.',
      'No redacto los apartados faltantes: te digo qué falta y cómo abordarlo.',
      'No incluye corrección de estilo línea por línea (puede contratarse después, con descuento).',
    ],
    deliverables: [
      'Informe de diagnóstico con observaciones priorizadas: qué atender primero y por qué.',
      'Comentarios al margen en tu documento, señalando cada problema en su lugar.',
      'Una sesión por videollamada de 45 minutos para revisar el informe y resolver dudas.',
    ],
    pricing:
      'Se cotiza según la extensión y la profundidad del análisis. Puedo revisar el texto completo o solo los capítulos que más te preocupan (por ejemplo, introducción y marco teórico).',
    faq: [
      { q: '¿En qué momento conviene una asesoría estructural?', a: 'Lo ideal es antes de la corrección de estilo, cuando ya tienes un borrador completo o casi completo. No tiene sentido pulir frases de un apartado que quizá debas reorganizar o reescribir.' },
      { q: '¿Sustituye a mi asesor de tesis?', a: 'No. Tu asesor conoce tu campo y valida el contenido. Yo aporto una mirada externa sobre cómo está construido el texto y si el argumento se entiende y se sostiene. Ambas miradas se complementan.' },
      { q: '¿Me sirve si me rechazaron un artículo?', a: 'Sí. Puedo leer el artículo junto con los dictámenes y ayudarte a entender qué cambios estructurales piden los revisores y cómo atenderlos en tu nueva versión.' },
    ],
  },
  'maquetacion-de-tesis-y-articulos': {
    metaTitle: 'Maquetación y formato de tesis y artículos',
    metaDescription:
      'Maquetación de tesis, artículos y libros académicos según los lineamientos de tu universidad o revista: estilos, índices, tablas, figuras y referencias.',
    intro: [
      'El contenido de tu tesis está listo, pero el documento no: márgenes que no cumplen los lineamientos, un índice que no se actualiza, tablas que se parten entre páginas y numeraciones que se desordenan con cada cambio. La maquetación resuelve todo eso.',
      'Doy formato profesional a tu documento según las normas de tu institución, revista o editorial, y te entrego un archivo final listo para imprimir o enviar. Importante: me encargo solo de la maquetación; la impresión, el registro y la publicación los gestionas tú o tu institución.',
    ],
    includes: [
      { title: 'Lineamientos institucionales', text: 'Márgenes, tipografía, interlineado, portada, páginas preliminares y numeración según la guía de tu universidad o la plantilla de la revista.' },
      { title: 'Estilos y jerarquía de títulos', text: 'Configuro estilos para que títulos, subtítulos, citas en bloque y notas se vean uniformes y se generen índices automáticos.' },
      { title: 'Índices automáticos', text: 'Índice general, de tablas y de figuras, actualizables con un clic.' },
      { title: 'Tablas, figuras y ecuaciones', text: 'Formato consistente, numeración, títulos y fuentes; evito cortes y espacios en blanco innecesarios.' },
      { title: 'Notas y referencias', text: 'Notas al pie y lista de referencias con sangría francesa y formato homogéneo.' },
      { title: 'Archivo final', text: 'Entrega del documento editable y de su versión en PDF lista para impresión o envío.' },
    ],
    excludes: [
      'No imprimo, encuaderno ni publico documentos.',
      'No gestiono ISBN, DOI ni registros ante tu institución.',
      'No corrijo el texto durante la maquetación (te recomiendo hacer la corrección antes; ambos servicios pueden combinarse).',
    ],
    deliverables: [
      'Documento editable con estilos configurados, en Google Docs, Word u OpenDocument, según prefieras.',
      'PDF final con fuentes incrustadas, listo para imprimir o enviar.',
      'Una ronda de ajustes tras tu revisión.',
    ],
    pricing:
      'Depende del número de páginas, de la cantidad de tablas y figuras y de los lineamientos que debas cumplir. Envíame tu documento y la guía de formato para darte un precio cerrado.',
    faq: [
      { q: '¿Puedes adaptar mi tesis a los lineamientos de mi universidad?', a: 'Sí. Comparte conmigo la guía oficial de formato de tu institución (o el enlace) y la aplico a todo el documento.' },
      { q: '¿Imprimes o publicas la tesis?', a: 'No. Me encargo únicamente de la maquetación y te entrego los archivos finales. La impresión y la publicación corren por tu cuenta o la de tu institución.' },
      { q: '¿Conviene corregir antes de maquetar?', a: 'Sí, siempre. Si el texto cambia después de maquetarlo, se pueden mover tablas, saltos de página e índices. Si contratas ambos servicios, primero corrijo y después maqueto.' },
    ],
  },
  'revision-de-plagio-e-ia': {
    metaTitle: 'Revisión de plagio e IA en tesis y artículos',
    metaDescription:
      'Revisa tu tesis o artículo antes de entregarlo: análisis de similitud, señales de IA e informe interpretado por una correctora académica.',
    intro: [
      'Antes de entregar tu tesis o de enviar tu artículo a una revista, vale la pena saber qué encontrará quien lo evalúe. Cada vez más instituciones someten los trabajos a detectores de plagio o de inteligencia artificial. Si el informe arroja un índice de similitud alto o atribuye a la IA una parte considerable del texto, tu titulación o tu publicación pueden retrasarse, incluso cuando el problema son solo citas mal referenciadas.',
      'Reviso tu texto con herramientas profesionales que detectan similitudes, así como uso de IA. Sin embargo, el informe automático es solo el punto de partida: leo cada coincidencia, analizo cada fragmento señalado, distingo las citas correctas de lo que sí requiere atención. Al final, te indico con precisión qué corregir para que entregues sin sorpresas.',
    ],
    includes: [
      { title: 'Análisis de similitud', text: 'Comparo tu texto con millones de fuentes académicas y de internet para encontrar fragmentos coincidentes.' },
      { title: 'Señales de uso de IA', text: 'Uso dos detectores distintos y te muestro el rango de resultados, no un número aislado.' },
      { title: 'Lectura experta de cada coincidencia', text: 'Clasifico lo encontrado en citas correctas, frases comunes de tu disciplina y pasajes que sí debes revisar.' },
      { title: 'Revisión de citas y referencias', text: 'Detecto citas sin comillas, paráfrasis demasiado cercanas al original y referencias que faltan.' },
      { title: 'Recomendaciones concretas', text: 'Te indico página por página qué citar, qué parafrasear y qué conviene reescribir con tu propia voz.' },
      { title: 'Re-verificación incluida', text: 'Cuando hagas tus correcciones, vuelvo a analizar el texto una vez sin costo.' },
    ],
    excludes: [
      'No reescribo tu texto para “bajar el porcentaje” ni para evadir detectores: te muestro qué corregir y cómo, y la reescritura es tuya.',
      'No emito certificados de originalidad: ninguna herramienta puede garantizar la ausencia total de plagio o de IA.',
      'No uso Turnitin, que solo se vende a instituciones; por eso tus porcentajes pueden variar respecto a los de tu universidad.',
    ],
    deliverables: [
      'Informe en PDF con un dictamen claro, el desglose de coincidencias, las señales de IA y las recomendaciones.',
      'Los reportes originales de las herramientas.',
      'Una re-verificación tras tus correcciones.',
      'Confirmación por correo de que tu archivo fue eliminado al terminar.',
    ],
    pricing:
      'Desde 950 MXN para artículos y ensayos de hasta 10,000 palabras, y desde 2,400 MXN para tesis completas. Si contratas también la corrección de estilo, la revisión tiene 40 % de descuento. Para artículos que vas a enviar a revista ofrezco una prevalidación con iThenticate, la herramienta que usan muchas editoriales.',
    packages: [
      { name: 'Revisión de originalidad', who: 'Si vas a entregar tu tesis o trabajo a tu universidad', includes: 'Análisis de similitud, señales de IA con dos herramientas, informe interpretado en PDF y 1 re-verificación', prices: [['Hasta 10,000 palabras', '950'], ['Hasta 30,000 palabras', '1,500'], ['Hasta 100,000 palabras', '2,400']], delivery: '2 días hábiles' },
      { name: 'Originalidad con acompañamiento', who: 'Si necesitas ayuda para resolver lo que salió', includes: 'Todo lo anterior, corrección de las citas y referencias señaladas, guía pasaje por pasaje de qué reescribir y videollamada de 30 minutos', prices: [['Hasta 10,000 palabras', '1,400'], ['Hasta 30,000 palabras', '2,200'], ['Hasta 100,000 palabras', '3,500']], delivery: '4 días hábiles' },
      { name: 'Prevalidación para revista', who: 'Si vas a enviar un artículo a una revista', includes: 'Reporte de iThenticate (la base que usan muchas revistas), interpretación y sugerencias', prices: [['Hasta 25,000 palabras', '3,200']], delivery: '3 días hábiles' },
    ],
    // PENDIENTE: volver a indicar "IVA aparte" cuando Nadia emita facturas.
    packagesNote: 'Precios en pesos mexicanos. 40 % de descuento si la contratas junto con la corrección de estilo. Re-verificación adicional: 400 MXN.',
    notice:
      'Este informe se elabora con herramientas comerciales de detección de similitud y de escritura generada por IA, interpretadas por una correctora profesional. Ninguna herramienta puede garantizar la ausencia total de plagio ni de uso de inteligencia artificial. Los resultados de IA son indicios probabilísticos, no pruebas, y pueden dar falsos positivos, sobre todo en textos académicos formales. Las bases de datos consultadas no son idénticas a las de Turnitin u otros sistemas institucionales, por lo que los porcentajes pueden diferir de los que obtenga su universidad o revista. Este informe es una herramienta de mejora para el autor y no constituye un dictamen oficial ni una certificación de originalidad.',
    faq: [
      { q: '¿Me garantizas 0 % de plagio o de IA?', a: 'No, y desconfía de quien lo prometa. Te garantizo una lectura profesional de los resultados y recomendaciones claras para que tu texto llegue en las mejores condiciones.' },
      { q: '¿Por qué mi porcentaje puede ser distinto al de mi universidad?', a: 'Cada herramienta consulta bases de datos diferentes. Mi informe te muestra los riesgos reales, aunque el número exacto varíe.' },
      { q: 'Escribí todo yo, ¿por qué un detector dice que usé IA?', a: 'Los detectores de IA dan falsos positivos, sobre todo con escritura académica formal. Por eso no los trato como prueba: reviso los pasajes y te explico qué los hace parecer automáticos.' },
      { q: '¿Qué pasa con mi texto? ¿Queda guardado?', a: 'Configuro las herramientas para que tu documento no se añada a sus bases de datos, no lo comparto con nadie y lo elimino al cerrar el encargo.' },
      { q: '¿Puedo usar el informe como comprobante ante mi universidad?', a: 'Es una herramienta de mejora para ti, no un dictamen oficial. Tu institución hará su propia revisión.' },
      { q: '¿Puedo pedir la revisión del trabajo de otra persona?', a: 'Solo si eres el autor o tienes su autorización por escrito.' },
    ],
  },
};
