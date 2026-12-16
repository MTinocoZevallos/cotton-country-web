# Cotton Country 2027 — contexto permanente del proyecto

## Estado vigente verificado el 16 de diciembre de 2026

El sitio corporativo B2B de Cotton Country presenta prendas bajo pedido, proyectos sectoriales y contenidos textiles, y recibe requerimientos comerciales. El recorrido implementado va de Inicio a Uniformes, sus familias, sectores y casos, con consultas contextuales. Las páginas legales identifican a SANTELA S.A.C. como titular u operador de Cotton Country. La denominación comercial del objetivo histórico se conserva en el registro anterior como antecedente.

Esta sección prevalece para el estado del código. **Terminado** indica una implementación con contenido y flujo presentes en la revisión de código. **En desarrollo** indica contenido interno pendiente o una comprobación funcional identificada. **Faltante** indica ausencia de una ruta o implementación concreta. La disponibilidad remota, la aprobación comercial y el funcionamiento con servicios reales quedan fuera del alcance verificado.

### Git y alcance

- `main`: corrección de ARCO, sitemap y Preview en `d4a302c83b6a2de3b47198e5364fbf7f6c536de3`, sobre la base `b661f0fe94bdf316ee493dc693715e7334c24a50`.
- `redesign-2027-home`: el commit `1b5b8d0590e886e8800a7a2940cea8a7bd97ece6` aplicó por cherry-pick la corrección de `main` antes del Bloque 1.
- En la rama de rediseño, `4e0985f7bd807410bc94b61107da954458b001f8` aplica por cherry-pick las fechas de `f801959`; `a1aeb5d2f54c25404dbf080e11bbe55ac54351f5` integra las lecturas complementarias desde `3ca069c`. La base del rediseño fue `52f611e2573cfa20abf3cc0f10b15a4a5dfc40fa`.
- La auditoría anterior al Bloque 1 verificó en GitHub `d4a302c8` en `origin/main` y `f0fa2704` en `origin/redesign-2027-home`.

### Bloque 1 de higiene técnica y SEO

- El Bloque 1 parte de `f0fa27041b1b825233dccc240d69a76d3b0c4716` en `redesign-2027-home`. El commit que incorpora esta sección cierra el bloque. Su SHA se consulta con `git log -1 --format=%H -- docs/PROJECT-CONTEXT.md`.
- La landing comercial y los catálogos heredados de Pantalones y Scrubs usan el único `main` del layout. La landing dejó de mostrar el marcador literal de código.
- Derechos ARCO, Privacidad, Términos, Pantalones y Scrubs declaran sus canónicas absolutas. Las 87 URLs del sitemap tienen canónica propia.
- Contacto y ARCO limpian el token y reinician el widget de Turnstile después de cada intento de envío, también tras una respuesta fallida o un error de red. Los campos se conservan hasta que la API confirma el éxito. Ambos formularios exigen HTTP exitoso y `success: true` antes de confirmar el envío.
- Se retiraron los cinco SVG de plantilla sin referencias en el código. Las imágenes del catálogo, los casos, el Blog y las variantes del hero siguen disponibles.
- Validación local del Bloque 1: 53 pruebas correctas y compilación completa de 151 páginas estáticas. Las 87 URLs del sitemap respondieron con HTTP 200 y una sola canónica de producción. Las tres páginas corregidas muestran un único `main`.

### Validación local de la sincronización

- `npm test` pasó las 52 pruebas en cada rama. `npm run build` generó 151 páginas estáticas en cada rama y completó la comprobación de TypeScript.
- El XML generado en ambas ramas contiene 87 canónicas únicas. Las páginas comerciales no recibieron `noindex` en el build de producción. En el build adicional de Preview del rediseño se verificó `noindex, nofollow` en seis páginas generadas, incluidas Inicio, Contacto, la landing comercial y un caso sectorial.
- En el build de producción del rediseño se verificaron las cuatro fechas renderizadas y los ocho enlaces complementarios repartidos en cinco artículos históricos. Los 46 modelos y los casos públicos siguen cubiertos por sus pruebas.

### Arquitectura, dependencias e idioma

- Next.js App Router 16.1.1, React y React DOM 19.2.3. TypeScript `^5` con modo estricto y alias `@/*`; Tailwind CSS y PostCSS `^4`; ESLint `^9` y `eslint-config-next` 16.1.1. Dependencias de ejecución adicionales: Lucide `^0.562.0`, React Icons `^5.5.0` y Resend `^6.12.4`. Los rangos provienen de `package.json`; `package-lock.json` registra las resoluciones. Scripts: `dev`, `build`, `start`, `lint` y `test`; este último ejecuta las pruebas de Node en `tests/`.
- `app/` contiene páginas, layout, estilos, fuentes, handlers y metadatos. `components/` contiene navegación, Home y formularios, con subdirectorios de Blog y Uniformes. `lib/` contiene datos y utilidades de Uniformes, Blog, contacto y tarjetas sociales. Los contenidos se almacenan en TypeScript y los recursos en `public/` y `app/`. No se identificaron `src/`, Pages Router, CMS ni base de datos en estos flujos.
- `app/layout.tsx` define `lang="es"`, y las tarjetas que declaran locale usan `es_PE`. Las fechas del Blog usan `es-PE`, con Lima para marcas de tiempo y UTC para fechas de calendario. No hay rutas ni configuración i18n. Las fuentes activas son Manrope, Inter y DM Serif Display locales. El README conserva texto de plantilla sobre Geist y CSS conserva referencias a sus variables.
- `next.config.ts` admite calidades de imagen 75 y 85, usa `skipTrailingSlashRedirect` y devuelve 127 reglas de redirección, incluida la normalización final. Las cuatro migraciones comerciales permanentes son `/confeccion-de-uniformes` → `/uniformes`, `/sizeset` → `https://sizeset.com/`, `/politica-de-privacidad` → `/privacidad` y `/terminos-y-condiciones` → `/terminos`, con variantes de barra final. El alias documental `el-nino-2026-2027-impacto-industria-textil-peru` (raíz y Blog, con y sin barra) apunta a `/el-fenomeno-del-nino-y-su-impacto-en-la-industria-textil`.

### Mapa de rutas del App Router

| URL | Archivo en `app/` | Estado y comportamiento |
| --- | --- | --- |
| `/` | `page.tsx` | **Terminado.** Hero, filosofía, prendas, testimonios y contacto. |
| `/nosotros` | `nosotros/page.tsx` | **Terminado.** Página editorial con origen, valor del uniforme, enfoque de trabajo y cierre propios. En Header, Footer y sitemap. |
| `/contacto` | `contacto/page.tsx` | **Terminado en código.** Comparte `ContactForm` con Inicio y recibe contexto comercial. |
| `/proveedor-de-uniformes-corporativos` | `proveedor-de-uniformes-corporativos/page.tsx` | **Terminado.** Landing comercial con hero y cuatro tarjetas de proyectos propias. |
| `/privacidad`, `/terminos`, `/derechos-arco` | `privacidad/page.tsx`, `terminos/page.tsx`, `derechos-arco/page.tsx` | **Terminadas en código.** Textos legales y formulario `PrivacyRequestForm` en ARCO. |
| `/uniformes` | `uniformes/page.tsx` | **Terminado.** Introducción → catálogo plegado de inicio → sectores públicos → requisitos → consulta. Los enlaces a filtros o anclas abren el catálogo. |
| `/uniformes/blusas`, `/uniformes/camisas`, `/uniformes/casacas`, `/uniformes/chalecos`, `/uniformes/pantalones-caballero`, `/uniformes/pantalones-dama`, `/uniformes/polos`, `/uniformes/sacos` | `uniformes/<familia>/page.tsx` | **Terminadas.** Ocho fichas de familia con modelos, fotos, descripción y CTA. |
| `/uniformes/pantalones`, `/uniformes/scrubs` | `uniformes/pantalones/page.tsx`, `uniformes/scrubs/page.tsx` | **Terminadas como páginas heredadas.** Cuatro referencias de pantalones y un scrub dental fuera del catálogo central. |
| `/uniformes/educacion`, `/uniformes/retail` | `uniformes/[sector]/page.tsx` | **Terminadas.** Únicos valores públicos. |
| `/uniformes/salud`, `/uniformes/agroindustria`, `/uniformes/seguridad`, `/uniformes/horeca` | `uniformes/[sector]/page.tsx` | **En desarrollo.** Tienen datos internos con `public: false`; el render llama a `notFound()`. |
| `/uniformes/educacion/isil`, `/uniformes/educacion/columbia`, `/uniformes/retail/decor-center`, `/uniformes/retail/avinka` | `uniformes/[sector]/[caseId]/page.tsx` | **Terminadas.** Son los cuatro únicos resultados de `publishedCases`; otros pares devuelven `notFound()`. |
| `/uniformes/guardapolvos` | Sin página propia | **Faltante como ruta autónoma.** Modelo disponible en `/uniformes?categoria=guardapolvos#guardapolvos-01`. |
| `/blog` | `blog/page.tsx` | **Terminado.** Destacado, archivo, biblioteca de cinco páginas y recomendaciones. |
| `/blog/categoria/[category]` | `blog/categoria/[category]/page.tsx` | **Terminadas.** Cinco categorías, enumeradas abajo. La paginación del Blog usa `?pagina=N` con 12 por página; categoría o página inválida llama a `notFound()`. |
| `/[slug]` | `[slug]/page.tsx` | **Terminado.** 57 artículos canónicos. El parámetro desconocido llama a `notFound()`. |
| `/blog/[slug]` | `blog/[slug]/page.tsx` | **Terminado.** Alias 308 a la canónica raíz para artículos reconocidos y 404 para desconocidos. |
| `POST /api/contact` | `api/contact/route.ts` | **Terminado en código.** Valida datos y Turnstile, prepara correo con contexto y comprueba el error de Resend. |
| `POST /api/privacy-request` | `api/privacy-request/route.ts` | **Terminado en código.** Valida solicitud y Turnstile. Devuelve HTTP 500 con un mensaje genérico cuando Resend devuelve un error o lanza una excepción. |
| `/robots.txt`, `/sitemap.xml`, `/icon.png` | `robots.ts`, `sitemap.ts`, `icon.png` | **Terminados.** Metadatos y recurso especial de App Router. |

`public/googlec903430840d0ff8c.html` es un archivo público de verificación, al margen de las rutas de `app/`.

### Componentes y contenido por sección

- **Navegación:** `Header` sirve Inicio desde el logo, Uniformes, Nosotros, SizeSet externo, Blog y «Contáctanos» por correo. El menú móvil implementa cierre con Escape y devolución del foco. `Footer` incluye Nosotros, legales, teléfono, correo, redes y mapa desplegable. `ContactLink` registra clic de correo o teléfono. El layout aporta GTM y el destino del enlace de salto.
- **Inicio:** `HomeExperience` coordina las secciones. `Hero` usa `/home-2027/hero.webp`, con precarga, prioridad alta y calidad 85 en la imagen principal. `ThreeReasons` presenta asesoría, método y cumplimiento. `Basics` agrupa ocho fotografías en dos grupos con dos indicadores. `Testimonials` contiene tres testimonios (Colegio de Ingenieros del Perú, DecorCenter y Zoomlion) y un temporizador de 4 segundos con controles de pausa.
- **Catálogo:** `lib/garment-models.ts` alimenta las fichas y `lib/uniforms.ts` proyecta los 46 modelos que usa `Catalog`. Las tarjetas enlazan a modelo y consulta contextual. El componente conserva un mensaje de preparación para filtros vacíos; las nueve categorías actuales tienen al menos un modelo.
- **Casos:** `Projects` lista los casos publicados. ISIL presenta cinco funciones con `CaseRoles`. Columbia muestra dos variantes con y sin saco. Decor Center presenta cuatro conjuntos de invierno/verano con `CaseSeasons`. Avinka Artisan presenta una propuesta individual y al equipo. Columbia, Decor Center y Avinka registran fotografías individuales pendientes. Molino Contreras y Premex constan como borradores sin historia ni fotos. El tercer caso Retail del plan histórico carece de registro. Las tarjetas de la landing comercial son contenido distinto del registro de casos sectoriales.
- **Formularios:** `ContactForm` exige cinco campos, correo corporativo según la validación implementada y Turnstile. Confirma éxito y dispara `formulario_enviado` tras respuesta HTTP exitosa con `success: true`. `lib/contact-context.ts` deriva contexto de sector, caso y familia por rutas conocidas. `PrivacyRequestForm` usa la API ARCO y comprueba el estado HTTP. Las pruebas de ARCO simulan Turnstile y los tres resultados de Resend: aceptación (200), error devuelto (500) y excepción (500). La entrega real queda pendiente de comprobación.

| Familia | Modelos | Archivos activos |
| --- | ---: | --- |
| Camisas | 5 | `public/uniformes/camisas-2027/`, variante Safari individual |
| Blusas | 7 | `public/uniformes/blusas-2027/`, variante Safari individual |
| Pantalones de dama | 6 | `public/uniformes/pantalones-dama-2027/` |
| Pantalones de caballero | 6 | `public/uniformes/pantalones-caballero-2027/` |
| Casacas | 7 | `public/prendas/casaca-*.webp`, incluida la industrial de drill |
| Polos | 4 | `public/uniformes/polos-2027/` |
| Chalecos | 7 | `public/uniformes/chalecos-2027/` |
| Sacos | 3 | `public/uniformes/sacos-2027/` |
| Guardapolvos | 1 | `public/prendas/guardapolvo-cotton-country.webp` |

### Blog y SEO

- `app/blog/posts.ts` contiene 57 artículos. Las categorías bajo `/blog/categoria/` son `algodon-y-cultura-textil` (7), `industria-y-materiales` (10), `compras-y-logistica` (9), `tallaje-y-dotaciones` (11) y `uniformes-y-aplicaciones` (20).
- `Article`, `Content`, `BlogCard`, `CategoryNav` y `Pagination` implementan lectura, parseo y render semánticos, tarjetas y navegación. Hay índice, lecturas relacionadas y CTA según el artículo, además de componentes para chats históricos y alta visibilidad. La reconstrucción de los 53 artículos históricos frente al Word versionado está cubierta por las pruebas. El destacado de la biblioteca es `/que-significa-algodon-24-1-30-1`.
- Las cuatro adiciones son `/que-significa-algodon-24-1-30-1` (54), `/por-que-encogen-las-telas` (55), `/por-que-destinen-los-uniformes` (56) y `/ubicacion-cintas-reflectivas-uniformes` (57). Los tres primeros tienen portadas WebP y el 57 usa un SVG de portada con variante PNG social, dos SVG técnicos interiores y tres tablas. Los cuatro usan `publishedAt: "2026-11-23"` y ocupan los primeros cuatro lugares del archivo. El bloque de lecturas complementarias de `Article` añade ocho enlaces desde cinco artículos históricos a estas publicaciones.
- `metadataBase` y sitemap apuntan a `https://cottoncountry.com.pe`. `robots.txt` permite `/` para todos los agentes y declara el sitemap. El sitemap genera 87 URLs únicas e incluye Inicio, Nosotros, legales, Blog, sus cinco categorías, los 57 artículos, Uniformes y sus páginas enumeradas, dos sectores y cuatro casos. `/contacto` y `/proveedor-de-uniformes-corporativos` aparecen una vez cada una, sin fecha editorial inventada. El sitemap omite filtros, paginación y alias. Los tres legales, Pantalones heredado y Scrubs declaran desde el Bloque 1 sus canónicas absolutas en el dominio oficial.
- El layout define JSON-LD `Organization` y `Article` añade `BlogPosting` con el generador de `lib/blog/`. Inicio, Uniformes, Nosotros, la landing comercial y artículos incorporan metadatos sociales, con diferencias de cobertura por página. El layout raíz aplica `noindex, nofollow` en todas las páginas que lo heredan cuando `VERCEL_ENV=preview`. Producción conserva su política de indexación.
- Los resultados de despliegue, indexación, CWV de campo y validación normativa externa quedan pendientes de verificación.

<details>
<summary>Las 57 canónicas de artículos</summary>

```text
/el-algodon-se-caso-con-el-poliester-en-oxford
/dime-que-uniforme-usas-y-te-dire-cuanto-te-quieren
/es-mejor-elegir-a-un-proveedor-de-uniformes-con-taller-o-sin-taller
/5-tipos-de-tejidos-inteligentes
/estafas-textiles-no-seas-victima-de-la-falta-de-informacion
/mascarillas-y-covid-19
/materiales-textiles-inteligentes-segun-el-tipo-de-uniformes
/por-que-comprar-uniformes-de-trabajo-para-mis-empleados
/uniformes-de-chef-que-tela-elegir
/que-caracteristicas-deben-tener-los-uniformes-de-seguridad-industrial
/el-uniforme-de-farmacia
/por-que-usar-mascarillas-reutilizables-lavables
/cuales-son-las-caracteristicas-que-deben-tener-las-mascarillas-de-tela
/venta-de-mascarillas-en-lima-como-saber-que-mi-mascarilla-me-protege
/escudos-faciales-o-mascarillas-de-tela-cual-es-mas-efectivo
/como-cuidar-tu-mascarilla-de-tela-certificada
/mascarillas-y-covid-19-segunda-ola
/empaques-sostenibles-y-bioseguridad-en-el-transporte-de-prendas
/ntp-aplicada-en-mascarillas-reutilizables
/procesos-de-confeccion-seguros
/delivery-aliado-de-la-industria-textil-confecciones
/que-talla-eres-en-peru
/el-problema-de-las-tallas
/ntp-para-la-designacion-de-tallas
/la-talla-peruana
/medalla-de-oro-en-uniformes
/los-uniformes-un-problema-olimpico
/disenador-a-sus-disenos
/3-consejos-para-compradores-de-textiles-b2b
/el-futuro-de-la-industria-textil-y-de-confecciones
/logistica-y-abastecimiento-textil-2022
/que-significa-tallas-completas-en-ropa
/guia-de-tallas-online
/una-breve-historia-del-algodon
/el-ano-del-algodon-2022
/tallas-completas-en-peru
/las-tallas-completas-segun-una-ia
/como-elegir-el-uniforme-perfecto-para-tu-negocio-segun-chatgpt
/una-ia-nos-da-tablas-de-medida-para-el-mercado-peruano
/uniformes-de-guerra
/un-tejido-llamado-gaza
/perumin-2023
/como-elegir-la-prenda-de-invierno-ideal-segun-tu-rubro-empresarial
/compras-comerciales-vs-compras-industriales-por-que-fabricar-uniformes-a-pedido-es-la-mejor-opcion
/novedades-en-el-mercado-de-uniformes-para-el-2025-tendencias-que-no-puedes-perderte
/uniformes-a-medida-o-por-tallas-descubre-la-opcion-mas-practica-y-conveniente
/mujeres-que-tejen-el-mundo-con-su-fuerza-y-pasion
/como-definir-un-proyecto-de-uniformes-corporativos
/por-que-las-empresas-tienen-problemas-con-las-tallas
/de-que-depende-el-tiempo-de-entrega-de-uniformes
/dia-mundial-del-algodon-2026
/el-fenomeno-del-nino-y-su-impacto-en-la-industria-textil
/sector-textil-peruano-emergencia-productividad-2026
/que-significa-algodon-24-1-30-1
/por-que-encogen-las-telas
/por-que-destinen-los-uniformes
/ubicacion-cintas-reflectivas-uniformes
```

</details>

### Discrepancias y pendientes vigentes

- Las cifras históricas de 30 y 45 modelos y las familias pendientes corresponden a hitos anteriores. El catálogo actual tiene 46 modelos y nueve filtros poblados. Polos, Chalecos y Sacos tienen páginas e imágenes. El catálogo de Inicio y el catálogo filtrable tienen conjuntos propios.
- La navegación histórica que mencionaba Contacto como enlace principal precede a la entrada de Nosotros. La página de Uniformes ahora muestra sectores antes de requisitos. Cuatro fichas sectoriales son internas y llaman a `notFound()`; Salud, Seguridad y HORECA sí tienen registros.
- El Blog tiene portada, categorías, paginación, alias 308 y plantilla editorial con render semántico. La nota de portadas pendientes de `docs/blog-54-57/README.md` precede a los commits que añadieron los tres WebP. Sus resultados históricos no certifican el HEAD actual.
- El commit `84d1cc2` cerró la comprobación de errores de Resend en Contacto. La corrección sincronizada desde `main` cierra el falso éxito de ARCO. El CTA de Pantalones heredado pierde la ruta de origen al sanearse a `/contacto`. El Bloque 1 corrigió el `main` anidado en Pantalones, Scrubs y la landing comercial.
- Mantener los borradores y los sectores internos según sus datos de publicación. La evidencia pendiente incluye las fotos individuales indicadas, el tercer caso Retail y el contenido de los dos casos de Agroindustria. Las validaciones de servicios reales, experiencia visual, accesibilidad de interfaz, rendimiento de campo e indexación requieren comprobación propia.
- Las decisiones de gobierno y criterios editoriales se conservan en el registro histórico. La publicación de cambios en otras ramas y los despliegues manuales requieren autorización expresa.

### Inventario de imágenes versionadas

`public/` contiene 172 imágenes y un HTML de verificación. Por carpeta, Blog tiene 63, Casos 15, Clientes 3, Home 2027 9, Prendas 15, Social 1, Uniformes 53 y la raíz 13. `app/icon.png` eleva el total a 173 imágenes (69 WebP, 52 PNG, 49 JPG y 3 SVG). Los archivos de capturas en `docs/` sirven como evidencia histórica.

Se evaluaron las referencias de los modelos, fotos principales de los cuatro casos y portadas y variantes sociales de los 57 registros del Blog. Las 117 referencias (116 rutas distintas) apuntan a archivos existentes. Los logos y recursos principales de Inicio, la landing y el artículo de alta visibilidad también aparecen en componentes activos. El inventario incluye variantes de archivo, ilustraciones de plantilla y recursos históricos, como los PNG reemplazados por WebP en el Blog y los JPG de Columbia, cuyas dos variantes activas son WebP.

<details>
<summary>Lista completa de 173 archivos</summary>

```text
app/icon.png
public/blog/3-consejos-para-compradores-de-textiles-b2b.jpg
public/blog/5-tipos-de-tejidos-inteligentes.jpg
public/blog/alta-visibilidad/clases-iso.svg
public/blog/alta-visibilidad/prendas-vistas.png
public/blog/alta-visibilidad/prendas-vistas.svg
public/blog/alta-visibilidad/tipos-ansi.svg
public/blog/como-cuidar-tu-mascarilla-de-tela-certificada.jpg
public/blog/como-definir-un-proyecto-de-uniformes-corporativos.png
public/blog/como-definir-un-proyecto-de-uniformes-corporativos.webp
public/blog/como-elegir-el-uniforme-perfecto-para-tu-negocio-segun-chatgpt.jpg
public/blog/como-elegir-la-prenda-de-invierno-ideal-segun-tu-rubro-empresarial.jpg
public/blog/compras-comerciales-vs-compras-industriales-por-que-fabricar-uniformes-a-pedido-es-la-mejor-opcion.jpg
public/blog/cuales-son-las-caracteristicas-que-deben-tener-las-mascarillas-de-tela.jpg
public/blog/de-que-depende-el-tiempo-de-entrega-de-uniformes.png
public/blog/de-que-depende-el-tiempo-de-entrega-de-uniformes.webp
public/blog/delivery-aliado-de-la-industria-textil-confecciones.jpg
public/blog/dia-mundial-del-algodon-2026.webp
public/blog/dime-que-uniforme-usas-y-te-dire-cuanto-te-quieren.jpg
public/blog/disenador-a-sus-disenos.jpg
public/blog/el-algodon-se-caso-con-el-poliester-en-oxford.jpg
public/blog/el-ano-del-algodon-2022.jpg
public/blog/el-fenomeno-del-nino-y-su-impacto-en-la-industria-textil.webp
public/blog/el-futuro-de-la-industria-textil-y-de-confecciones.jpg
public/blog/el-problema-de-las-tallas.jpg
public/blog/el-uniforme-de-farmacia.jpg
public/blog/empaques-sostenibles-y-bioseguridad-en-el-transporte-de-prendas.jpg
public/blog/es-mejor-elegir-a-un-proveedor-de-uniformes-con-taller-o-sin-taller.jpg
public/blog/escudos-faciales-o-mascarillas-de-tela-cual-es-mas-efectivo.jpg
public/blog/estafas-textiles-no-seas-victima-de-la-falta-de-informacion.jpg
public/blog/guia-de-tallas-online.jpg
public/blog/la-talla-peruana.jpg
public/blog/las-tallas-completas-segun-una-ia.jpg
public/blog/logistica-y-abastecimiento-textil-2022.png
public/blog/los-uniformes-un-problema-olimpico.jpg
public/blog/mascarillas-y-covid-19-segunda-ola.jpg
public/blog/mascarillas-y-covid-19.jpg
public/blog/materiales-textiles-inteligentes-segun-el-tipo-de-uniformes.jpg
public/blog/medalla-de-oro-en-uniformes.jpg
public/blog/mujeres-que-tejen-el-mundo-con-su-fuerza-y-pasion.jpg
public/blog/novedades-en-el-mercado-de-uniformes-para-el-2025-tendencias-que-no-puedes-perderte.jpg
public/blog/ntp-aplicada-en-mascarillas-reutilizables.jpg
public/blog/ntp-para-la-designacion-de-tallas.jpg
public/blog/perumin-2023.webp
public/blog/por-que-comprar-uniformes-de-trabajo-para-mis-empleados.jpg
public/blog/por-que-destinen-los-uniformes.webp
public/blog/por-que-encogen-las-telas.webp
public/blog/por-que-las-empresas-tienen-problemas-con-las-tallas.png
public/blog/por-que-las-empresas-tienen-problemas-con-las-tallas.webp
public/blog/por-que-usar-mascarillas-reutilizables-lavables.jpg
public/blog/procesos-de-confeccion-seguros.jpg
public/blog/que-caracteristicas-deben-tener-los-uniformes-de-seguridad-industrial.jpg
public/blog/que-significa-algodon-24-1-30-1.webp
public/blog/que-significa-tallas-completas-en-ropa.jpg
public/blog/que-talla-eres-en-peru.jpg
public/blog/sector-textil-peruano-emergencia-productividad-2026.webp
public/blog/tallas-completas-en-peru.jpg
public/blog/un-tejido-llamado-gaza.webp
public/blog/una-breve-historia-del-algodon.jpg
public/blog/una-ia-nos-da-tablas-de-medida-para-el-mercado-peruano.jpg
public/blog/uniformes-a-medida-o-por-tallas-descubre-la-opcion-mas-practica-y-conveniente.jpg
public/blog/uniformes-de-chef-que-tela-elegir.jpg
public/blog/uniformes-de-guerra.webp
public/blog/venta-de-mascarillas-en-lima-como-saber-que-mi-mascarilla-me-protege.jpg
public/casos/avinka/equipo-artisan.jpg
public/casos/avinka/uniforme-artisan.jpg
public/casos/columbia/con-saco.jpg
public/casos/columbia/con-saco.webp
public/casos/columbia/sin-saco.jpg
public/casos/columbia/sin-saco.webp
public/casos/decor-center/invierno-caballero.webp
public/casos/decor-center/invierno-dama.webp
public/casos/decor-center/verano-caballero.webp
public/casos/decor-center/verano-dama.webp
public/casos/isil/01-supervisoras.webp
public/casos/isil/02-asesores.webp
public/casos/isil/03-recursos-tecnologicos.webp
public/casos/isil/04-prospeccion.webp
public/casos/isil/05-harson.webp
public/clientes/ciplima-logo.png
public/clientes/decorcenter-logo.png
public/clientes/zoomlion-logo.png
public/hero-airport-natural.webp
public/hero-airport-reference.webp
public/hero-bg.webp
public/home-2027/blusas.webp
public/home-2027/camisas.webp
public/home-2027/casaca-acolchada-azul.webp
public/home-2027/casaca-softshell-azul.webp
public/home-2027/hero.webp
public/home-2027/pantalon-hombre.webp
public/home-2027/pantalon-mujer.webp
public/home-2027/polos.webp
public/home-2027/saco-moderno-dama.webp
public/landing-corporativo-hero.jpg
public/logo-cotton-blanco.png
public/logo-cotton-country.png
public/og-home.webp
public/og-image.jpg
public/og-landing-corporativos.webp
public/prendas/blusa-cp.png
public/prendas/camisa-ca.png
public/prendas/casaca-acolchada-electrodunas.webp
public/prendas/casaca-doble-desmontable-zoomlion-2027.webp
public/prendas/casaca-doble-desmontable-zoomlion.webp
public/prendas/casaca-drill-industrial-2027.webp
public/prendas/casaca-impermeable-rija-ineco.webp
public/prendas/casaca-saco-impermeable-cip.webp
public/prendas/casaca-softshell-minera-bateas.webp
public/prendas/casaca-sport-elegante-glencore-2027.webp
public/prendas/casaca-sport-elegante-glencore.webp
public/prendas/chaleco-azul-cotton-country.webp
public/prendas/guardapolvo-cotton-country.webp
public/prendas/pantalon-dama.png
public/prendas/polobox-hombre.png
public/proyecto-avinka.png
public/proyecto-florerias-unidas.png
public/proyecto-liqui-moly.png
public/proyecto-vilaseca.png
public/social/cotton-country.png
public/uniformes/blusa-corte-inglés.png
public/uniformes/blusa-corte-pinzas.png
public/uniformes/blusa-corte-princesa.png
public/uniformes/blusas-2027/01_blusa_pinzas_contraste.png
public/uniformes/blusas-2027/02_blusa_corte_princesa.png
public/uniformes/blusas-2027/03_blusa_corte_ingles.png
public/uniformes/blusas-2027/04_blusa_safari-individual.webp
public/uniformes/blusas-2027/04_blusa_safari.png
public/uniformes/blusas-2027/05_blusa_pinzas_escote_v.png
public/uniformes/blusas-2027/06_blusa_vestir_manga_corta.png
public/uniformes/blusas-2027/07_blusa_cuello_neru.png
public/uniformes/camisa-cuello-americano.png
public/uniformes/camisa-cuello-italiano.png
public/uniformes/camisa-cuello-neru.png
public/uniformes/camisas-2027/01_camisa_vestir_italiano.webp
public/uniformes/camisas-2027/02_camisa_oxford_blanca.webp
public/uniformes/camisas-2027/03_camisa_oxford_azul.webp
public/uniformes/camisas-2027/04_camisa_tipo_columbia.webp
public/uniformes/camisas-2027/05_camisa_safari_blanca-individual.webp
public/uniformes/camisas-2027/05_camisa_safari_blanca.webp
public/uniformes/chalecos-2027/01_chaleco_acolchado_caballero.webp
public/uniformes/chalecos-2027/02_chaleco_acolchado_dama.webp
public/uniformes/chalecos-2027/03_chaleco_pano_caballero.webp
public/uniformes/chalecos-2027/04_chaleco_pano_dama.webp
public/uniformes/chalecos-2027/05_chaleco_reflectivo_basico.webp
public/uniformes/chalecos-2027/06_chaleco_impermeable.webp
public/uniformes/chalecos-2027/07_chaleco_multibolsillos.webp
public/uniformes/pantalon-corte-chino-caballero.png
public/uniformes/pantalon-corte-chino-dama.png
public/uniformes/pantalon-corte-jean-caballero.png
public/uniformes/pantalon-corte-jean-dama.png
public/uniformes/pantalones-caballero-2027/01_pantalon_chino_drill.png
public/uniformes/pantalones-caballero-2027/02_pantalon_drill_jean_cut.png
public/uniformes/pantalones-caballero-2027/03_pantalon_vestir_lanilla.png
public/uniformes/pantalones-caballero-2027/04_pantalon_cargo_drill.png
public/uniformes/pantalones-caballero-2027/05_pantalon_cargo_reflectivo.png
public/uniformes/pantalones-caballero-2027/06_pantalon_cargo_reforzado.png
public/uniformes/pantalones-dama-2027/01_pantalon_vestir_pretina_elasticada.png
public/uniformes/pantalones-dama-2027/02_pantalon_tiro_alto_sin_pretina.png
public/uniformes/pantalones-dama-2027/03_pantalon_vestir_pretina_ancha.png
public/uniformes/pantalones-dama-2027/04_pantalon_vestir_vena_central.png
public/uniformes/pantalones-dama-2027/05_pantalon_vestir_basta_doblada.png
public/uniformes/pantalones-dama-2027/06_pantalon_drill_dama.png
public/uniformes/polo-box-caballero.png
public/uniformes/polo-box-dama.png
public/uniformes/polos-2027/01_polo_box_dama.webp
public/uniformes/polos-2027/02_polo_box_caballero.webp
public/uniformes/polos-2027/03_tshirt_cuello_v_dama.webp
public/uniformes/polos-2027/04_tshirt_manga_larga_caballero.webp
public/uniformes/sacos-2027/01_saco_princesa_azul_columbia.webp
public/uniformes/sacos-2027/02_saco_corto_gris_dama.webp
public/uniformes/sacos-2027/03_saco_slimfit_caballero.webp
public/uniformes/scrub-dentista.png
```

</details>

## Registro histórico de auditorías e hitos

Las secciones siguientes conservan las observaciones, decisiones y pruebas de sus fechas originales. Las cifras y limitaciones de esos hitos se leen con su SHA y no sustituyen el estado vigente de arriba.

Registro de la auditoría original del rediseño B2B. Fecha: **2026-11-11 (America/Lima)**. Base auditada: `redesign-2027-home`, HEAD `f0f25c90a0a318431f880be2aa06ee9b51790d93`. El registro de alcance y Git está en §13.

**Actualización de continuidad:** el hito de §16 parte del estado aprobado `be071dd1a01fcf87f3e061040e820f64512c614d` y sustituye el estado anterior del catálogo y su recorrido. Los informes históricos y el registro de la auditoría original se conservan como tales; no constituyen aprobación visual del nuevo hito.

## Convención de evidencia

- **VERIFICADO EN CÓDIGO:** inspección de archivos y datos del HEAD indicado; no equivale a funcionamiento remoto, aprobación comercial ni despliegue en producción.
- **DOCUMENTADO HISTÓRICAMENTE:** un informe conservado describe una intervención o prueba anterior; sus resultados requieren contraste con el código vigente.
- **DECISIÓN DEL PROPIETARIO:** objetivo, aprobación o restricción proporcionados por el propietario; no se presentan como hechos técnicos demostrados por el repositorio.
- **PENDIENTE DE VALIDACIÓN:** comportamiento, dato o resultado que esta auditoría no confirmó. Una implementación existente no elimina esta categoría.

## 1. Propósito comercial

**DECISIÓN DEL PROPIETARIO:** web corporativa B2B de Cotton Country S.A.C. en Perú, dirigida a compradores empresariales y organizaciones, no a consumidores minoristas. Su función es presentar capacidades y referencias y captar requerimientos de uniformes, no operar una tienda minorista.

**VERIFICADO EN CÓDIGO:** los contenidos solicitan información de empresa, correo corporativo, RUC y requerimiento; no hay un flujo de carrito o pago en las rutas revisadas (`components/ContactForm.tsx`, `app/uniformes/page.tsx`). Las páginas legales identifican a **SANTELA S.A.C. como titular/operador de Cotton Country** (`app/terminos/page.tsx`, `app/privacidad/page.tsx`, `app/derechos-arco/page.tsx`). **PENDIENTE DE VALIDACIÓN:** conciliar la denominación del objetivo del propietario con esa razón social antes de cambiar textos legales; esta auditoría no los modifica ni certifica la identidad jurídica.

## 2. Objetivo técnico

**DECISIÓN DEL PROPIETARIO:** terminar y publicar el rediseño 2027 con calidad UX, SEO, accesibilidad, rendimiento móvil, estabilidad y mantenibilidad. La publicación final exige revisión integral y autorización; tener páginas implementadas o un Preview no implica haber cumplido estos objetivos en producción.

## 3. Stack y arquitectura reales

**VERIFICADO EN CÓDIGO:**

- Next.js **16.1.1**, React y React DOM **19.2.3**; TypeScript `^5`, Tailwind CSS `^4` y `@tailwindcss/postcss` `^4`. Dependencias adicionales declaradas: `lucide-react` `^0.562.0`, `react-icons` `^5.5.0`, `resend` `^6.12.4`. ESLint `^9`, configuración Next **16.1.1**. Los rangos son declaraciones, no versiones exactas de cada dependencia instalada (`package.json`, `package-lock.json`).
- App Router en `app/`; layout compartido con Header y Footer; componentes de Home en `components/`, componentes editoriales de Uniformes en `components/uniforms/`. No hay migración de arquitectura pendiente autorizada.
- Datos de sectores, categorías y casos en `lib/uniforms.ts`; modelos editoriales aprobados en `lib/garment-models.ts`, consumidos por las cinco páginas de familia y proyectados como `garments` para el catálogo filtrable. Contexto comercial de contacto en `lib/contact-context.ts`; artículos en el arreglo tipado de `app/blog/posts.ts`. No se identificó CMS, ORM o base de datos en este flujo; no atribuirlos al proyecto.
- Estilos: Tailwind en `app/globals.css`, tokens en `app/design-tokens.css`, módulos `components/home.module.css`, `components/chrome.module.css` y `components/uniforms/uniforms.module.css`. Tipado estricto y alias `@/*` en `tsconfig.json`; configuración Next sin opciones activas adicionales en `next.config.ts`.
- Imágenes y fuentes locales en `public/` y `app/fonts/`; `next/image`, `next/font/local`, `next/link` y `next/script` según cada componente.
- Scripts disponibles: `npm run dev`, `npm run build`, `npm run start`, `npm run lint`; TypeScript: `npx --no-install tsc --noEmit`. No hay script `test` en el manifiesto, pero sí `tests/contact-context.test.mjs`, ejecutable con `node --test tests/contact-context.test.mjs`; usa transportes simulados para correo/captcha. No confundirlo con pruebas de los servicios reales. No se ejecutó en esta auditoría documental.

Integraciones respaldadas: Resend y Cloudflare Turnstile en ambas API; Google Tag Manager en `app/layout.tsx`; enlace externo a SizeSet en `components/Header.tsx`; mapa y redes en `components/Footer.tsx`. El enlace a SizeSet no demuestra una integración de su servicio. Vercel Preview es **contexto de trabajo proporcionado y observado en los hitos anteriores del chat**, no prueba de configuración vigente de Vercel contenida en el repositorio. No registrar credenciales ni valores de configuración privada aquí.

El `README.md` conserva texto genérico de create-next-app y una referencia a Geist: no usarlo como fuente principal de la tipografía real.

## 4. Decisiones comerciales y editoriales

**DECISIÓN DEL PROPIETARIO:** priorizar especificaciones técnicas, materiales, confección, desempeño, tallaje, calidad, cumplimiento y abastecimiento. Formular mensajes B2B específicos por sector y función del equipo. No inventar certificaciones, capacidades, cifras, resultados, testimonios ni garantías de desempeño.

Preservar las decisiones aprobadas de la Home y los textos respaldados de los catálogos. Describir el modelo de drill de corte jean como drill; no convertirlo editorialmente en denim. No convertir detalles reflectivos en certificaciones o promesas de protección no documentadas (`app/uniformes/pantalones-caballero/page.tsx`). Los relatos y resultados ya escritos en `lib/uniforms.ts` son contenido implementado; su presencia no constituye verificación independiente de esos resultados.

## 5. Sistema visual vigente

### Tokens exactos

**VERIFICADO EN CÓDIGO:** declaraciones de `app/design-tokens.css`; no sustituir estos valores por aproximaciones ni asumir que todas las páginas antiguas los aplican.

```css
--cc-blue: #01018B;
--cc-ivory: #F6F5F2;
--cc-lime: #D7FF00;
--cc-charcoal: #393535;
--cc-deep-blue: #04045E;
--cc-white: #FFFFFF;
--cc-text-secondary: color-mix(in srgb, var(--cc-charcoal) 82%, var(--cc-ivory));
--cc-text-on-dark: color-mix(in srgb, var(--cc-white) 84%, transparent);
--cc-line: color-mix(in srgb, var(--cc-charcoal) 28%, transparent);
--cc-line-on-dark: color-mix(in srgb, var(--cc-white) 28%, transparent);
--cc-font-heading: var(--font-manrope), Arial, sans-serif;
--cc-font-body: var(--font-inter), Arial, sans-serif;
--cc-h1: clamp(2.625rem, 6.67vw, 6rem);
--cc-h2: clamp(2rem, 4.45vw, 4rem);
--cc-h3: clamp(1.4375rem, 2.5vw, 2.25rem);
--cc-body: clamp(1rem, 1.25vw, 1.125rem);
--cc-ui: clamp(.9375rem, 1.12vw, 1rem);
--cc-label: clamp(.6875rem, .92vw, .8125rem);
--cc-radius-control: 14px;
--cc-heading-tracking: -.045em;
--cc-section-space: clamp(4rem, 6.67vw, 6rem);
```

### Fuentes, composición y comportamiento

**VERIFICADO EN CÓDIGO:** Manrope local variable 200–800 e Inter local variable 100–900, estilo normal, `display: swap`, fallback Arial ajustado; sus variables se aplican al elemento `html` (`app/fonts.ts`, `app/layout.tsx`). DM Serif Display local, normal 400, variable `--font-editorial-serif`, `swap` (`components/home-font.ts`). Aunque su comentario menciona solo Home, también se importa en Uniformes, catálogos, sectores, casos y Contacto. Inter sirve para texto/interfaz; la serif para títulos editoriales y citas; Manrope para identificaciones y encabezados que siguen el token global. Las licencias están en `app/fonts/`; `app/fonts/README.md` documenta procedencia histórica, no una nueva auditoría de integridad.

- **Navegación:** cabecera fija de 80 px; azul, translúcida en Home; logo a la izquierda, navegación centrada mediante columnas laterales iguales y contacto a la derecha. Uniformes enlaza directamente a `/uniformes`, sin desplegable; Blog a `/blog`, Contacto a `/#contacto`, SizeSet a destino externo y Contáctanos a correo. Menú móvil hasta 900 px, estado expandido, cierre con Escape y devolución del foco; enlace para saltar a `#contenido` (`components/Header.tsx`, `components/chrome.module.css`).
- **Hero:** título en dos líneas «¿De qué viste / tu marca?», geometría reservada durante tipeado, CTA a `/uniformes`, recurso actual `public/home-2027/hero.webp`. `next/image` con `preload`, sin `unoptimized`; fondo CSS y máscaras complementarias. Escritura por caracteres cada 72 ms; fases a 2150, 2650 y 3350 ms. Desktop: 90svh, mínimo 620 y máximo 820 px; adaptación móvil bajo 767 px. Alternativa sin JavaScript y movimiento reducido (`components/Hero.tsx`, `components/home.module.css`).
- **Filosofía:** «Cada detalle cuenta.», asesoría, método y cumplimiento; iconos Lucide de 36 px, trazo 1.5. Dos columnas que pasan a una bajo 900 px; revelados con IntersectionObserver y alternativa de movimiento reducido (`components/ThreeReasons.tsx`, `components/HomeExperience.tsx`).
- **Prendas de Home:** cinco fotografías y cuatro etiquetas de familia, con pantalón masculino y femenino separados visualmente. En §16 se actualizan exclusivamente sus dos destinos a `/uniformes/pantalones-caballero` y `/uniformes/pantalones-dama`. Carrusel horizontal con scroll-snap: cuatro visibles en escritorio, dos hasta 1023 px y una hasta 575 px. Intervalo de 4000 ms condicionado a visibilidad, pestaña, movimiento, hover, foco, tacto y pausa. Marco 3:4, imagen `contain`, radios 24/20 px y hover moderado. Indicadores y control de pausa visible al recibir foco (`components/Basics.tsx`, `components/home.module.css`).
- **Testimonios:** tres citas implementadas, atribuidas a Colegio de Ingenieros del Perú, DecorCenter y Zoomlion. Rotación actual de **4000 ms** mediante un timeout; pausa por hover, tacto, pestaña oculta, movimiento reducido o botón explícito. Observación de visibilidad con umbral cero. Indicadores y teclas izquierda/derecha/Home/End; paneles inactivos con `aria-hidden` e `inert`; altura medida con ResizeObserver. Cita actual de 20 px en escritorio y 18 px en móvil; pausa disponible al foco; no hay botones visibles Anterior/Siguiente en el JSX actual (`components/Testimonials.tsx`, `components/home.module.css`). No modificar ni agregar citas sin aprobación.
- **Catálogos editoriales:** filas alternadas de imagen y texto, dos columnas y una bajo 575 px; separación reducida bajo 900 px. Imagen con ancho fluido y altura automática, sin recorte impuesto por las filas; CTA de píldora lima y enlace de retorno. Camisas añade listas técnicas y cierre editorial (`components/uniforms/uniforms.module.css`, páginas de §7).
- **Contacto y footer:** contacto de Home en dos columnas, una bajo 900 px; campos legibles, botón lima de píldora. Footer blanco con logo azul, enlaces legales, contacto, redes y mapa dentro de `details` con iframe lazy; cuatro columnas, dos hasta 1100 px y una hasta 767 px (`components/ContactForm.tsx`, `components/Footer.tsx`, módulos CSS).

### Contraste con informes aprobados

| Evidencia histórica | Diferencia verificada en el HEAD auditado |
| --- | --- |
| `docs/home-2027-review.md`: Hero natural `hero-airport-natural.webp`, `unoptimized`, cuadrícula de cuatro prendas | El Hero usa `/home-2027/hero.webp` y Prendas es un carrusel de cinco fotos. No restaurar automáticamente la versión histórica. |
| `docs/navigation-testimonials-review.md`: autoplay de siete segundos, pausa persistente por foco/interacción y controles anteriores | El código usa cuatro segundos y la política de pausa descrita arriba. El enlace directo a Uniformes sí permanece. |
| `docs/testimonial-autoplay-verification.md`: ciclos medidos de siete segundos en Chromium y corrección de pausas | La política corregida sigue reconocible, pero el intervalo vigente es cuatro segundos. Esas mediciones no validan la temporización actual. |

**DOCUMENTADO HISTÓRICAMENTE:** esos informes registran build de 126 páginas, TypeScript, lint y pruebas locales de escritorio/móvil; el lint histórico incluía cinco advertencias. No son una medición actual ni pruebas de Preview, dispositivos físicos, envíos reales o Core Web Vitals. **PENDIENTE DE VALIDACIÓN:** revalidar los cambios posteriores antes de publicar; esta auditoría no revierte decisiones visuales.

## 6. Estado funcional por área

| Área | VERIFICADO EN CÓDIGO | PENDIENTE DE VALIDACIÓN / alcance |
| --- | --- | --- |
| Home `/` | Hero → filosofía → Prendas → testimonios → formulario, dentro de HomeExperience (`app/page.tsx`). | Revisión UX integral del estado actual; no asumir que las pruebas históricas cubren sus cambios posteriores. |
| Uniformes `/uniformes` | Introducción → catálogo filtrable de 30 modelos → requerimientos → sectores públicos → CTA (`app/uniformes/page.tsx`, `components/uniforms/Catalog.tsx`). Filtros sincronizados con `?categoria=…#prendas`; cada modelo enlaza a su familia y ancla numerada. Los casos se descubren dentro del sector, sin atajos directos a clientes en la página general. | Polos, Chalecos y Sacos pendientes, sin modelos heredados ni fotografías inventadas. Revisión visual final del propietario pendiente. |
| Catálogos y casos | Rutas y datos de §§7–9; componentes CaseRoles, CaseSeasons y Projects. | Publicado en datos no equivale a estar desplegado o aprobado en producción. |
| Blog | Listado en `/blog`; artículos en `/blog/[slug]` y alias `app/[slug]/page.tsx`; datos locales, imágenes en `public/blog/`, generación estática, canonical hacia la ruta raíz del artículo y Open Graph por artículo. Renderizado de contenido local con HTML (`dangerouslySetInnerHTML`). | Rediseño editorial pendiente; revisar contenido/HTML, semántica, imágenes y coherencia de alias/canónicas antes de publicar. No hay CMS demostrado. |
| Contacto | `/contacto` reutiliza ContactForm; contexto sector/caso/prenda derivado de rutas conocidas y saneado antes del correo (`lib/contact-context.ts`). Cinco campos obligatorios; guardas de captcha; API comprueba campos y excluye dominios personales listados (`app/api/contact/route.ts`). | No es validación completa de RUC, teléfono, pertenencia empresarial o entrega de correo. Revisar validación de tipos, tratamiento de errores del proveedor, abuso y mensajes accesibles. |
| Privacidad y legales | `/privacidad`, `/terminos`, `/derechos-arco`; formulario ARCO y `/api/privacy-request`, tipos de solicitud admitidos y validación Turnstile (`components/PrivacyRequestForm.tsx`). | Revisión legal y prueba integral autorizada, incluida entrega de correo; no certificadas por existencia del código. |
| SEO | `metadataBase` de producción y `lang=es`; Home con canonical, Open Graph y Twitter; títulos/descripciones/canónicas en catálogos y rutas sectoriales/casos. Pantalones incluye imágenes sociales. `app/sitemap.ts` incluye ambos catálogos nuevos y solo sectores públicos/casos filtrados; `app/robots.ts` permite `/`. | Revisar cobertura global de metadatos, indexación real, duplicados, datos estructurados y política de indexación de Preview. No se identificó JSON-LD en los archivos revisados. |
| Analítica | Carga GTM en `app/layout.tsx`; `email_click` en el botón de correo del Header y `formulario_enviado` tras respuesta exitosa en ContactForm. | No acredita recepción en GTM/GA, conversiones, consentimiento o entrega del correo. Validación real pendiente, sin registrar identificadores privados aquí. |

Las API implementan Resend y Turnstile; no se hicieron peticiones a esos proveedores ni se inspeccionaron valores privados. Ambas esperan la llamada de envío, pero no comprueban explícitamente el campo de error devuelto por el SDK antes de responder éxito: revisar ese comportamiento como **oportunidad de auditoría**, sin declararlo un fallo remoto reproducido.

## 7. Catálogos verificados y recursos

**VERIFICADO EN CÓDIGO:** conteo de los arreglos de modelos y archivos presentes en sus directorios; las rutas coinciden con `garmentCategories` de `lib/uniforms.ts`.

| Familia | Modelos | Página | Directorio de recursos |
| --- | ---: | --- | --- |
| Blusas | 7 | `app/uniformes/blusas/page.tsx` → `/uniformes/blusas` | `public/uniformes/blusas-2027/` — 7 PNG |
| Camisas | 5 | `app/uniformes/camisas/page.tsx` → `/uniformes/camisas` | `public/uniformes/camisas-2027/` — 5 WebP |
| Pantalones de dama | 6 | `app/uniformes/pantalones-dama/page.tsx` → `/uniformes/pantalones-dama` | `public/uniformes/pantalones-dama-2027/` — 6 PNG, 1312 × 1199 |
| Pantalones de caballero | 6 | `app/uniformes/pantalones-caballero/page.tsx` → `/uniformes/pantalones-caballero` | `public/uniformes/pantalones-caballero-2027/` — 6 PNG, 1536 × 1024 |
| Casacas | 6 | `app/uniformes/casacas/page.tsx` → `/uniformes/casacas` | `public/prendas/casaca-*.webp` — 6 originales, nombres conservados |

Los dos catálogos de pantalones presentan ambas vistas dentro de cada imagen, revisadas visualmente en los hitos de implementación anteriores del chat. Caballero conserva este orden: chino de drill; drill corte jean; vestir de lanilla; cargo de drill; cargo con cintas reflectivas; cargo con refuerzos de rodilla. Esta auditoría vuelve a comprobar el inventario y las dimensiones de los PNG frente a las declaradas; no realiza una nueva inspección visual.

Los **30 modelos** comparten una fuente en `lib/garment-models.ts`. Se conservan textos, orden y recursos de los 24 modelos de las cuatro familias anteriores. Casacas recibe la corrección comercial genérica descrita en §16. También existen páginas anteriores `/uniformes/pantalones`, `/uniformes/polos` y `/uniformes/scrubs`; no se eliminan ni redirigen y sus recursos no se mezclan con el catálogo aprobado. Solo los enlaces obsoletos de pantalones en Home cambian hacia las páginas editoriales vigentes.

**DECISIÓN DEL PROPIETARIO:** las seis fotografías de Casacas ya fueron proporcionadas y aprobadas. Nombres públicos: Casaca doble desmontable; Casaca tipo saco impermeable; Casaca impermeable Rija; Casaca sport elegante; Casaca acolchada; Casaca softshell. No inventar prestaciones a partir de esos nombres. No crear modelos para familias aún sin recursos ni reutilizar fotos de casos como si fueran referencias individuales aprobadas.

## 8. Casos corporativos y condiciones de publicación

**VERIFICADO EN CÓDIGO:** se evaluaron `isPublishedCase` y `publishedCases` de `lib/uniforms.ts` con los datos del HEAD auditado. Hay seis registros y **cuatro** pasan el filtro:

| Caso | Sector | Estado / filtro | Ruta y evidencia visual |
| --- | --- | --- | --- |
| ISIL | Educación | `published` / true; presentación por cinco funciones | `/uniformes/educacion/isil`; 5 fotos en `public/casos/isil/` |
| Instituto Columbia | Educación | `published` / true; variantes con/sin saco | `/uniformes/educacion/columbia`; 2 fotos en `public/casos/columbia/` |
| Decor Center | Retail | `published` / true; invierno/verano, dama/caballero | `/uniformes/retail/decor-center`; 4 fotos en `public/casos/decor-center/` |
| Avinka Artisan | Retail | `published` / true; presentación editorial | `/uniformes/retail/avinka`; 2 fotos en `public/casos/avinka/` |
| Molino Contreras | Agroindustria | `draft` / false; sin fotos ni historia | No se expone como caso publicado; faltan recursos e historia. |
| Premex | Agroindustria | `draft` / false; sin fotos ni historia | No se expone como caso publicado; faltan recursos e historia. |

El filtro exige estado publicado, sector público, fotos, referencias individuales coherentes si se declaran y condiciones según presentación: roles completos y relato, al menos dos imágenes y relato para editorial/variantes, o temporada con conjunto publicado y relato. No es una auditoría física de archivos, de licencias ni de veracidad comercial. Los casos y sus metadatos se resuelven desde `publishedCases`; los no admitidos terminan en `notFound` (`app/uniformes/[sector]/[caseId]/page.tsx`).

Decor Center, Avinka y Columbia mantienen pendiente la fotografía individual de prendas en sus datos; esto no invalida su publicación como conjuntos. ISIL no tiene pendientes declarados en ese arreglo, lo que no sustituye validación externa.

**DECISIÓN DEL PROPIETARIO:** plan original de **2 educación + 3 retail + 2 agroindustria**, condicionado a evidencia. Los siete no están publicados: hay dos retail registrados/publicables y un tercer caso retail todavía sin registro identificado; no asignarle una marca ni crear contenido sin recursos aprobados.

## 9. Sectores objetivo y rutas

**DECISIÓN DEL PROPIETARIO:** educación privada, salud privada, retail, agroindustria, seguridad privada y HORECA son los seis sectores objetivo.

| Sector | VERIFICADO EN CÓDIGO | Estado |
| --- | --- | --- |
| Educación privada | Identificador `educacion`, nombre actual «Educación», `/uniformes/educacion` | `public: true`; dos casos filtrados. |
| Retail | `/uniformes/retail` | `public: true`; dos casos filtrados. |
| Agroindustria | `/uniformes/agroindustria` | `public: false`, pero la ruta dinámica sí la genera y renderiza; metadata `noindex/nofollow`, fuera del sitemap y de enlaces sectoriales públicos. Dos casos borrador. No confundir ocultación con bloqueo de acceso. |
| Salud privada | Sin entrada en `sectors` ni landing sectorial específica | Pendiente; `/uniformes/scrubs` es una familia/prenda, no esa landing. |
| Seguridad privada | Sin entrada en `sectors` ni landing sectorial específica | Pendiente. |
| HORECA | Sin entrada en `sectors` ni landing sectorial específica | Pendiente. |

Evidencia: `lib/uniforms.ts`, `app/uniformes/[sector]/page.tsx`, `app/uniformes/page.tsx`, `app/sitemap.ts`. La existencia y política de estas rutas se verificó en código, no mediante navegación remota en esta auditoría.

## 10. Separación conceptual obligatoria

**DECISIÓN DEL PROPIETARIO:** **caso sectorial** = uniforme completo de un proyecto empresarial, con contexto, solución y evidencia; **catálogo** = modelos individuales por familia. No son intercambiables.

**VERIFICADO EN CÓDIGO:** `projectCases`/CaseRoles/CaseSeasons soportan conjuntos y proyectos; las páginas de familia presentan modelos. `garments` proyecta los 30 modelos aprobados del registro editorial compartido. No se les asignan casos ni clientes por deducción. No transformar testimonios en casos adicionales (`lib/garment-models.ts`, `lib/uniforms.ts`, `components/uniforms/`).

## 11. Restricciones y gobierno de cambios

**DECISIÓN DEL PROPIETARIO:**

- Las imágenes se generan y aprueban fuera de este flujo. Usar únicamente los recursos definitivos; conservar nombres, encuadres y archivos aprobados. No reinterpretar, regenerar, retocar ni agregar logotipos o marcas de clientes sin autorización específica.
- No alterar decisiones aprobadas de Home ni categorías terminadas para resolver otro catálogo. No introducir instrucciones internas de producción en el contenido público.
- Producción permanece en `main`; desarrollo en `redesign-2027-home`. No hacer merge, cambiar dominio/configuración de Vercel ni desplegar manualmente sin autorización. Un push autorizado a la rama de desarrollo puede activar su integración Git de Preview; no equivale a publicar en producción.
- No realizar migraciones, refactorizaciones o cambios de arquitectura como parte de catálogos o continuidad documental. Preservar cambios locales ajenos.
- No guardar secretos, valores de variables privadas, credenciales, datos personales ni capturas temporales en este documento. La continuidad debe descansar en archivos versionados y evidencia identificable.

## 12. Pendientes priorizados

### Pendientes confirmados por el propietario o los datos

1. **Continuidad documental:** este archivo cubre el hito de documentación; mantenerlo al cerrar hitos relevantes, sin tratar informes anteriores como prueba vigente.
2. **Uniformes y Casacas:** implementación del recorrido y los 30 modelos completada en §16; pendiente aprobación visual final del propietario en Preview.
3. **Uniformes y casos:** completar el alcance sectorial y el plan de casos con evidencia; resolver fotografías individuales pendientes y borradores agroindustriales. El tercer caso retail no está identificado en los datos.
4. **Blog:** rediseño editorial, respetando contenido y estrategia de URLs que se validen antes de cambiar rutas.
5. **Antes de publicar:** revisión integral de UX, SEO, accesibilidad, formularios, analítica y Core Web Vitals; comprobación real de Preview, dispositivos y servicios bajo autorización. No hay medición de CWV de campo acreditada por esta auditoría.

### Oportunidades detectadas, sin corrección autorizada aquí

- Los enlaces de pantalones en Home se corrigen en §16. Sigue pendiente revisar la atribución de contexto del CTA de la ruta antigua `/uniformes/pantalones`, que ya no coincide con ninguna categoría en `garmentCategories` (`lib/contact-context.ts`).
- Validar accesibilidad de controles de pausa ocultos hasta foco, rotación actual de cuatro segundos, anuncios de estados del formulario y estructura de landmarks: `app/layout.tsx` contiene un `main` y varias páginas también devuelven `main`. No se declara incumplimiento medido sin prueba específica.
- Revisar coherencia entre estilos heredados/globales, fuentes Geist aún referenciadas en `app/globals.css`, tokens y módulos editoriales; no es autorización para uniformar estilos o cambiar Home.
- Revisar cobertura de sitemap/metadatos, rutas antiguas y tratamiento de contenido HTML del Blog, política de indexación de Preview y casos no públicos.
- Revisar contratos de respuesta de Resend, validación y abuso de formularios y coherencia de identidad jurídica. No se ha reproducido un fallo externo ni se afirma que exista protección adicional no implementada.

## 13. Registro y alcance de la auditoría

| Dato | Observación |
| --- | --- |
| Fecha | 2026-11-11, referencia de usuario America/Lima. |
| Rama inicial | `redesign-2027-home`, verificada con `git branch --show-current`. |
| HEAD auditado | `f0f25c90a0a318431f880be2aa06ee9b51790d93`, verificado con `git rev-parse HEAD`; base de código anterior al commit de este documento. |
| Árbol inicial | Limpio: `git status --short` no devolvió entradas. No existía `docs/PROJECT-CONTEXT.md`. |
| Remoto consultado | `git ls-remote origin refs/heads/redesign-2027-home refs/heads/main`: la rama remota de desarrollo apuntaba al mismo SHA completo auditado al consultar. No extrapolar igualdad a sesiones futuras. |
| Referencia remota de main | `bae31adc06c5ac95aae500681d9045518e077e5b` en esa consulta; no se cambió de rama ni se modificó producción. |
| Cambio autorizado | Exclusivamente `docs/PROJECT-CONTEXT.md`; commit documental separado sobre la base auditada. Su SHA debe consultarse en Git, no confundirse con el HEAD de código registrado arriba. |

Fuentes revisadas: `package.json`, lockfile, configuración Next/TypeScript/ESLint/PostCSS; rutas `app/`; componentes y módulos CSS; datos y helpers `lib/`; inventario de recursos `public/`; fuentes locales; formulario y ambas API; metadatos, robots y sitemap; `tests/contact-context.test.mjs`; los tres informes de `docs/` citados en §5. Se comprobaron los conteos de catálogos y las dimensiones de los PNG de pantalones, y se evaluó en memoria el filtro de casos con el módulo TypeScript real, sin modificarlo.

Esta es una auditoría de código y documentación: **no** se instalaron dependencias, ejecutaron build/TypeScript/lint, alteraron tests, enviaron formularios ni realizaron despliegues. Las pruebas locales de los hitos previos del chat no se presentan como una nueva validación integral. En esos hitos se obtuvo el enlace de Preview de checks de GitHub, pero el acceso directo a Vercel quedó bloqueado por red; **PENDIENTE DE VALIDACIÓN** su contenido y versión remotos actuales. No certificar disponibilidad, configuración de Vercel ni estado de producción a partir de ese enlace.

El cierre original contemplaba un commit y push documental con la autorización de aquel hito. El registro describe la base de código anterior a ese cierre.

## 14. Próximo trabajo

**DECISIÓN DEL PROPIETARIO:** revisar visualmente el recorrido reestructurado de Uniformes y el catálogo genérico de Casacas en Preview. Cualquier familia posterior requiere recursos y alcance aprobados; Polos, Chalecos y Sacos permanecen pendientes. No generar imágenes ni inventar modelos, prestaciones o asociaciones con clientes.

## 15. Protocolo de continuidad

1. Al iniciar una sesión, leer `docs/PROJECT-CONTEXT.md`, comprobar rama, HEAD y árbol de trabajo. Usar el checkout existente; no crear otro flujo de ramas o despliegues por iniciativa propia.
2. Comparar el HEAD actual con el SHA auditado de §13 mediante `git log` y `git diff`; si se necesita afirmar sincronía remota, consultar el remoto de nuevo. Conservar trabajo ajeno y aplicar las instrucciones actuales del propietario.
3. Leer los archivos de la parte afectada; usar informes históricos como contexto y contrastarlos con el código. Mantener separados los cuatro niveles de evidencia definidos arriba.
4. Confirmar recursos y alcance antes de implementar una familia o caso. No publicar borradores ni atribuir modelos genéricos a clientes.
5. Actualizar este documento **únicamente al cerrar hitos relevantes**, corrigiendo estados y evidencia sin destruir decisiones válidas. Registrar la nueva base de código, fecha, cambios posteriores y límites de validación; evitar convertir una aprobación previa de un push en autorización permanente para producción.

## 16. Hito — recorrido de Uniformes y 30 modelos compartidos

**DECISIÓN DEL PROPIETARIO:** HOME → UNIFORMES → PRENDAS FILTRABLES → SECTORES → CASOS DE ÉXITO. Prendas es una sección de Uniformes, no un elemento principal ni una página nueva. Base de la intervención: `be071dd1a01fcf87f3e061040e820f64512c614d`, comprobada local y remotamente en `redesign-2027-home`, árbol inicial limpio. Fecha: 2026-11-11 (America/Lima).

**VERIFICADO EN CÓDIGO:**

- Fuente única de 30 modelos en `lib/garment-models.ts`: Camisas 5, Blusas 7, Pantalones de dama 6, Pantalones de caballero 6 y Casacas 6. Las páginas editoriales usan esos mismos datos, sin copias manuales. Se preservan las canónicas y los contenidos aprobados de las primeras cuatro familias.
- `Catalog.tsx` muestra fotografías definitivas, nombres genéricos, descripción, enlace a la familia/ancla de modelo y consulta contextual. Todas muestra 30; cada categoría filtra su propio conjunto y anuncia su conteo. Polos, Chalecos y Sacos muestran preparación explícita y consulta, sin fotos heredadas.
- `/uniformes` presenta introducción, catálogo, requerimientos completos, Educación/Retail y contacto final. Se retiran los atajos a clientes y las asociaciones de casos desde tarjetas genéricas. Los cuatro casos y sus datos no cambian; los borradores siguen excluidos por `publishedCases`.
- Casacas separa nombre genérico, características observables y aplicación comercial. Se eliminan atribuciones de clientes del contenido visible, alt y textos SEO. Los identificadores de los archivos originales y los logotipos dentro de las fotografías se conservan; no equivalen a texto comercial nuevo ni a casos nuevos.
- Header, Hero, carruseles, eventos de conversión, formularios y API permanecen sin cambios. En Home se corrigen solo los dos destinos heredados de pantalones. Se elimina el `main` anidado de las cinco páginas editoriales afectadas, conservando el contenedor `main` global y la composición visual.
- Sitemap revisado: las cinco familias y los cuatro casos ya estaban incluidos; solo sectores públicos. No se borran rutas, añaden redirecciones ni cambia la configuración de indexación de Preview.

**VALIDACIÓN LOCAL DEL HITO:** build correcto (136 páginas estáticas), TypeScript y lint sin errores; ocho pruebas con transportes simulados, incluidas las seis anteriores y dos controles de catálogo/copy/contexto. Comparación con la base: los 24 modelos anteriores preservan todos sus datos normalizados y las 30 imágenes coinciden con sus originales versionados. Revisión Chromium a 1440, 768, 390 y 320 px: recorrido, filtros, teclado, tacto, fotografías completas, enlaces de familia, sectores/casos, metadatos, landmarks afectados y guarda del formulario sin envío. Las pruebas de navegación se registran al cerrar el hito; no constituyen pruebas de correo/captcha real ni CWV de campo.

**PENDIENTE DE VALIDACIÓN REMOTA:** estado y contenido del despliegue automático asociado al commit final. Los accesos previos a Vercel devolvieron un bloqueo de proxy 403, que no demuestra fallo del sitio. El informe de entrega identifica el SHA, los checks y los enlaces observados, sin afirmar disponibilidad remota sin comprobarla. No hay despliegue manual, PR, merge a main ni cambios de configuración de Vercel. La aprobación visual final corresponde al propietario.

## 17. Hito — Blog editorial y rutas canónicas

Base de esta intervención: `c81d52c2f73612cf08554692e47cc3ed4a85db67`, en `redesign-2027-home`. Fecha editorial: 2026-11-12, America/Lima. El catálogo de Uniformes de la base ya contiene 45 modelos; este hito no lo modifica.

**VERIFICADO EN CÓDIGO Y LOCALMENTE:** se conservan los 53 slugs y canonical raíz (`/<slug>`). Los alias `/blog/<slug>` y las variantes con barra final responden 308 directo. La última regla de `next.config.ts` conserva la normalización de barra anterior para otras páginas. Desconocidos sin equivalente responden 404; no se envían al Home. Portada y cinco categorías paginadas, plantilla de lectura, índice, relacionados y CTA utilizan la identidad editorial existente. Imágenes, taxonomía, rutas y contenido seguro se centralizan en `lib/blog/` y `components/blog/`.

Solo los 18 artículos autorizados se revisaron editorialmente. Sus revisiones reales se registran con `updatedAt: 2026-11-12`; no se inventan fechas de publicación ni personas autoras. Los 35 restantes se conservan íntegros y se protegen con hashes en `tests/fixtures/blog-preserved-35.json`. La normalización de sus enlaces ocurre al representarlos, sin modificar sus textos guardados. Todo cambio editorial futuro requiere el alcance autorizado del propietario.

El recorrido HTTP local valida las 53 publicaciones, 159 variantes directas, 75 destinos internos, 197 fragmentos y 106 imágenes, sin fallos. Pasaron build, TypeScript, lint y 13 pruebas. La revisión responsive se hizo a 1440, 768, 390 y 320 px; axe-core no detectó infracciones en 20 muestras del contenido principal. Lighthouse móvil en dos muestras obtuvo rendimiento 92/94 y SEO/accesibilidad 100/100; CLS 0, con LCP aproximado 3,3/3,0 s. Son mediciones de laboratorio, no validación de CWV de campo ni recuperación demostrada del posicionamiento.

**PENDIENTE DE EVIDENCIA EXTERNA:** faltan inventario/exportación completos de WordPress, URLs concretas de Search Console, respuestas reales de variantes del dominio y verificación vigente de fuentes normativas. Los accesos al origen, fuentes oficiales y Vercel están sujetos al bloqueo 403 del proxy del entorno; esto no prueba fallos ni compromiso del sitio. No se declara resuelta toda la historia de WordPress ni recuperado el ranking. Inventario, tabla de redirects, lista exacta de los 18, resultados y límites: [informe del Blog](blog-2027/README.md).

## 18. Consolidación editorial parcial — 13 de noviembre de 2026

Base: `e3f59e0e608597acaa65685917721e1dfae7467f`, rama `redesign-2027-home`. La nueva instrucción del propietario sustituye la selección editorial del hito 17: aquella selección **no prueba aprobación de sus reescrituras**. Se recuperan 17 originales anteriores a esas revisiones; junto a los 35 preservados, 52 registros coinciden con la fuente histórica `c81d52c2f73612cf08554692e47cc3ed4a85db67`. Solo se actualiza el artículo Guardapolvo con el enfoque explícitamente indicado, conservando `/el-uniforme-de-farmacia`.

Faltan las versiones finales exactas de siete artículos, las fechas originales de los 53 y el archivo descargable de la fotografía del Guardapolvo. No se inventan. La secuencia histórica importada sustituye el orden alfabético; no se certifica como cronología por fechas desconocidas. El modelo Guardapolvo y su enlace de Prendas siguen pendientes de la fotografía. El catálogo conserva 45 modelos. Se muestran los seis segmentos empresariales, sin inventar casos; los cuatro existentes permanecen publicados y los borradores excluidos. Hero, fotografías, familias existentes y SizeSet se conservan.

Inventario completo, límites, cambios y pruebas: [consolidación de noviembre](consolidacion-2026-11-13/README.md). Ningún Preview ni check de comentarios constituye por sí mismo aprobación comercial, validación de servicios externos o permiso para producción.

## 19. Guardapolvo y carrusel Home — 17 de noviembre de 2026

Base: `9052ebc29dc09980ab0e4b8ededd3a957894465b`, rama exclusiva `redesign-2027-home`. El ZIP definitivo `cotton-country-imagenes-2027.zip` resuelve la falta de fotografías del hito anterior: contiene `guardapolvo-cotton-country.png` y `chaleco-azul-cotton-country.png`, ambos sRGB de 1024 × 1536, sin transparencia. Se conservan los originales fuera del conjunto versionado y se incorporan copias WebP calidad 95, sin recorte, cambio de resolución ni retoque: `/prendas/guardapolvo-cotton-country.webp` (171252 bytes) y `/prendas/chaleco-azul-cotton-country.webp` (202488 bytes).

**IMPLEMENTADO:** Guardapolvo se incorpora como un único modelo al catálogo existente, con fabricación bajo pedido y especificaciones según proyecto. Total: 46 modelos; los 45 anteriores conservan íntegros sus registros. Su filtro/ancla es `/uniformes?categoria=guardapolvos#guardapolvos-01`, sin página editorial nueva. El artículo `/el-uniforme-de-farmacia` conserva slug, título y contenido; su único cambio es el enlace del cierre hacia esa tarjeta. Los otros 52 artículos no cambian.

El carrusel aprovecha los ajustes locales conservados de `Basics.tsx` y `home.module.css`: ocho fotografías distintas, dos grupos de cuatro y exactamente dos indicadores. En escritorio se ven cuatro prendas y el avance automático cambia de grupo; en tablet se ven dos y en móvil una, con acceso por desplazamiento y teclado a las ocho. El chaleco azul sustituye exclusivamente la casaca acolchada del Home y enlaza a `/uniformes/chalecos`; no se añade como otro modelo al catálogo. No cambian Hero, otras secciones del Home ni las tarjetas. El ancla del Guardapolvo reserva 100 px para la cabecera fija.

**VERIFICACIÓN LOCAL:** build de producción, TypeScript, lint, 16 pruebas y `git diff --check` satisfactorios. Chromium: carrusel a 1440, 1280, 1024, 768, 390 y 320 px; dos puntos, grupos, acceso a ocho prendas, enlaces HTTP 200, imágenes decodificadas, avance automático y pausa por hover. Guardapolvo a 1440, 768, 390 y 320 px: 46 tarjetas en Todas y una en su filtro, dimensiones de marco iguales a las tarjetas previas, foto completa, enlace desde el artículo, consulta contextual y canonical de Uniformes correctos. Ambos WebP responden 200 con tipo `image/webp`; sin desbordamientos ni errores de JavaScript en las muestras. El estado de Vercel debe contrastarse con el nuevo commit; las pruebas locales no certifican disponibilidad remota. No se modifica main ni se realiza despliegue manual.


## 20. Publicación de sectores — corrección del 17 de noviembre de 2026

La aclaración del propietario sustituye la visibilidad de seis segmentos del hito 18: solo Educación y Retail deben estar públicos, con ISIL, Columbia, Decor Center y Avinka. Salud, Agroindustria, Seguridad y HORECA quedan sin publicar hasta contar con información y aprobación. Sus registros se conservan como preparación interna, excluidos de Uniformes y del sitemap; las rutas sectoriales no públicas responden 404. No se alteran los casos aprobados, las prendas, el carrusel ni el Guardapolvo.
