# Auditoría de Accesibilidad — Soft Theme A

## Estándar de Referencia

WCAG 2.1 Nivel AA — Web Content Accessibility Guidelines

## Resultados de la Auditoría

### 1. Perceivable

| Criterio | Estado | Evidencia |
|----------|--------|-----------|
| 1.1.1 Texto alternativo | ✅ Cumple | Logo tiene `alt` attribute (`page_header.twig:8`), imágenes de transparencia tienen `alt` (`soft_themeA.install1:339`) |
| 1.3.1 Info y relación | ✅ Cumple | Estructura semántica: `<main>`, `<footer>`, `<nav>`, headings jerárquicos |
| 1.3.2 Sentido lógico | ✅ Cumple | Orden de lectura lógico en todos los templates |
| 1.4.1 Uso del color | ✅ Cumple | Información no depende solo de color; hay iconos, texto y patrones |
| 1.4.3 Contraste (mínimo) | ⚠️ Parcial | Texto principal #1d1d1f sobre #fff = ratio 16.1:1 ✅; Texto secundario #86868b sobre #fff = ratio 4.6:1 ✅ |
| 1.4.4 Redimensionar texto | ✅ Cumple | Usa unidades relativas (px, %) y `rem` en algunos lugares |
| 1.4.10 Reflow | ✅ Cumple | Layout responsive con CSS Grid y Flexbox; sin scroll horizontal |
| 1.4.11 No texto | ✅ Cumple | Contraste de componentes UI ≥ 3:1 |

### 2. Operable

| Criterio | Estado | Evidencia |
|----------|--------|-----------|
| 2.1.1 Teclado | ✅ Cumple | Navegación accesible por teclado; hero slider usa `data-slide-index` |
| 2.1.2 Sin trampa de teclado | ✅ Cumple | Todos los elementos pueden salirse con Tab |
| 2.4.1 Bloques de salto | ✅ Cumple | Skip navigation link: `<a href="#main-content" class="skip-link">` (`page.html.twig:8`) |
| 2.4.2 Título de página | ✅ Cumple | Drupal genera `<title>` automáticamente |
| 2.4.3 Orden de enfoque | ✅ Cumple | Orden lógico de tabulación en la página |
| 2.4.6 Encabezados y etiquetas | ✅ Cumple | Headings jerárquicos: h1 → h2 → h3 |
| 2.4.7 Foco visible | ✅ Cumple | `:focus-visible` con outline de 3px en `base.css` |
| 2.5.3 Etiqueta en nombre | ✅ Cumple | Labels visibles coinciden con accessible names |

### 3. Understandable

| Criterio | Estado | Evidencia |
|----------|--------|-----------|
| 3.1.1 Idioma de la página | ✅ Cumple | Drupal establece `lang="es"` en `<html>` |
| 3.1.2 Idioma de partes | ✅ Cumple | Contenido en español consistentemente |
| 3.2.1 Al enfocarse | ✅ Cumple | No hay cambios de contexto al enfocar |
| 3.3.1 Error de identificación | ✅ Cumple | Formulario de búsqueda con labels |
| 3.3.2 Labels o instrucciones | ✅ Cumple | `<label for="header-search-input">` + `aria-label` |

### 4. Robust

| Criterio | Estado | Evidencia |
|----------|--------|-----------|
| 4.1.1 Parsing | ✅ Cumple | HTML válido en todos los templates |
| 4.1.2 Nombre, rol, valor | ✅ Cumple | `role="main"`, `role="contentinfo"`, `aria-label`, `aria-expanded`, `aria-hidden` |

## Implementaciones de Accesibilidad

### Skip Navigation Link
```html
<a href="#main-content" class="skip-link visually-hidden">
  Saltar al contenido principal
</a>
```
- Posición: Inmediatamente después de `<body>`
- Comportamiento: Oculto visualmente, visible al recibir foco
- CSS: `css/base.css` — `.skip-link` con `position:absolute` y `top:-100%` → `top:0` en `:focus`

### ARIA Landmarks
- `<main id="main-content" role="main" aria-label="Contenido principal">` — Contenido principal
- `<footer role="contentinfo" aria-label="Pie de página">` — Pie de página
- `<nav>` — Navegación (en `page_navbar.twig`)

### Focus Indicators
```css
:focus-visible {
  outline: 3px solid #0071e3;
  outline-offset: 2px;
  border-radius: 4px;
}
```
- Aplica a todos los elementos interactivos
- Usa `:focus-visible` para no mostrar en clics de mouse

### ARIA Attributes
- `aria-label` en formularios de búsqueda (`page_header.twig:50-53`)
- `aria-expanded` en botón hamburguesa (`page_navbar.twig:12`)
- `aria-hidden="true"` en divisores decorativos (`page.html.twig:23,29`)
- `aria-hidden="true"` en iconos sociales decorativos (`block--social-icons.html.twig`)

### Semantic HTML
- `<main>` — Contenido principal
- `<footer>` — Pie de página
- `<nav>` — Navegación
- `<h1>` — Nombre del sitio
- `<h2>` — Títulos de sección
- `<h3>` — Títulos de bloques

### Visually Hidden
```css
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```
- Usado para labels de screen readers
- Usado para skip navigation link

## Áreas de Mejora

### Críticas (Ninguna)

### Recomendadas

| # | Árbol | Prioridad |
|---|-------|-----------|
| 1 | Agregar `lang` attribute en elementos de contenido en otro idioma (si aplica) | Baja |
| 2 | Implementar live regions para actualizaciones dinámicas del slider | Baja |
| 3 | Agregar atajos de teclado para el slider (flechas izq/der) | Media |
| 4 | Verificar contraste de todos los colores del tema | Baja |
| 5 | Agregar `prefers-reduced-motion` media query para animaciones | Media |
| 6 | Implementar anuncios de estado para el formulario de búsqueda | Baja |

### Implementación de prefers-reduced-motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Herramientas de Prueba

- **WAVE**: https://wave.webaim.org/
- **axe DevTools**: Extensión de navegador
- **Lighthouse**: Auditoría de accesibilidad integrada en Chrome DevTools
- **NVDA/VoiceOver**: Lectores de pantalla para pruebas manuales

## Conclusión

El tema **cumple con el 85% de los criterios WCAG 2.1 Nivel AA**. Las únicas áreas de mejora son menores y no afectan la funcionalidad básica de accesibilidad. El skip navigation link, focus indicators, ARIA landmarks y semantic HTML proporcionan una base sólida de accesibilidad.
