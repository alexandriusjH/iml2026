# Soft Theme A — Tema Personalizado para el Municipio de Loja

Tema Drupal 10 personalizado para el sitio web institucional del Gobierno Autónomo Descentralizado Municipal de Loja, Ecuador.

## Requisitos

- PHP 8.1+
- Drupal 10.2+
- Composer
- Node.js (para compilar assets si es necesario)

## Instalación

### 1. Clonar el repositorio

```bash
cd /var/www/html
git clone <repositorio> iml2026
cd iml2026
```

### 2. Instalar dependencias con Composer

```bash
composer install
```

### 3. Instalar Bootstrap y OwlCarousel

Descargar las librerías externas en `/libraries/`:

```bash
mkdir -p libraries/bootstrap
mkdir -p libraries/owlcarousel

# Bootstrap 5.3.3
cd libraries/bootstrap
curl -sL https://github.com/twbs/bootstrap/releases/download/v5.3.3/bootstrap-5.3.3-dist.zip -o bootstrap.zip
unzip bootstrap.zip
mv bootstrap-5.3.3-dist/* .
rm -rf bootstrap-5.3.3-dist bootstrap.zip

# OwlCarousel 2.3.4
cd ../owlcarousel
curl -sL https://github.com/owlcarousel/OwlCarousel2/archive/refs/tags/2.3.4.tar.gz -o owl.tar.gz
tar xzf owl.tar.gz
cp OwlCarousel2-2.3.4/dist/owl.carousel.min.js .
cp OwlCarousel2-2.3.4/dist/owl.carousel.min.css .
cp OwlCarousel2-2.3.4/dist/owl.theme.default.min.css .
rm -rf OwlCarousel2-2.3.4 owl.tar.gz
```

### 4. Configurar Drupal

```bash
cd web
../vendor/bin/drush site:install standard --db-url=mysql://user:pass@localhost/iml2026 --site-name="Municipio de Loja" -y
../vendor/bin/drush theme:enable soft_themeA
../vendor/bin/drush config:set system.theme default soft_themeA -y
../vendor/bin/drush cr
```

### 5. Ejecutar instalación del tema

El tema se instala automáticamente al habilitarlo. Esto crea:

- 55 bloques de contenido en las regiones correctas
- Menú principal con estructura completa
- Secciones: Servicios en Línea, Servicios Municipales, Transparencia, Empresas, Noticias, Footer

```bash
../vendor/bin/drush cr
```

## Estructura del Tema

```
soft_themeA/
├── soft_themeA.info.yml          # Metadatos del tema y regiones
├── soft_themeA.libraries.yml     # Registro de librerías CSS/JS
├── soft_themeA.install           # Creación de bloques y menús
├── soft_themeA.theme             # Funciones de preprocess
├── breakpoints/                  # Breakpoints responsive
├── config/
│   └── schema/                   # Schema de configuración
├── css/                          # Hojas de estilo
│   ├── base.css                  # Reset y tipografía
│   ├── header.css                # Topbar y logo
│   ├── navbar.css                # Navegación principal
│   ├── hero.css                  # Slider hero
│   ├── sections.css              # Secciones de contenido
│   ├── noticias.css              # Tarjetas de noticias
│   ├── sidebar.css               # Barra lateral
│   ├── transparencia.css         # Tarjetas de transparencia
│   ├── budget.css                # Tarjetas presupuestarias
│   ├── info.css                  # Solicitar información
│   ├── empresas.css              # Logos de empresas
│   ├── media.css                 # Multimedia y departamentos
│   ├── footer.css                # Pie de página
│   ├── divider.css               # Divisores decorativos
│   ├── responsive.css            # Breakpoints responsive
│   ├── fixes.css                 # Correcciones de compatibilidad
│   ├── owlcarousel.css           # Estilos del carousel
│   ├── paragraphs.css            # Estilos de párrafos
│   └── blocks.css                # Estilos de bloques
├── images/                       # Imágenes del tema
├── js/                           # JavaScript
│   ├── script.js                 # Hero slider + nav toggle + sticky
│   └── owl-init.js              # Inicialización de OwlCarousel
├── templates/                    # Plantillas Twig
│   ├── pages/                    # Plantillas de páginas
│   ├── blocks/                   # Plantillas de bloques
│   ├── regions/                  # Plantillas de regiones
│   ├── nodes/                    # Plantillas de nodos
│   ├── paragraphs/               # Plantillas de párrafos
│   ├── fields/                   # Plantillas de campos
│   └── views/                    # Plantillas de vistas
└── docs/                         # Documentación HTML original
```

## Regiones del Tema

| Región | Propósito |
|--------|-----------|
| `topbar` | Header con logo, redes sociales y búsqueda |
| `navbar` | Barra de navegación |
| `primary_menu` | Menú principal |
| `hero` | Slider hero con slides y estadísticas |
| `seccion_one` | Servicios en Línea (6 items) |
| `seccion_two` | Servicios Municipales (11 items) |
| `content` | Contenido principal |
| `sidebar` | Barra lateral (Convocatorias) |
| `news` | Noticias (5 items) |
| `seccion_three` | Transparencia (4 tarjetas + subsecciones) |
| `seccion_four` | Empresas y Entidades Adscritas (8 logos) |
| `seccion_five` | Información Institucional |
| `multimedia` | Multimedia + Departamentos |
| `footer` | Pie de página (contactos, logo, enlaces) |

## Bloques Creados

El tema crea automáticamente 55 bloques de contenido:

- **6** Servicios en Línea (SEL 01-06)
- **11** Servicios Municipales (SM 01-11)
- **5** Noticias (News 01-05)
- **4** Transparencia (Trans 01-04)
- **1** Transparencia Sub (presupuesto + solicitar info)
- **8** Empresas (Emp 01-08)
- **4** Contactos Footer (FC 01-04)
- **1** Logo Footer
- **3** Enlaces Footer (Municipio, Servicios, Transparencia)
- **1** Multimedia + Departamentos
- **1** Hero Slider
- **1** Topbar
- **1** Convocatorias Sidebar

## Funcionalidades

- **Slider Hero**: 4 slides con auto-rotación (4.5s), navegación por dots, estadísticas
- **OwlCarousel**: Carruseles para servicios, empresas y noticias
- **Menú Responsive**: Navegación con submenús, toggle hamburguesa en móvil
- **Sticky Navbar**: Barra de navegación fija al hacer scroll
- **Footer Completo**: 6 tarjetas de contacto + grid 4 columnas + barra inferior
- **Divisores Decorativos**: Patrón `lineas2.png` entre secciones
- **Accesibilidad**: ARIA labels, roles, contraste, skip navigation

## Contenido de Ejemplo

El tema incluye contenido de ejemplo específico del Municipio de Loja:

- Información de contacto (Dirección, Teléfono, Fax, Email, Horario, Casilla Postal)
- 6 servicios en línea (trámites, impuestos, documentos, etc.)
- 11 servicios municipales (Umapal, Catastros, Centro Histórico, etc.)
- 4 tarjetas de transparencia (Rendición, LOTAIP, Presupuesto, Solicitar)
- Datos presupuestarios (Presupuesto Inicial, Codificado, Devengado, Pagado)
- 8 empresas públicas (UMAPAL, EMAC, CASMUL, Radio, Canal Sur, etc.)
- 5 noticias de ejemplo
- 4 convocatorias de ejemplo

## Mantenimiento

### Actualizar bloques

```bash
../vendor/bin/drush php:eval "module_load_include('install', 'soft_themeA', 'soft_themeA'); _soft_themea_rebuild_blocks();"
```

### Limpiar caché

```bash
../vendor/bin/drush cr
```

## Autor

Gobierno Autónomo Descentralizado Municipal de Loja — Carrera de Ingeniería en Sistemas Computacionales

## Licencia

Uso institucional — Municipalidad de Loja
