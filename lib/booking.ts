// Utilidades compartidas por cliente y servidor (sin secretos aquí)
export const SLOT_TIMES = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

export const TIMEZONE = "America/Lima";

export function todayLima(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function isDateOpenForBooking(date: string): boolean {
  return date >= todayLima();
}

export function whatsappLink(message = "Hola, quisiera información sobre una cita en MeowGlam."): string | null {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
