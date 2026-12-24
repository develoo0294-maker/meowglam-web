import { z } from "zod";

export const bookingSchema = z.object({
  serviceId: z.string().uuid("Elige un servicio."),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Elige una fecha."),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Elige un horario."),
  name: z.string().trim().min(2, "Escribe tu nombre.").max(80),
  phone: z.string().trim().regex(/^\+?[0-9 ]{7,20}$/, "Revisa tu número de teléfono."),
  email: z.string().trim().email("Revisa tu correo.").max(120).optional().or(z.literal("")),
  notes: z.string().trim().max(300, "Máximo 300 caracteres.").optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;
