# `ZAID(1)` — Manual Unix + Animación Experimental 1-Bit (12 FPS) + PDF ATS

Repositorio completo en **Astro 5 + TypeScript + OGL** diseñado para presentar el perfil técnico de **Zaid Yoharam González Báez** — Desarrollador Full-Stack y de Sistemas, estudiante de Ingeniería en Sistemas Computacionales (ITN) — bajo la estructura real de una `man page` de Unix (`groff -man`), intervenida con animación experimental cuadro a cuadro y acompañada de una hoja de impresión `@media print` lista para pasar filtros ATS.

---

## Qué incluye este proyecto

1. **Lectura ejecutiva en 15 segundos (`NAME`, `SYNOPSIS`, `DESCRIPTION`):** Jerarquía tipográfica de una sola columna semántica sin distracciones.
2. **Bilingüe nativo (`--lang=es` / `--lang=en`):** Cambia al instante tanto el manual web como el flujo de texto exportado al PDF (usando el atributo nativo `hidden` para no duplicar texto ante lectores ATS). También acepta `?lang=en` o `?lang=es` en la URL.
3. **Animación experimental cuadro a cuadro (`steps(8)` a 12 FPS, 0% CPU JS):** `src/components/ExperimentalOscilloscope.astro` calcula en tiempo de compilación 8 fotogramas de una curva de Lissajous + pista óptica estilo Norman McLaren pasada por una matriz de **tramado ordenado Bayer 4×4 de 1-bit** con *line boil* orgánico, comprimida en un `<svg>` vectorial ultraligero.
4. **Grano óptico sutil con `ogl` (solo en el Hero):** `src/components/HeroGrain.astro` renderiza grano de 16mm/fósforo cuantizado a 12 FPS únicamente en el encabezado, pausándose con `IntersectionObserver` al hacer scroll y respetando `prefers-reduced-motion`.
5. **Consola desplegable estilo Quake/Guake (tecla `` ` `` o botón `~ tty`):** Incluye autocompletado con `Tab`, historial con flechas y comandos reales:
   - `man zaid`
   - `cat stack.json`
   - `aether info`
   - `verify --all` *(muestra los archivos fuente que respaldan cada bullet)*
   - `ls -la repos/`
   - `lang es` / `lang en`
   - `theme paper` / `theme phosphor`
   - `lp zaid.1` *(abre exportación directa a PDF ATS)*
6. **Botón fijo `[ ↓ PDF ]` + Hoja `@media print` ATS (Idea 4):** Al imprimir o guardar como PDF se ocultan todos los controles, canvas WebGL, animaciones, consola y efectos experimentales, generando una hoja técnica limpia en blanco y negro con encabezados compatibles con ATS (`EXPERIENCE`, `PROJECTS`, `OTHER PROJECTS`, `EDUCATION`).
7. **Mejoras visuales experimentales progresivas (Parte B):** Todo es opcional y respeta `prefers-reduced-motion`; sin JS la página se lee perfecta:
   - **Secuencia de arranque tipo terminal** (B1): `boot log` con `[ OK ]` al cargar, saltable con tecla/clic, omitida en visitas repetidas (`sessionStorage`) y con reduced-motion.
   - **Decodificación de títulos** (B2): títulos de sección se "decodifican" estilo Matrix/terminal a pasos de 12 FPS al entrar al viewport.
   - **Reveal por scroll** (B3): fade + línea de barrido CRT por sección, usando `animation-timeline: view()` (CSS nativa) con fallback sin animación.
   - **Microinteracciones** (B7): subrayado a mano de métricas clave con **Rough Notation** (lazy `import()`), cursor bloque terminal `█` solo en escritorio, y **View Transitions API** para el botón PDF (fallback sin animación).

> Presupuesto JS: ~20 KB gzip total añadido. `rough-notation` (~4 KB) se carga de forma perezosa solo al entrar al viewport de las métricas.

---

## 1. Personaliza tus datos reales en 1 minuto

Abre **`src/data/cv.ts`** y actualiza únicamente los bloques marcados con `// [TODO]` (todo lo PENDIENTE se dejará como comentario visible, nunca se inventa):

- `CONTACT.email` → tu correo real (hoy vacío a propósito; no se muestra hasta que lo facilites)
- `CONTACT.phone` → tu número real (o `''` para no mostrarlo)
- `CONTACT.websiteUrl` → el dominio donde despliegues este CV (ej. `https://zaid.dev`)
- `LANGS_LINE` → nivel de inglés (pendiente; añadir cuando lo confirmes)
- `EXPERIENCES[?]` (ALSA POS) → año, stack real, módulos y cliente del proyecto
- `EDUCATION[0]` → nombre exacto de tu institución y años (ya configurado: ITN, 2021 — en curso)

> Nota: la sección CAPABILITIES/HABILIDADES TÉCNICAS fue eliminada (redundante). La matriz políglota (`LANGUAGES_MATRIX`) y las etiquetas por proyecto ya consolidan todas las tecnologías.

---

## 2. Tabla de verificación técnica (para defender en entrevista)

Cada afirmación incluida en `src/data/cv.ts` fue verificada directamente contra tu código y registros públicos:

| Afirmación en el CV | Evidencia verificada |
| --- | --- |
| Sistema hospitalario de tickets con IA (Perceptrón Multicapa / MLP) | Repo privado `yoharam/Clasificador_Tickets` (`Go` + `Python` MLP + `React` + `PLpgSQL`, en operación hospitalaria) |
| Congreso Médico CIASISSSTE 2026 (~200 asistentes + certificados en vivo) | Repo institucional privado `yoharam/CIASISSSTE2026` (`JavaScript`, mayo 2026) |
| SICAT (arquitectura en construcción de entorno web + API de microservicios) | Repos privados `yoharam/sicat-web` y `yoharam/sicat-api` (`TypeScript`, indicado honestamente como en desarrollo) |
| Gestión de Correspondencia Administrativa y Control de Asistencia | Repos privados `yoharam/proyecto-guillermina` (`TypeScript`) y `yoharam/Sistema_Asistencia` |
| Hashing `scrypt` + `timingSafeEqual` | `bitacoras_radioterapia/backend/src/app.js` (`node:crypto`) |
| Auditoría inmutable + IP tras proxy firmada por HMAC | `bitacoras_radioterapia/backend/test/audit-security.test.js` (`signClientIp` / `x-bitacoras-client-signature`) |
| Permisos granulares RBAC por módulo y SQLite nativo | `bitacoras_radioterapia/backend/src/permissions.js` y `DatabaseSync` (`node:sqlite`) |
| Contrato API `personal.v1` (SIPAC) e instalador WinGet | `bitacoras_radioterapia/Contrato.md`, `Instalar.cmd`, `.github/workflows/windows-installer.yml` |
| Shaders GLSL con `ogl` | `bitacoras_radioterapia/frontend/components/SoftAurora.jsx` y `Silk.jsx` |
| Eventos adversos/centinela (caídas, IAAS, medicación) | `Sistema_Notificaciones` (`Laravel 12`, `Livewire 4.1`, `Spatie Permission`, `routes/web.php`) |
| Analítica hospitalaria HR/HAE Tlajomulco | `Proyecto_Final_Gastelum/app.py` (`Streamlit` + `Plotly`) |
| `aether-linux` publicado en PyPI | `https://pypi.org/project/aether-linux/` (`v1.0.3`, autor `Zaid Gonzalez`) + `Aether-Herramienta-Linux` |
| Detección EPP en vivo con YOLOv8 + WebSockets | `API_EPP/main.py` (`FastAPI`, `YOLO`, `/camera/{camera_id}/stream`) |
| Cifrado `PBKDF2HMAC` + `Fernet` + Extensión MV3 | `Gestor/main.py` (`cryptography`, `PyJWT`) + `AegisPazz/extension/manifest.json` |

---

## 3. Desarrollo local y generación automática de los PDFs ATS

El proyecto incluye un generador automático (`scripts/generate-pdf.ts`) que lee el mismo archivo `src/data/cv.ts` y compila **dos hojas técnicas PDF reales listas para ATS** (`public/cv-zaid-es.pdf` y `public/cv-zaid-en.pdf`) cada vez que corres `npm run dev` o `npm run build`, además de incluir estilos `@media print` si alguien imprime directo desde el navegador (`Ctrl + P`).

```bash
npm install
npm run dev           # Genera los PDFs ATS y levanta http://localhost:4321
npm run generate:pdf  # Regenera manualmente public/cv-zaid-es.pdf y cv-zaid-en.pdf
npm run build         # Genera PDFs + compila salida estática en dist/
```

El botón fijo **`[ ↓ PDF ]`** descarga automáticamente `cv-zaid-es.pdf` cuando el manual está en `--lang=es` o `cv-zaid-en.pdf` cuando está en `--lang=en`.

---

## 4. Subir este código a tu repositorio `yoharam/zaid-cv`

Cuando copies esta carpeta `zaid-cv/` fuera de este workspace para reemplazar el contenido de tu repositorio `github.com/yoharam/zaid-cv`:

```bash
cd zaid-cv
git init
git branch -M main
git remote add origin https://github.com/yoharam/zaid-cv.git
git add .
git commit -m "feat: ZAID(1) man-page CV con osciloscopio 1-bit 12fps, OGL y PDF ATS"
git push -u origin main --force
```

*(Después puedes conectar `yoharam/zaid-cv` en **Vercel** o **Cloudflare Pages** con preset **Astro** y tendrás HTTPS gratis en segundos).*

---

## 5. Limpieza recomendada en tus otros repos antes de enviar el CV

Para que ningún reclutador técnico vea bases SQLite subidas por accidente:

```bash
# En tu repo Gestor:
git rm --cached passwords.db
echo "*.db" >> .gitignore
git commit -m "chore: remove local sqlite db from tracking"
git push
```
