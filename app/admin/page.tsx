"use client";

import { useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase-browser";

type Row = {
  id: string;
  client_name: string;
  client_phone: string;
  appointment_date: string;
  start_time: string;
  status: string;
  services: { name: string } | null;
};

const STATUSES = ["pendiente", "confirmada", "completada", "cancelada"] as const;

export default function AdminPage() {
  const [ready, setReady] = useState(false);
  const [logged, setLogged] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [message, setMessage] = useState("");

  async function loadRows() {
    const { data, error } = await browserClient()
      .from("appointments")
      .select("id,client_name,client_phone,appointment_date,start_time,status,services(name)")
      .order("appointment_date", { ascending: true })
      .order("start_time", { ascending: true });
    if (error) {
      setMessage(`No se pudieron cargar las citas: ${error.message}`);
      return;
    }
    setRows((data ?? []) as unknown as Row[]);
  }

  useEffect(() => {
    try {
      browserClient()
        .auth.getSession()
        .then(({ data }) => {
          setLogged(Boolean(data.session));
          setReady(true);
          if (data.session) loadRows();
        });
    } catch {
      setMessage("Falta configurar Supabase.");
      setReady(true);
    }
  }, []);

  async function signIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    const { error } = await browserClient().auth.signInWithPassword({ email, password });
    if (error) {
      setMessage("Correo o contraseña incorrectos.");
      return;
    }
    setLogged(true);
    loadRows();
  }

  async function signOut() {
    await browserClient().auth.signOut();
    setLogged(false);
    setRows([]);
  }

  async function changeStatus(id: string, status: string) {
    const { error } = await browserClient().from("appointments").update({ status }).eq("id", id);
    if (error) {
      setMessage(`No se pudo actualizar: ${error.message}`);
      return;
    }
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  if (!ready) return <p className="p-6 text-taupe">Cargando…</p>;

  if (!logged) {
    return (
      <main className="mx-auto max-w-sm px-5 py-16">
        <h1 className="font-display text-4xl">Acceso</h1>
        <form onSubmit={signIn} className="mt-8 grid gap-6">
          <label className="grid gap-1 text-sm">
            Correo
            <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="min-h-[44px] border-b border-line bg-transparent text-base" required />
          </label>
          <label className="grid gap-1 text-sm">
            Contraseña
            <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="min-h-[44px] border-b border-line bg-transparent text-base" required />
          </label>
          <button type="submit" className="min-h-[44px] bg-ink text-sm text-paper">Entrar</button>
          {message && <p role="alert" className="text-sm text-oxblood">{message}</p>}
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-4xl">Citas</h1>
        <button onClick={signOut} className="min-h-[44px] px-3 text-sm underline underline-offset-4">Cerrar sesión</button>
      </div>
      {message && <p role="alert" className="mt-4 text-sm text-oxblood">{message}</p>}

      {rows.length === 0 ? (
        <p className="mt-10 text-taupe">No hay citas registradas todavía.</p>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line text-left text-taupe">
                <th className="py-3 pr-4 font-normal">Fecha y hora</th>
                <th className="py-3 pr-4 font-normal">Clienta</th>
                <th className="py-3 pr-4 font-normal">Teléfono</th>
                <th className="py-3 pr-4 font-normal">Servicio</th>
                <th className="py-3 font-normal">Estado</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-line align-top">
                  <td className="py-3 pr-4">{r.appointment_date} · {r.start_time.slice(0, 5)}</td>
                  <td className="py-3 pr-4">{r.client_name}</td>
                  <td className="py-3 pr-4">{r.client_phone}</td>
                  <td className="py-3 pr-4">{r.services?.name ?? "—"}</td>
                  <td className="py-3">
                    <select value={r.status} onChange={(e) => changeStatus(r.id, e.target.value)} className="min-h-[44px] border border-line bg-transparent px-2 text-base">
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
