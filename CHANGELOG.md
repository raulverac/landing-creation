# CHANGELOG — LandingBuilder

Bitácora de cambios y desarrollo del proyecto **LandingBuilder**, un sistema de construcción de landing pages estilo WordPress construido con React + Bootstrap.

---

## [v0.4.0] — 2026-06-03

### ✨ Nuevo
- **Parámetros UTM** — nueva pestaña "UTM" en el editor con campos: Source (dropdown: google, facebook, instagram, etc.), Medium (dropdown: cpc, organic, social, email, etc.), Campaign, Content y Term. Muestra en tiempo real la URL generada con los parámetros. Se incluyen en el HTML exportado y se aplican automáticamente a todos los enlaces CTA.
- **Subida de imágenes** — todos los campos de imagen ahora tienen botón "Subir" que permite cargar archivos locales (PNG, JPG, WebP, etc.) directamente desde el dispositivo. La imagen se convierte a base64 y se embebe en el proyecto. Afecta: slides del hero (3), logo del header y sección Nosotros.
- **Botón "Guardar Landing"** en 3 ubicaciones:
  - Barra superior (junto a Descargar HTML)
  - Pie fijo del sidebar izquierdo (siempre visible mientras editas)
  - Barra de la vista previa completa
- **Badge UTM** en las tarjetas de "Landings Creadas" — muestra indicador verde "UTM ✓" cuando la landing tiene parámetros configurados.

### 🔧 Modificado
- El botón de descarga HTML ya no hace el guardado implícito — ahora Guardar y Descargar son acciones separadas y explícitas.
- Pestaña UTM añadida entre Nosotros y Footer en la navegación del editor.

---

## [v0.3.0] — 2026-06-03

### ✨ Nuevo
- **Página de Estructura** — nueva pantalla inicial con selector de 4 plantillas de landing:
  - `Estructura Clásica` — presentación de producto/servicio con hero, servicios, nosotros y footer.
  - `Estructura de Beneficios` — sección de beneficios con íconos circulares, testimonial con estrellas y FAQ expandible.
  - `Estructura Storytelling` — pasos numerados con línea de tiempo, bloque de cita destacada en color acento.
  - `Estructura de Urgencia` — countdown timer animado en tiempo real, badges de confianza, lista de beneficios con checkmarks.
- **Wireframes visuales** de cada estructura en las tarjetas del selector (miniaturas fieles al diseño de la imagen de referencia).
- **Badge de estructura activa** en la barra de preview del editor.
- **Countdown timer funcional** para la estructura de Urgencia, tanto en preview como en vista completa.
- **Sección "Sobre Nosotros" adaptativa**: muestra pasos + cita para Storytelling y lista de beneficios para Urgencia.
- Botón "Nueva Landing" en la página de Landings Creadas ahora redirige al selector de estructura.
- Badge de tipo de estructura visible en el thumbnail de cada landing guardada.

### 🔧 Modificado
- El sidebar del editor ahora adapta su contenido según la estructura seleccionada (ej: muestra "Beneficios" en vez de "Servicios" para la estructura de beneficios).
- Paleta de color principal actualizada a amarillo dorado `#e6a817` para coincidir con el diseño de referencia.
- Color de texto en botones CTA cambiado a oscuro `#1a2535` para mayor contraste sobre el amarillo.

---

## [v0.2.0] — 2026-06-03

### ✨ Nuevo
- **Visualización en explorador** — el proyecto completo se ejecuta como widget interactivo embebido directamente en el chat.
- Vista previa en tiempo real integrada en el editor (panel derecho).
- Carrusel de imágenes hero con animación automática y dots navegables.
- Sistema de persistencia con `window.storage` para guardar landings entre sesiones.

### 🔧 Modificado
- Barra de navegación superior con botones: Nueva, Vista Previa, Guardar.
- Sidebar rediseñado con pestañas por sección (Header, Hero, Servicios, Nosotros, Footer).

---

## [v0.1.0] — 2026-06-03

### ✨ Nuevo — Versión inicial del sistema

#### Editor de Landing
- **Header** — logo (texto o imagen), color de fondo, color de texto, menú navegable con agregar/eliminar ítems.
- **Hero** — carrusel de 3 imágenes con URLs configurables, título, descripción, botón CTA con selector de color, control de opacidad del overlay.
- **Servicios** — título, subtítulo, colores de sección, tarjetas con ícono Bootstrap Icons, título y descripción (agregar/eliminar).
- **Nosotros** — título, texto multi-párrafo, soporte de imagen o video embed, toggle layout izquierda/derecha, colores personalizables.
- **Footer** — colores, nombre de empresa, descripción, datos de contacto (email, teléfono, dirección), redes sociales, copyright.

#### Página "Landings Creadas"
- Grid de tarjetas con thumbnail generado dinámicamente.
- Estadísticas por landing: número de servicios, slides y ítems de menú.
- Acciones por landing: Vista Previa, Editar, Descargar HTML, Eliminar.

#### Exportación
- Generación de archivo `.html` autónomo con Bootstrap 5 CDN incluido.
- Carrusel funcional con JavaScript vanilla en el archivo exportado.

#### Arquitectura
- React SPA (single-page application) compatible con Next.js.
- Bootstrap 5.3.3 + Bootstrap Icons 1.11.3 cargados vía CDN.
- Persistencia con `window.storage` (claude.ai) — reemplazable por `localStorage` o base de datos.

---

## Archivos del proyecto

| Archivo | Ruta | Descripción |
|---|---|---|
| `landing-builder.jsx` | `/mnt/user-data/outputs/landing-builder.jsx` | Componente React principal (v0.1 — v0.2) |
| `CHANGELOG.md` | `/mnt/user-data/outputs/CHANGELOG.md` | Este archivo de bitácora |

---

## Roadmap sugerido

- [ ] v0.4.0 — Soporte para secciones de precios (pricing cards)
- [ ] v0.4.0 — Formulario de contacto configurable
- [ ] v0.5.0 — Exportación como proyecto Next.js completo
- [ ] v0.5.0 — Modo responsive preview (mobile / tablet / desktop)
- [ ] v0.6.0 — Galería de imágenes integrada (Unsplash API)
- [ ] v0.7.0 — Colaboración en tiempo real (Supabase / Firebase)
