// Genera public/og.png y public/apple-touch-icon.png. Uso: node scripts/og.mjs
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync } from 'node:fs';
const fav = readFileSync('public/favicon.svg', 'utf8');
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(`<html><body style="margin:0;width:1200px;height:630px;background:#faf7f1;font-family:Georgia,serif;display:flex;flex-direction:column;justify-content:center;padding:0 90px;box-sizing:border-box;color:#1d2433">
<div style="width:96px">${fav}</div>
<div style="font-size:84px;margin-top:40px;letter-spacing:-1px">Nadia Cruz</div>
<div style="font-size:40px;color:#4a5263;margin-top:12px">Corrección de estilo · Asesoría estructural · Maquetación</div>
<div style="font-family:sans-serif;font-size:24px;letter-spacing:4px;text-transform:uppercase;color:#2f7364;margin-top:40px">Textos académicos</div>
<div style="position:absolute;right:0;top:0;width:24px;height:630px;background:#2f7364"></div></body></html>`);
await p.screenshot({ path: 'public/og.png' });
await p.setViewportSize({ width: 180, height: 180 });
await p.setContent(`<html><body style="margin:0">${fav.replace('<svg ', '<svg width="180" height="180" ').replace('rx="14"', 'rx="0"')}</body></html>`);
await p.screenshot({ path: 'public/apple-touch-icon.png' });
await b.close();
