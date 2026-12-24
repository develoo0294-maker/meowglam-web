"use client";

import { useEffect, useState } from "react";
import type { Service } from "@/lib/data";
import { todayLima, whatsappLink } from "@/lib/booking";

type Slot = { time: string; available: boolean };

const field =
  "w-full min-h-[44px] rounded-2xl border-2 border-line bg-white px-4 py-2 text-base text-ink placeholder:text-taupe focus:border-oxblood focus:outline-none";

export default function BookingForm({ services }: { services: Service[] }) {
  const [serviceId, setServiceId] = useState(services[0]?.id ?? "");
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");
  const minDate = todayLima();
  const wa = whatsappLink();

  useEffect(() => {
    if (!date) return;
    let cancelled = false;
    setSlots(null);
    setTime("");
    fetch(`/api/appointments?date=${date}`)
      .then((r) => r.json())
      .then((j) => {
        if (cancelled) return;
        setSlots(j.slots ?? []);
        if (j.error) setMessage(j.error);
      })
      .catch(() => {
        if (!cancelled) {
          setSlots([]);
          setMessage("No pudimos cargar los horarios. Intenta de nuevo.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [date]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setMessage("");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceId, date, time, name, phone, email, notes }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setState("ok");
        setMessage("Recibimos tu solicitud. Te escribiremos para confirmar tu cita.");
        return;
      }
      setState("error");
      setMessage(json.error ?? "No pudimos registrar tu cita. Intenta de nuevo.");
    } catch {
      setState("error");
      setMessage("Sin conexión. Revisa tu internet e intenta de nuevo.");
    }
  }

  if (state === "ok") {
    return (
      <div role="status" className="tab-in rounded-[2rem] bg-crema p-8">
        <p className="font-display text-3xl">Solicitud enviada</p>
        <p className="mt-3 max-w-prose text-taupe">{message}</p>
      </div>
    );
  }

  const ready = Boolean(serviceId && date && time && name && phone) && state !== "sending";

  return (
    <form onSubmit={submit} className="grid gap-10 rounded-[2rem] bg-pastel/30 p-5 md:grid-cols-12 md:p-8" noValidate>
      <div className="grid gap-8 md:col-span-6">
        <label className="grid gap-1 text-sm">
          Servicio
          <select className={field} value={serviceId} onChange={(e) => setServiceId(e.target.value)} required>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm">
          Fecha
          <input type="date" className={field} min={minDate} value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>

        <fieldset>
          <legend className="text-sm">Horario disponible</legend>
          {!date && <p className="mt-3 text-sm text-taupe">Elige una fecha para ver los horarios.</p>}
          {date && slots === null && <p className="mt-3 text-sm text-taupe">Cargando horarios…</p>}
          {slots && slots.length === 0 && (
            <p className="mt-3 text-sm text-taupe">No hay horarios para este día. Elige otra fecha.</p>
          )}
          {slots && slots.length > 0 && (
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {slots.map((s) => (
                <button
                  key={s.time}
                  type="button"
                  disabled={!s.available}
                  aria-pressed={time === s.time}
                  onClick={() => setTime(s.time)}
                  className={`min-h-[44px] rounded-full border-2 bg-white text-sm transition-colors ${
                    time === s.time
                      ? "border-ink !bg-ink text-paper"
                      : s.available
                        ? "border-line hover:border-ink"
                        : "border-line text-taupe line-through opacity-60"
                  }`}
                >
                  {s.time}
                </button>
              ))}
            </div>
          )}
        </fieldset>
      </div>

      <div className="grid gap-8 md:col-span-5 md:col-start-8">
        <label className="grid gap-1 text-sm">
          Nombre
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
        </label>
        <label className="grid gap-1 text-sm">
          Teléfono o WhatsApp
          <input type="tel" inputMode="tel" className={field} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" required />
        </label>
        <label className="grid gap-1 text-sm">
          Correo (opcional)
          <input type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </label>
        <label className="grid gap-1 text-sm">
          Notas (opcional)
          <textarea rows={3} className={field} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={300} />
        </label>

        {message && (
          <p role="alert" className="text-sm text-oxblood">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={!ready}
          className="gummy min-h-[52px] rounded-full bg-neon px-7 font-semibold text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          {state === "sending" ? "Enviando…" : "Solicitar cita"}
        </button>

        <p className="text-xs text-taupe">
          Tu cita queda pendiente hasta que la confirmemos.
        </p>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-sm underline underline-offset-4">
            ¿Prefieres escribirnos por WhatsApp?
          </a>
        )}
      </div>
    </form>
  );
}
