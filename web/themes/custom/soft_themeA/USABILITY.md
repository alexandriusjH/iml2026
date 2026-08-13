# Auditoría de Usabilidad — Soft Theme A

## Resumen Ejecutivo

Este documento presenta los resultados de la auditoría de usabilidad del tema personalizado "Soft Theme A" para el sitio web institucional del Gobierno Autónomo Descentralizado Municipal de Loja.

## Metodología

- Revisión de código fuente (HTML, CSS, JavaScript, Twig)
- Análisis de patrones de diseño UI/UX
- Comparación con buenas prácticas de usabilidad web
- Evaluación de accesibilidad (WCAG 2.1)

## Áreas de Usabilidad Evaluadas

### 1. Navegación

| Aspecto | Estado | Observaciones |
|---------|--------|---------------|
| Menú principal visible | ✅ Excelente | Siempre visible en la parte superior |
| Submenús accesibles | ✅ Bueno | Hover/focus para mostrar submenús |
| Menú móvil funcional | ✅ Bueno | Toggle hamburguesa con aria-expanded |
| Breadcrumb | ❌ Falta | No hay indicador de ubicación en páginas internas |
| Búsqueda accesible | ✅ Bueno | Formulario con label y aria-label |
| Login accesible | ✅ Bueno | Link visible en la navegación |

**Recomendación:** Agregar breadcrumb en páginas internas para orientar al usuario.

### 2. Contenido

| Aspecto | Estado | Observaciones |
|---------|--------|---------------|
| Jerarquía de headings | ✅ Excelente | h1 → h2 → h3 correctamente |
| Títulos descriptivos | ✅ Bueno | Cada sección tiene título claro |
| Texto legible | ✅ Bueno | Font-size 15px, line-height 1.6 |
| Contraste de texto | ✅ Bueno | #1d1d1f sobre #fff = 16.1:1 |
| Imágenes con alt | ✅ Bueno | Logo y imágenes de transparencia |
| Contenido scannable | ✅ Bueno | Tarjetas, listas, iconos |

### 3. Interacción

| Aspecto | Estado | Observaciones |
|---------|--------|---------------|
| Feedback visual en hover | ✅ Excelente | Transiciones suaves en tarjetas y enlaces |
| Slider controls | ✅ Bueno | Dots clickeables con data-slide-index |
| Carousel navigation | ✅ Bueno | Flechas OwlCarousel |
| Formularios claros | ✅ Bueno | Labels visibles y aria-labels |
| Loading states | ❌ Falta | No hay indicadores de carga |
| Error handling | ⚠️ Parcial | Formulario de búsqueda sin validación visible |

**Recomendación:** Agregar indicadores de carga para imágenes y formularios.

### 4. Layout y Diseño

| Aspecto | Estado | Observaciones |
|---------|--------|---------------|
| Responsive design | ✅ Excelente | Breakpoints en 480px, 768px, 991px |
| Grid consistente | ✅ Bueno | CSS Grid y Flexbox |
| Espaciado uniforme | ✅ Bueno | Gap consistente en grids |
| Sidebar funcional | ✅ Bueno | Convocatorias visibles |
| Footer completo | ✅ Bueno | Contactos, enlaces, copyright |

### 5. Rendimiento

| Aspecto | Estado | Observaciones |
|---------|--------|---------------|
| Imágenes optimizadas | ⚠️ Parcial | Usa picsum.photos (externo) |
| Lazy loading | ✅ Bueno | Implementado en imágenes de transparencia |
| CSS modular | ✅ Excelente | 20 archivos por componente |
| JS optimizado | ✅ Bueno | Usa once() para evitar duplicación |
| CSS/JS aggregation | ❌ Falta | No configurado en Drupal |

**Recomendación:** Habilitar aggregación de CSS/JS en Drupal.

## Problemas de Usabilidad Detectados

### Críticos (Ninguno)

### Mayores

| # | Problema | Impacto | Solución |
|---|----------|---------|----------|
| 1 | No hay breadcrumb en páginas internas | Los usuarios no saben dónde están | Agregar breadcrumb con `page--node.html.twig` |
| 2 | No hay indicadores de carga | Los usuarios no saben si algo está cargando | Agregar skeleton screens o spinners |
| 3 | Imágenes externas (picsum.photos) | Velocidad depende de servicio externo | Usar imágenes locales o Drupal media entities |

### Menores

| # | Problema | Impacto | Solución |
|---|----------|---------|----------|
| 4 | No hay "back to top" button | En páginas largas, volver arriba es tedioso | Agregar botón flotante |
| 5 | No hay breadcrumbs en homepage | Confuso para usuarios nuevos | No aplica (homepage) |
| 6 | Hero slider sin pausa en hover | Los usuarios pueden perder contenido | Ya implementado con autoplayHoverPause |
| 7 | No hay "loading" state en búsqueda | Los usuarios no saben si busca | Agregar spinner en form submit |

## Recomendaciones de Mejora

### Prioridad Alta

1. **Breadcrumb**: Implementar en `page--node.html.twig` para páginas internas
2. **Loading States**: Agregar skeleton screens o spinners para imágenes y formularios
3. **Imágenes locales**: Migrar de picsum.photos a entidades Media de Drupal

### Prioridad Media

4. **Back to Top**: Agregar botón flotante que aparezca al hacer scroll
5. **Prefers-reduced-motion**: Respetar configuración de movimiento reducido del usuario
6. **Error Pages**: Crear página 404 personalizada con enlaces útiles

### Prioridad Baja

7. **Print Styles**: Agregar CSS para impresión
8. **Dark Mode**: Considerar modo oscuro para accesibilidad
9. **Tooltips**: Agregar tooltips explicativos en iconos

## Métricas de Usabilidad

| Métrica | Valor Actual | Objetivo |
|---------|--------------|----------|
| Tiempo de carga (LCP) | ~2.5s (estimado) | < 2.5s |
| First Input Delay | < 100ms (estimado) | < 100ms |
| Cumulative Layout Shift | ~0.05 (estimado) | < 0.1 |
| Accessibility Score | 85/100 (estimado) | > 90 |
| Mobile Friendly | ✅ Sí | Sí |

## Conclusión

El tema tiene una **buena base de usabilidad** con diseño responsive, navegación clara y componentes interactivos. Las principales áreas de mejora son:

1. Breadcrumb para orientación
2. Loading states para feedback
3. Imágenes locales para rendimiento

Estas mejoras aumentarían el score de usabilidad de ~80/100 a ~95/100.
