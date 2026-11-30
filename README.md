# Sitio de Nadia Cruz · Corrección de estilo académica

Sitio estático en Astro 7, sin JavaScript de framework (solo dos scripts mínimos en línea: menú móvil y preselección del servicio en el formulario). HTML con CSS en línea, fuentes autoalojadas, Schema.org completo, sitemap, RSS y robots.

## Usar
Requiere Node.js 22.23.4 o superior (con nvm: `nvm install 22 && nvm use 22`).
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Estructura
- `src/data/site.ts`: datos centrales (WhatsApp, ciudad, correo del aviso de privacidad, dominio, clave del formulario) y los 3 servicios.
- `src/data/serviceDetails.ts`: textos de cada página de servicio (incluye, no incluye, entregables, FAQ).
- `src/content/blog/*.md`: artículos del blog. Para publicar uno nuevo, copia uno existente y cambia el frontmatter.
- `src/styles/global.css`: identidad visual (colores y tipografías en `:root`).
- `scripts/og.mjs`: regenera la imagen para redes (`public/og.png`) y el ícono de Apple.

## Mapa del sitio
| URL | Palabra clave principal |
|---|---|
| `/` | corrección de estilo académica |
| `/servicios/` | servicios de corrección de tesis |
| `/servicios/correccion-de-estilo-academica/` | corrección de estilo de tesis |
| `/servicios/asesoria-estructural-de-textos-academicos/` | asesoría de argumentación / estructura de tesis |
| `/servicios/maquetacion-de-tesis-y-articulos/` | maquetación / formato de tesis |
| `/servicios/revision-de-plagio-e-ia/` | revisión de plagio / detector de IA para tesis |
| `/como-trabajo/` | precio y proceso (FAQ) |
| `/sobre-mi/` | Nadia Cruz correctora |
| `/blog/` + 3 artículos | long tail informativo |
| `/contacto/`, `/aviso-de-privacidad/`, `/gracias/` (noindex), 404 | |

## Pendiente antes de publicar
1. Dominio: ya configurado como `www.nadiacruz.com` en `astro.config.mjs`, `src/data/site.ts` y `public/robots.txt`. En Cloudflare, redirigir `nadiacruz.com` (sin www) a `www.nadiacruz.com`.
2. Contacto: el sitio solo muestra WhatsApp (`whatsappLink`). El correo `privacyEmail` aparece únicamente en el aviso de privacidad.
3. Formulario: la clave de Web3Forms ya está en `formKey` (`src/data/site.ts`). Tras publicar, enviar una solicitud de prueba y confirmar que llega al correo y redirige a `/gracias/` (la redirección usa el dominio de `astro.config.mjs`).
4. Sobre mí: biografía real, formación, áreas de especialidad y foto vertical (4:5).
5. Confirmar: formas de pago, si emite factura (CFDI), plazos tipo, estilos de citación que domina.
6. Aviso de privacidad: completo (Nadia Cruz Ortega, Ecatepec de Morelos; actualizado el 30 de noviembre de 2026).
7. Revisión de plagio e IA: contratar Copyleaks y GPTZero, desactivar el guardado de documentos y confirmar créditos antes de anunciar el servicio.
8. Analítica: activar Plausible o Umami en `site.analytics` (`src/data/site.ts`) y marcar `/gracias/` como objetivo de conversión.
9. Testimonios: cuando existan, añadir una sección en el inicio.

## Publicar (recomendado: Cloudflare Pages, gratis)
1. Subir este proyecto a un repositorio de GitHub.
2. Cloudflare Pages → Create project → conectar el repositorio. Build command: `npm run build`; output: `dist`.
3. Conectar el dominio y dar de alta el sitio en Google Search Console y Bing Webmaster Tools enviando `/sitemap-index.xml`.
4. Crear el Perfil de Empresa de Google (negocio de área de servicio, sin dirección pública).
