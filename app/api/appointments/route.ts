import { NextResponse } from "next/server";
import { serviceClient } from "@/lib/server-db";
import { SLOT_TIMES, isDateOpenForBooking } from "@/lib/booking";
import { bookingSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

// Horarios disponibles para una fecha. Solo devuelve hora y disponibilidad, nunca datos de clientes.
export async function GET(req: Request) {
  const date = new URL(req.url).searchParams.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Fecha inválida." }, { status: 400 });
  }
  if (!isDateOpenForBooking(date)) return NextResponse.json({ slots: [] });

  try {
    const { data, error } = await serviceClient()
      .from("appointments")
      .select("start_time")
      .eq("appointment_date", date)
      .neq("status", "cancelada");
    if (error) throw error;
    const taken = new Set((data ?? []).map((row) => String(row.start_time).slice(0, 5)));
    return NextResponse.json({
      slots: SLOT_TIMES.map((time) => ({ time, available: !taken.has(time) })),
    });
  } catch {
    return NextResponse.json(
      { error: "No pudimos cargar los horarios. Intenta de nuevo." },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Revisa los datos del formulario." },
      { status: 400 },
    );
  }
  const data = parsed.data;
  if (!SLOT_TIMES.includes(data.time) || !isDateOpenForBooking(data.date)) {
    return NextResponse.json({ error: "Ese horario no está disponible." }, { status: 400 });
  }

  try {
    const { error } = await serviceClient()
      .from("appointments")
      .insert({
        service_id: data.serviceId,
        client_name: data.name,
        client_phone: data.phone,
        client_email: data.email || null,
        appointment_date: data.date,
        start_time: data.time,
        notes: data.notes || null,
      });
    if (error) {
      // 23505 = índice único: el horario ya fue tomado
      if (error.code === "23505") {
        return NextResponse.json({ error: "Ese horario acaba de reservarse. Elige otro." }, { status: 409 });
      }
      throw error;
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "No pudimos registrar tu cita. Intenta de nuevo o escríbenos por WhatsApp." },
      { status: 500 },
    );
  }
}
