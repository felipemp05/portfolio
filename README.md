# Felipe Muñoz · Portfolio
Dos experiencias bilingües en un solo repositorio Next.js.

- `/` y `/en`: portafolio profesional para reclutamiento.
- `/lab` y `/en/lab`: laboratorio de proyectos, con experimentos ilustrativos interactivos.
- `/cv-publico.pdf` y `/resume-public.pdf`: CV resumido en español e inglés sin datos personales de contacto ni referencias.

## Desarrollo
Node.js 24, pnpm 11.25.0, Next.js 16.5.3 y React 19.3.1. Un único lockfile; las resoluciones de seguridad transitivas están fijadas en pnpm-workspace.yaml.

```sh
corepack enable
corepack prepare pnpm@11.25.0 --activate
pnpm install --frozen-lockfile
pnpm verify
pnpm dev
```

### Contacto
El formulario se habilita solo cuando están configuradas las variables privadas del servidor. Sin ellas, se muestra una alternativa real (perfil público de GitHub), sin confirmaciones de envío falsas. No se expone un destinatario en código cliente ni en el CV. Copiar `.env.example` a `.env.local` y completar en el entorno local o Vercel, nunca subir secretos. Se necesita cuenta de correo transaccional Resend y remitente de dominio autorizado; verificar envío con consentimiento del titular antes del lanzamiento. No se utilizan datos reales de clientes en demos. El rate limit local es una protección base, no sustituye un limitador distribuido de producción.

## Gestión de cambios
Rama de revisión separada. Evitar merge o promoción a producción sin validar ambas experiencias y obtener aprobación. 
