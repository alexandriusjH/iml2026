# KORIX LOJA — AGENT INSTRUCTIONS

## 1. Proyecto

Este repositorio contiene un proyecto Drupal para implementar una NUEVA
página web institucional del Municipio de Loja.

Ruta del proyecto:

/home/alexander/sitios/iml2026

Tema personalizado:

web/themes/custom/korix_loja

Marca/desarrollo:

Korix


## 2. Regla principal

NO estamos reparando, modernizando ni reconstruyendo visualmente la
página anterior.

Estamos implementando una NUEVA página.

El proyecto anterior puede contener datos, bloques, menús y contenido
Drupal que todavía aparezcan en el sitio.

No asumir que ese contenido forma parte del nuevo diseño.


## 3. Referencia visual

Existe una referencia visual proporcionada por el usuario.

La nueva página debe reproducir esa referencia lo más fielmente posible.

No improvisar cambios importantes de diseño sin necesidad.

Prioridades:

1. estructura;
2. dimensiones;
3. alineación;
4. espacios;
5. tipografía;
6. colores;
7. bordes;
8. sombras;
9. animaciones;
10. responsive.


## 4. Sistema global de ancho

Toda la nueva página debe compartir EXACTAMENTE el mismo ancho.

Esto incluye:

- navbar;
- Hero;
- accesos rápidos;
- servicios;
- trámites;
- noticias;
- transparencia;
- departamentos;
- empresas;
- multimedia;
- footer interior.

La variable oficial está definida en base.css:

--korix-max-width: 1320px;

También existe:

--korix-side-space

y el contenedor:

.korix-container

No crear diferentes max-width para cada sección.

No usar:

max-width: 1100px;
max-width: 1200px;
max-width: 1280px;

si el elemento corresponde al contenedor principal.

Usar el sistema global Korix.


## 5. Responsive

La página debe ser completamente responsive.

Breakpoints principales existentes:

Desktop grande:
>= 1440px

Laptop:
1200px - 1439px

Tablet:
<= 1199px

Móvil:
<= 767px

Móvil pequeño:
<= 480px

No permitir overflow horizontal.

Comprobar especialmente:

- menús;
- logo;
- Hero;
- imágenes;
- textos;
- botones;
- grids;
- carruseles.


## 6. Navbar

El navbar actual ya fue trabajado.

NO reconstruirlo sin analizar primero la implementación existente.

Elementos importantes:

- logo institucional;
- menú Drupal;
- Superfish;
- buscador.

Los elementos de menú existentes son obligatorios y no deben
eliminarse solamente para hacer que el diseño tenga más espacio.

En móvil los menús deben convertirse en menú responsive.


## 7. Logo

Se utiliza el logo institucional gráfico.

No debe aparecer adicionalmente el texto:

"Municipio de Loja"

junto al logo.

El logo no debe deformarse.

Debe mantener object-fit: contain.


## 8. Drupal primero

Todo contenido que razonablemente deba poder administrar el usuario
debe ser editable desde Drupal.

NO hardcodear contenido administrable en Twig, CSS o JavaScript.

Utilizar cuando corresponda:

- Block Content;
- Paragraphs;
- Views;
- Content Types;
- Media;
- Image fields;
- Link fields;
- Drupal Menu;
- Superfish;
- Entity Reference;
- Entity Reference Revisions.


## 9. Hero nuevo

El Hero que se está desarrollando pertenece a la NUEVA página.

No reutilizar como contenido del nuevo Hero:

- VIVEM 2025;
- Fauna Urbana;
- CASMUL;
- Patente Municipal;
- 320+ Km;
- 15 Parroquias;
- 12K Trámites;
- 98% Presupuesto;

salvo petición expresa del usuario.

Esos elementos pertenecen a implementaciones/contenido anterior.


## 10. Hero editable

El nuevo Hero debe permitir desde Drupal:

- agregar slides;
- eliminar slides;
- editar slides;
- reordenar slides;
- cambiar imagen;
- cambiar etiqueta;
- cambiar título;
- cambiar descripción;
- cambiar botón;
- cambiar enlace.

No asumir que existen exactamente cuatro slides.

JavaScript debe soportar cualquier cantidad de slides.


## 11. Hero — comportamiento

Debe soportar:

- autoplay;
- anterior;
- siguiente;
- indicadores;
- contador dinámico;
- pausa razonable cuando corresponda;
- responsive.

Autoplay objetivo:

6000 ms

No depender de IDs estáticos como:

slide1
slide2
slide3
slide4

para determinar la cantidad de slides.


## 12. Estado actual conocido

base.css ya contiene el sistema global:

--korix-max-width: 1320px;
--korix-side-space: 16px;

y:

.korix-container

header.css ya fue adaptado para utilizar:

var(--korix-max-width)
var(--korix-side-space)

No volver a introducir 1320px directamente en header.css.


## 13. Superfish

El módulo Superfish está habilitado.

El menú principal utiliza:

superfish:main

Existe un bloque activo asociado al menú principal.

No sustituir Superfish arbitrariamente por navegación HTML
hardcodeada.


## 14. Archivos importantes

Tema:

web/themes/custom/korix_loja/

Revisar especialmente:

css/base.css
css/header.css
css/hero.css

js/navigation.js
js/hero.js

templates/blocks/
templates/pages/
templates/paragraphs/
templates/regions/

También revisar:

korix_loja.info.yml
korix_loja.libraries.yml


## 15. Antes de modificar

SIEMPRE:

1. inspeccionar el archivo;
2. entender qué hace;
3. comprobar dónde se utiliza;
4. buscar posibles estilos duplicados;
5. comprobar librerías;
6. comprobar Twig correspondiente;
7. comprobar estructura Drupal si corresponde.

No sobrescribir archivos a ciegas.


## 16. Después de modificar Drupal/Twig/CSS/JS

Cuando corresponda ejecutar:

vendor/bin/drush cr

Después comprobar errores.

No asumir que una modificación funcionó únicamente porque el comando
terminó correctamente.


## 17. Seguridad de cambios

No:

- eliminar contenido Drupal existente innecesariamente;
- eliminar módulos;
- borrar configuraciones;
- modificar base de datos destructivamente;
- eliminar archivos que parezcan antiguos sin comprobarlos;
- cambiar dependencias sin necesidad.

Preferir cambios reversibles.


## 18. Método de trabajo

Implementar la NUEVA página completa.

Trabajar internamente sección por sección, en este orden:

1. sistema global de ancho;
2. topbar;
3. header/navbar;
4. Hero;
5. accesos rápidos del Hero;
6. servicios en línea;
7. servicios municipales;
8. noticias;
9. transparencia;
10. empresas municipales;
11. multimedia;
12. footer;
13. responsive global;
14. animaciones;
15. revisión final.

Aunque la implementación sea completa, cada sección debe comprobarse
antes de continuar con la siguiente.

No reconstruir ni reparar visualmente la página anterior.


## 19. Implementación completa

El agente está autorizado a implementar toda la nueva portada.

Debe:

- analizar primero;
- crear una estrategia;
- implementar sección por sección;
- comprobar Drupal después de cada cambio importante;
- mantener el sitio funcional durante el proceso;
- limpiar caché cuando corresponda;
- corregir errores encontrados;
- continuar hasta completar toda la portada.

No detenerse después del Hero.

No pedir confirmación por cada archivo salvo que encuentre una decisión
destructiva, ambigua o que pueda provocar pérdida de contenido.

Al finalizar debe entregar:

- resumen de la implementación;
- archivos creados;
- archivos modificados;
- bloques Drupal creados;
- Paragraph Types creados;
- Views utilizadas o creadas;
- contenido antiguo desactivado;
- comandos ejecutados;
- errores encontrados y solucionados;
- elementos pendientes;
- instrucciones para editar todo desde Drupal.


## 20. Código

Mantener código:

- organizado;
- legible;
- modular;
- comentado por secciones;
- compatible con Drupal;
- mantenible.

Evitar duplicación CSS.

No solucionar problemas mediante cantidades excesivas de !important.


## 21. Prioridad

Si existe conflicto entre:

- contenido antiguo;
- CSS antiguo;
- nueva implementación;

la nueva implementación Korix debe mantenerse aislada y claramente
identificada.

Pero no destruir la implementación anterior sin autorización.


## 22. Objetivo inmediato del agente

Analizar el Hero actualmente existente.

NO modificarlo todavía hasta conocer:

1. cómo se renderiza;
2. qué bloque Drupal lo genera;
3. qué Twig utiliza;
4. qué CSS utiliza;
5. qué JavaScript utiliza;
6. si existen restos del Hero anterior;
7. cómo están estructurados actualmente los slides;
8. si Paragraphs está instalado/configurado;
9. si el nuevo Hero ya tiene un Block Content Type;
10. si los campos necesarios ya existen.

Después entregar un diagnóstico antes de realizar cambios importantes.
