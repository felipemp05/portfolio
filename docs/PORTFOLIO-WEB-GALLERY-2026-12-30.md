# Galería de proyectos web · 30 de diciembre de 2026

## Alcance
Inserta una selección de tres proyectos en el bloque "Sistemas web" existente de `/lab` y `/en/lab`. No se añade otra sección al portafolio profesional. La bandeja de solicitudes original sigue funcionando como ejercicio independiente, no se presenta como una parte real de ACS.

| Trabajo | Enlace | Alcance mostrado |
| --- | --- | --- |
| ACS Multiservicios | [Sitio](https://acsmultiservicios.com) | Web corporativa de demostración, servicios y propuesta de intranet. Sin credenciales ni enlace directo al formulario de acceso. |
| Essencia Natural Care | [Sitio](https://essencianat.com) | Presentación de marca de cuidado personal, catálogo visual y sección de contacto. Sin afirmaciones de eficacia cosmética o sanitaria, registro, inventario ni ventas. |
| Bioruta | [Móvil](https://www.felipemp.dev/demobioruta) / [Web](https://www.felipemp.dev/demobioruta-web) | MVP temporal con nombre provisional, solicitudes, puntos y canjes, tres perfiles ficticios; versiones sin intercambio de datos. |

La comprobación del 30 dic mediante GET devolvió HTTP 200 en los cuatro destinos. ACS redirige a `/publica/index.html` (noindex) y su página de acceso pública es una demostración; no se inició sesión. Las dos rutas de Bioruta devuelven noindex/nofollow/noarchive. Sus enlaces de portfolio y el de ACS son nofollow; ello no impide a visitantes abrirlos. No se enlaza ningún repositorio privado, no se publican credenciales y no se presenta a Bioruta como servicio activo. Las demos son públicas de cara a quien tenga o encuentre los enlaces; noindex no es una restricción de acceso. No se enviaron formularios.

## Retirar Bioruta cuando termine la validación
1. Cambiar **solo** `INCLUDE_BIORUTA_TEMPORARY` a `false` en `lib/web-projects.mjs`. El filtrado afecta ambos idiomas y no elimina las tarjetas de ACS/Essencia ni el simulador de soporte.
2. Si Felipe pide retirar también los enlaces temporales, quitar exclusivamente `public/demobioruta/`, `public/demobioruta-web/` y sus redirecciones/cabeceras acotadas en `next.config.mjs`. Hacerlo en la misma publicación para no dejar enlaces rotos. Mantener intacto el repo Bioruta original, APK/HTML independientes y resto del portfolio.
3. Ejecutar `pnpm verify` y verificar HTTP de `/`, `/en`, `/lab`, `/en/lab`. Comprobar que la galería ya no muestra Bioruta y que los dos enlaces/índices directos ya no sirven esos demos si se retiraron las rutas. No limpiar globalmente datos locales del dominio ni intentar eliminar un acceso directo del teléfono de otra persona. No se calendarizó retirada arbitraria.
4. El sitemap conserva las cuatro URL originales; nunca enumera los demos ni los sitios externos. 

Quitar las rutas o una tarjeta de la versión publicada no elimina copias descargadas ni versiones históricas de Git; por eso solo se publicaron demos con información ficticia.

## Verificación
Base exacta `1e931fb5d508792278aee0b8be07fbfab0602b03`.
- `pnpm verify`: lint, TypeScript, **21/21 tests**, build Next.js 16.5.3 aprobados.
- HTTP local de producción: 10 rutas 200, incluyendo los cuatro idiomas/secciones, API de contacto GET (sin secretos, estado false esperado), robots/sitemap y Bioruta móvil/web/manifest. Bioruta comparada byte por byte, noindex intacto. Ningún envío de correo.
- Chromium real 152 + Playwright: **170 comprobaciones** a 320×740, 390×844, 768×1000 y 1440×950, ambas lenguas. Tarjetas, cuatro URL y atributos de enlaces, estado temporal, botones de 44 px, ausencia de overflow, errores JS o peticiones externas inesperadas, bandeja anterior interactiva, simulador TI/PC Health/asistente presentes, rutas profesionales sin la galería. Los dos enlaces Bioruta abrieron sus rutas correctas en pestañas nuevas locales. Capturas reales escritorio y móvil revisadas visualmente. No prueba en dispositivo iPhone/Android físico.
- Sin nuevas dependencias, imágenes pesadas ni llamadas de red; diseño basado en CSS e iconos existentes. Sin cambios en contacto, demo Bioruta, simulador TI, sitemap, CV, portafolio profesional o configuración de Next.

Para repetir: `pnpm install --frozen-lockfile && pnpm verify`; luego `pnpm start --hostname 127.0.0.1 --port 41746`. El harness opcional `node scripts/qa-web-gallery.mjs` requiere Playwright/Chromium del entorno QA (no dependencias de runtime) y admite `PLAYWRIGHT_MODULE`, `CHROMIUM_EXECUTABLE`, `PORTFOLIO_QA_URL`, `QA_ARTIFACT_DIR`. No se necesitan claves ni acceso a sistemas externos.
