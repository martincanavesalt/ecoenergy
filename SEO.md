# SEO y Google Ads: cómo está armado y qué falta hacer

## Qué hace el sitio
- **Cada página es HTML completo** (`scripts/prerender.mjs`): Google lee títulos, textos y preguntas sin ejecutar JavaScript. Antes el HTML llegaba vacío.
- **7 páginas**: inicio, on-grid, híbrido con baterías, off-grid, y paneles solares en Rosario, Funes y Roldán. Sirven como páginas de destino de los anuncios.
- Título, descripción, URL canónica, Open Graph (imagen `public/og-ecoenergy.jpg` para WhatsApp/Facebook) y datos estructurados de negocio local, servicio, preguntas frecuentes y migas.
- `sitemap.xml` y `robots.txt` se generan solos con la dirección de `SITE_URL`.
- Medición de Google Ads: cada clic en WhatsApp, en el teléfono y el envío del formulario se registra como conversión cuando cargás los IDs.

Para editar textos: `src/data/site.js` (datos del negocio, sistemas, preguntas) y `src/data/paginas.js` (páginas de servicio y zonas).

## Pasos pendientes (los hacés vos)
1. **Comprar ecoenergyarg.com** y, en el registrador, apuntar el DNS a GitHub Pages:
   - `www` → registro CNAME a `martincanavesalt.github.io`
   - raíz (`@`) → registros A a 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
2. En GitHub: **Settings > Pages > Custom domain** = `www.ecoenergyarg.com` y tildar *Enforce HTTPS*.
3. En `.github/workflows/deploy.yml` cambiar `SITE_URL` a `https://www.ecoenergyarg.com`.
4. **Google Search Console**: agregar la propiedad del dominio, verificarla (por DNS, o cargando la variable `GOOGLE_SITE_VERIFICATION`) y enviar `https://www.ecoenergyarg.com/sitemap.xml`.
5. **Google Business Profile** (ficha de Google Maps): es lo que más pesa para búsquedas locales. Usá el mismo nombre, teléfono y web.
6. **Google Ads**: crear las conversiones (WhatsApp, formulario, llamada) y cargar en *Settings > Secrets and variables > Actions > Variables*:
   - `GOOGLE_ADS_ID` (AW-…)
   - `GOOGLE_ADS_CONV_WHATSAPP`, `GOOGLE_ADS_CONV_FORM`, `GOOGLE_ADS_CONV_LLAMADA` (la etiqueta de cada conversión)
   - `GA4_ID` (G-…, opcional)
7. Cuando subas el video testimonio a Instagram, poné el ID del reel en `reelTestimonio` (`src/data/site.js`).

## Probar en tu compu
```
npm ci
npm run build
npm run preview
```
