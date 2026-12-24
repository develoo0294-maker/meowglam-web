import { createClient } from "@supabase/supabase-js";

// Se crea al usarse, no al cargar el módulo (evita errores durante el prerender sin variables)
export function browserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Falta configurar Supabase (variables NEXT_PUBLIC_).");
  return createClient(url, key);
}
