# MeowGlam — web de uñas y cejas

Next.js (App Router) + TypeScript + Tailwind + Supabase. Atención solo con cita previa.

## Puesta en marcha

1. `npm install`
2. Copia `.env.example` a `.env.local` y llena las variables.
3. En Supabase, abre el SQL Editor y ejecuta `supabase/migrations/0001_init.sql`.
4. En Supabase Auth, crea tu usuario administradora (correo y contraseña) y luego ejecuta el `insert into admins` del final del archivo SQL.
5. `npm run dev` y abre http://localhost:3000

## Rutas

- `/` sitio público: servicios, galería, reservas, preguntas y contacto.
- `/admin` panel de citas (requiere inicio de sesión de administradora).
- `/admin-fotos.html` herramienta para subir fotos del portafolio (ej. guardadas de WhatsApp). Antes de usarla, pon `SUPABASE_URL` y `SUPABASE_ANON_KEY` al inicio del archivo.

## Pendientes de datos

- Servicios, duraciones y precios (ahora son placeholders en la base).
- Horarios de atención: `SLOT_TIMES` en `lib/booking.ts` (ahora 10:00 a 18:00, cada hora).
- Número de WhatsApp: `NEXT_PUBLIC_WHATSAPP_NUMBER`. Si está vacío, el botón aparece como pendiente.
- Dirección: `NEXT_PUBLIC_STUDIO_ADDRESS`. Si está vacía, la web dice que se comparte al confirmar la cita.
- Políticas de cancelación en la sección de preguntas (texto por confirmar).

## Limitaciones conocidas

- Cada cita ocupa una hora de inicio exacta; no se calculan solapes por duración del servicio.
- No hay limitación de intentos (rate limit) en la API de reservas; conviene añadirla antes de publicar.
- Al eliminar una foto desde la herramienta, se borra el registro de la galería pero el archivo queda en Storage.

## Despliegue

- GitHub: sube el repo (por ejemplo `meowglam-web`), sin `.env.local`.
- Vercel: importa el repo, agrega las variables de `.env.example` y despliega.
- Checklist: build sin errores, RLS activo, prueba de reserva duplicada, login de admin, revisión en 360, 375, 430, 768, 1024 y 1440 px, y `prefers-reduced-motion`.
