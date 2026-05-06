# Sitio web v4 · Grupo Dinamo Commissioning

Sitio web ejecutivo bilingüe (ES/EN) para www.dinamocr.com con dirección **ingeniería corporativa / datasheet**: tipografía premium sans, logo XL, grilla técnica y datos a la vista.

## Cambios v4 vs. v3

| Área | v3 (anterior) | v4 (actual) |
|---|---|---|
| **Estética** | Editorial / serif italic / Fraunces | Ingeniería corporativa / datasheet / sans premium |
| **Tipografía** | Fraunces serif italic + Inter Tight | Inter (300–800) + JetBrains Mono · sin serif, sin italic |
| **Logo navbar** | h=28px (chico) | **h=56px (XL · navbar h=96px)** |
| **Logo hero** | No existía | **Logo XL como protagonista (h≈170px)** |
| **Logo footer** | h=36px | h=80px (estilo letterhead) |
| **Hero** | Tagline + lead + 2 metas | Logo XL + tagline + datasheet panel con 7 specs |
| **Servicios** | Cards | **Data table ejecutiva** con código + servicio + descripción + normativa |
| **Botones** | Pill (radius 999px) | **Cuadrados (radius 0)** + uppercase + tracking amplio |
| **Esquinas hero** | Decoración blueprint | **Marco técnico con cruces rojas + esquinas L** |
| **Eyebrow** | Línea + texto | **Línea + `// 001` + texto** (estilo código de sección) |
| **Stats band** | Centrados, italic | **Alineados izq, sans bold, units en mono** |
| **CFIA en navbar** | No existía | **Reg. 06567 visible al lado del logo** |
| **Footer normas** | Lista textual | **Band con `<strong>NORMA</strong> referencia`** |

## Estructura

```
website_v4/
├── index.html              → Hero datasheet · servicios table · niveles L0-L5 · stats · sectores 3x3
├── servicios.html          → Detalle 4 servicios · metodología 6 pasos · niveles · CTA
├── sectores.html           → Tabla 9 sectores con clientes · marco normativo · CTA
├── nosotros.html           → Manifiesto · valores · stats · socios · alianzas · CTA
├── contacto.html           → Info general · canales directos · tarjetas socios · datos institucionales
├── assets/
│   ├── style.css           → Sistema de diseño v4 datasheet (528 líneas)
│   ├── script.js           → Lang switch ES/EN, mobile menu, scroll reveal (sin cambios)
│   └── favicon/            → Favicons multi-tamaño
├── logo-light.png          → Logo para navbar/secciones blancas
├── logo-dark.png           → Logo para navbar/footer/secciones negras
├── d-icon.png              → Solo la D roja (no se usa en v4 pero queda disponible)
├── favicon.ico             → ICO multi-tamaño
└── apple-touch-icon.png    → 180×180 iOS
```

## Sistema de diseño v4

### Tipografía
```css
--font-display: 'Inter', 'Helvetica Neue', sans-serif;  /* títulos y body */
--font-body:    'Inter', 'Helvetica Neue', sans-serif;
--font-mono:    'JetBrains Mono', 'IBM Plex Mono', monospace;  /* datos técnicos */
```

Pesos Inter usados: 300 / 400 / 500 / 600 / 700 / 800.
H1 en 800, H2 en 700, body en 400, mono labels en 500/600.

### Paleta
```css
--red:    #DD0913;   /* D, acentos primarios */
--orange: #FF6B1A;   /* COMMISSIONING en logo, micro-acentos */
--navy:   #1F2A44;   /* GRUPO en versión light */
--black:  #0A0A0A;
--white:  #FFFFFF;
```

### Componentes nuevos v4
| Clase | Descripción |
|---|---|
| `.hero-frame` | Marco técnico con esquinas L grises |
| `.hero-corner.tl/tr/bl/br` | Cruces rojas en las 4 esquinas del hero |
| `.hero-datasheet` | Panel de specs estilo datasheet con DOC-NUM |
| `.spec-row` / `.spec-label` / `.spec-value` | Filas de especificaciones |
| `.label-mono` / `.label-mono.red` / `.orange` | Etiquetas mono con tracking |
| `.eyebrow .ref` | Código de sección `// 001` antes del texto |
| `.data-table` | Tabla ejecutiva con header mono + rows con col-num/title/desc/tag |
| `.level-card` | Card de nivel L0-L5 con código mono grande |
| `.contact-card` | Tarjeta de socio con header + info + footer divisor |
| `.footer-norms` | Band horizontal de normativa al pie del footer |
| `.nav-cfia` | Bloque CFIA Reg. al lado del logo en navbar |
| `.dark-ctx` | Contexto oscuro: aplica colores invertidos al contenido |

### Botones v4 (cuadrados, uppercase)
```css
.btn-primary       → fondo rojo, texto blanco
.btn-outline       → borde negro sobre fondo blanco
.btn-outline-light → borde blanco sobre fondo negro
```

## Despliegue

Sin cambios respecto al v3. Sitio 100% HTML/CSS/JS estático:
- Hosting compartido (cPanel): subir todo a `public_html/`
- Netlify / Vercel / Cloudflare Pages: arrastrar carpeta
- GitHub Pages
- AWS S3 + CloudFront

### Pre-publicación
- ✅ Favicon ya integrado
- ⚠️ Crear `robots.txt` y `sitemap.xml`
- ⚠️ Open Graph meta tags
- ⚠️ HTTPS (Let's Encrypt)
- ⚠️ Analytics

## Datos de contacto

- **Email**: info@dinamocr.com
- **Teléfono / WhatsApp**: +506 4034 1506
- **Ubicación**: Alajuela, Costa Rica
- **Socios**:
  - Ing. Randall González, MBA · rgonzalez@dinamocr.com · +506 8869 9384
  - Ing. Alejandro González, MBA · agonzalez@dinamocr.com · +506 7281 9295

---

© 2026 Grupo Dinamo Commissioning · CFIA Reg. 06567
