import "server-only";
import { createClient } from "@supabase/supabase-js";

// Solo para Route Handlers y Server Components. Nunca importar en componentes cliente.
export function serviceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase no está configurado en el servidor.");
  return createClient(url, key, { auth: { persistSession: false } });
}
