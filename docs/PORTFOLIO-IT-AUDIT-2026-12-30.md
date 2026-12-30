# Simulador de soporte TI y auditoría del portfolio — 2026-12-30

## Entrega
Proyecto nuevo y bilingüe (ES/EN) en /lab e /en/lab, ancla #it-support. Los casos NET-014, IAM-027 y APP-041 contienen datos sintéticos y flujo de cuatro etapas: triaje, evidencias, decisión y seguimiento. No hay tráfico de red, ejecución de comandos, credenciales ni servicios externos. El caso de conectividad puede terminar **resuelto/verificado**; los otros dos quedan **pendiente de autorización** o **escalado/abierto**, no falsamente resueltos. El usuario puede reiniciar o elegir otro caso. Enlace desde la sección de soporte profesional sin tocar experiencia laboral ni CV.

## Auditoría y cambios verificados
Se midió la producción pública el 30 dic 2026 (solamente GET). Base exacta de código: e96eccbf1e8f4fa06e2b2ad1135ddcc0549b03c9.
| Métrica observable | Producción antes | Build local candidato |
| --- | --- | --- |
| /, /en, /lab, /en/lab | 4 HTTP 200 | 4 HTTP 200 |
| Open Graph title | Un título genérico inglés en las cuatro rutas | Título localizado/específico, coherente con title, descripción, URL y locale |
| Sitemap y robots | 404 / 404 | 200 / 200; cuatro canónicas y alternates |
| Navegación del laboratorio | Sin salto de navegación | Salto por teclado, enlace desde perfil y controles enfocados |
| Fuentes | 5 TTF, 299.440 B en disco | 5 WOFF2, 111.828 B, TTF como fallback |
| Transferencia fuentes | 147.330 B declarados con Accept-Encoding: gzip | 111.828 B servidos en build local |
| HTML gzip en /lab (ES/EN) | 7.862 / 7.627 B | 9.572 / 9.318 B, contenido adicional esperado |

Reducción en archivos de las cinco fuentes: 187.612 B (62,65%). Comparación orientativa de transferencia por gzip: 35.502 B menos (24,1%). Son mediciones de bytes de assets, **no LCP, Lighthouse, Core Web Vitals, SEO ranking ni velocidad de red garantizada**. WOFF2 generado mediante el formato Brotli de FontTools/Node a partir de las fuentes ya incluidas; se cotejaron cmap, orden de glifos y métricas hmtx; se conservan fuentes TTF/licencias OFL originales. Sin nuevas dependencias de aplicación.

## Comprobaciones
- `pnpm verify`: lint, TypeScript, 18/18 tests Node, Next 16.5.3 build completado. Pruebas nuevas de gating, transiciones inválidas, igualdad bilingüe, no falso cierre, sitemap y fuentes.
- El build de producción corrió localmente. GET HTTP 200, metadatos localizados, robots/sitemap, cinco WOFF2 de contenido exacto; CVs ES/EN, archivo PC Health, API GET y las dos demos Bioruta intactas (bytes exactos y cabecera noindex). GET de contacto en local sin secretos responde available=false como corresponde; producción antes del cambio respondía available=true. Ningún envío de correo.
- Chromium real 152, Playwright: **384 comprobaciones** en 320×740, 390×844, 768×1000 y 1440×950, ES/EN. Se navegó por las cuatro rutas, comprobó el skip y foco de teclado, se recorrieron los tres casos con decisiones erróneas/correctas, validación de evidencias y resultado, se comprobó ausencia de desbordamiento, altura de botones nuevos ≥44px, cero errores JS y cero peticiones externas. Capturas de los tres estados revisadas visualmente. Es renderizado Chromium, no dispositivo iPhone/Android ni auditoría exhaustiva WCAG.
- `public/demobioruta/`, `public/demobioruta-web/`, `next.config.mjs`, contacto, CV y datos privados no cambian. Sitemap no lista las demos; robots permite que rastreadores vean su noindex. El estado de cada demo se conserva.

Para repetir: `pnpm install --frozen-lockfile && pnpm verify`. Iniciar `pnpm start --hostname 127.0.0.1 --port 41739`. El harness opcional `node scripts/qa-incident-browser.mjs` requiere Playwright/Chromium instalados en el entorno de pruebas (no dependencias de producción); admite `PLAYWRIGHT_MODULE` (ruta del módulo instalado externamente), `CHROMIUM_EXECUTABLE`, `PORTFOLIO_QA_URL` y `QA_ARTIFACT_DIR` (capturas opcionales). No requiere cuenta, claves ni tocar producción. 
