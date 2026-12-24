# Meow Glam: web de uñas y cejas

Sitio de **Meow Glam**, un homestudio de uñas y cejas en Ventanilla (Perú). Las clientas ven servicios y trabajos y piden una cita en línea. La administradora gestiona las citas y sube fotos. Atención solo con cita previa.

## Enlaces

| Qué | Enlace |
|---|---|
| Página web | https://meowglam-web.vercel.app |
| Panel de citas (con clave) | https://meowglam-web.vercel.app/admin |
| Subir fotos (con clave) | https://meowglam-web.vercel.app/admin-fotos.html |
| Repositorio | https://github.com/develoo0294-maker/meowglam-web |
| Instagram | https://www.instagram.com/meowglam.co/ |

## Resumen técnico

- Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS 3, Zod.
- Supabase: base de datos, inicio de sesión y fotos (Storage).
- Vercel: despliegue en producción desde la rama `main`.
- Idioma de la interfaz: español. Zona horaria: `America/Lima`.

## Mapa del código

| Ruta | Para qué sirve |
|---|---|
| `app/page.tsx` | Página principal, preguntas frecuentes y contacto |
| `app/layout.tsx` | Título, ícono y fuentes |
| `app/globals.css` | Estilos y animaciones |
| `app/admin/page.tsx` | Panel de citas |
| `app/api/appointments/route.ts` | `GET` horarios libres, `POST` nueva cita |
| `components/` | `Hero`, `Services`, `Gallery`, `BookingForm`, `RevealObserver` (animación al bajar) |
| `lib/booking.ts` | Horarios (`SLOT_TIMES`) y enlace de WhatsApp |
| `lib/data.ts` | Lee servicios y galería; tiene datos de respaldo |
| `lib/validation.ts` | Reglas del formulario |
| `lib/server-db.ts` | Conexión con clave secreta (solo servidor) |
| `lib/supabase-browser.ts` | Conexión desde el navegador |
| `public/` | Logo, imágenes y `admin-fotos.html` |
| `supabase/migrations/0001_init.sql` | Tablas, permisos (RLS) y bucket `portfolio` |
| `tailwind.config.ts` | Colores y fuentes |

## Cómo funciona

1. El formulario pide los horarios de una fecha a `/api/appointments`.
2. La API valida los datos y guarda la cita como `pendiente`.
3. La base impide dos citas activas en la misma fecha y hora.
4. La administradora cambia el estado: `pendiente`, `confirmada`, `completada` o `cancelada`.

Tablas: `services`, `appointments`, `gallery_items`, `admins`.

## Instalación

1. `npm install`
2. Copia `.env.example` a `.env.local` y llena las variables.
3. Ejecuta `supabase/migrations/0001_init.sql` en el SQL Editor de Supabase.
4. Crea la usuaria en Supabase Auth y ejecuta el `insert into admins` del final del SQL.
5. `npm run dev` y abre http://localhost:3000

Para `admin-fotos.html`, pon `SUPABASE_URL` y `SUPABASE_ANON_KEY` al inicio del archivo.

## Reglas para quien modifique el código (personas o IA)

- `SUPABASE_SERVICE_ROLE_KEY` es secreta: solo en el servidor, nunca con `NEXT_PUBLIC_` ni en el repositorio.
- No des acceso público a la tabla `appointments`: tiene datos de clientas.
- Marca: estética Y2K kawaii. Rosa `#FF2A85`, chicle `#FF73A1`, pastel `#FFB8D1`, mandarina `#FFA52C`, crema `#FFF0C2`, perla `#FFF5F8`. Títulos en Cherry Bomb One y texto en Figtree.
- Respeta `prefers-reduced-motion` y revisa la vista en celular.
- Antes de publicar, ejecuta `npm run build`.

## Pendientes

- Servicios, duraciones y precios reales (hay datos de ejemplo).
- Confirmar horarios de atención (hoy 10:00 a 18:00, cada hora).
- Confirmar `NEXT_PUBLIC_WHATSAPP_NUMBER` y `NEXT_PUBLIC_STUDIO_ADDRESS`.
- Definir la política de cancelación.
- Limitar intentos en la API de reservas.
- El cálculo de horarios no considera la duración del servicio.
- Al borrar una foto, el archivo queda en Storage.
