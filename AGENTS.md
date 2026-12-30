# Continuidad técnica del portfolio

Este repositorio público contiene un único proyecto Next.js, independiente de las implementaciones que ilustra. El estado de referencia al 30 de diciembre de 2026 es main `1d04e9ec881651bf76981adafecc3cc32e29588b`. Esta rama es exclusivamente documentación de continuidad, no una versión del sitio.

## Fuentes y flujos

Lee [README.md](README.md), [package.json](package.json), `app/`, `lib/` y `tests/`. No inferir comportamiento desde capturas o texto del portfolio: validar las rutas reales y el código disponible.

- Profesional en `/` y `/en`; laboratorio de experiencias ilustrativas en `/lab` y `/en/lab`. Mantener ambas experiencias y contenido bilingüe al realizar cualquier cambio. Los paneles del laboratorio deben indicar honestamente cuando una interacción es simulada.
- Mantener paleta de base azul oscuro, contraste legible y diseños responsive. Evitar alterar proyectos y enlaces de otras aplicaciones al cambiar el sitio. No duplicar información del CV ni revelar datos personales de contacto, referencias, ubicaciones privadas, clientes o repositorios no públicos.
- Los PDF públicos `/cv-publico.pdf` y `/resume-public.pdf` contienen información profesional resumida; verificar que cualquier nueva versión no publique contactos privados, referencias ni metadatos innecesarios.
- Formulario de contacto: `app/api/contact/route.ts`, `lib/contact.mjs`, configuración servidor en [.env.example](.env.example). El GET solo informa disponibilidad, sin devolver secretos. POST requiere origen válido, valida cuerpo y reporta éxito solo con ID aceptado por el proveedor. El guard local de frecuencia por proceso no equivale a rate limit distribuido. Si no hay configuración, debe seguir disponible la alternativa pública de contacto. Nunca enviar correos de prueba sin consentimiento del propietario ni configurar destinatarios en código cliente.

## Desarrollo y verificación

Usar Node 24 y pnpm 11.25.0, según package.json. Mantener un lockfile, no actualizar dependencias indiscriminadamente. No comprometer `.env.local` ni valores `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` en el repositorio. Para cambios de código, desde la raíz verificar:

```sh
corepack enable
corepack prepare pnpm@11.25.0 --activate
pnpm install --frozen-lockfile
pnpm verify
pnpm dev
```

`pnpm verify` ejecuta lint, tipos, tests y build. Probar manualmente las cuatro rutas bilingües, PDF, menú/teclado, móvil, y el comportamiento del contacto en modo disponible/no disponible sin generar envíos reales. Para revisar producción usar comprobaciones de solo lectura; no promover ni modificar hosting sin aprobación. Esta actualización documental no ejecutó nuevamente la suite ni hizo envío de correo.

Trabajar en una rama de revisión, registrar archivos y comprobaciones realizadas, dejar explícitos los pendientes. No hacer merge ni promoción a producción de forma automática; no divulgar ningún dato privado o secreto en issues, logs, previews ni ramas públicas. Las demos del laboratorio no sustituyen documentación de proyectos privados ni deben incorporar códigos, recursos o marcas sin permiso.
