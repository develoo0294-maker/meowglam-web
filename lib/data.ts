import { createClient } from "@supabase/supabase-js";

export type Service = {
  id: string;
  name: string;
  category: "nails" | "brows";
  description: string | null;
  duration_minutes: number;
  price: number | string | null;
};

export type GalleryItem = {
  id: string;
  title: string;
  category: "nails" | "brows";
  technique: string | null;
  image_url: string | null;
  featured: boolean;
};

// Datos de respaldo mientras no haya servicios reales en Supabase
export const PLACEHOLDER_SERVICES: Service[] = [
  { id: "p-1", name: "Manicure — por definir", category: "nails", description: "Descripción por definir.", duration_minutes: 60, price: null },
  { id: "p-2", name: "Esmaltado en gel — por definir", category: "nails", description: "Descripción por definir.", duration_minutes: 60, price: null },
  { id: "p-3", name: "Diseño de cejas — por definir", category: "brows", description: "Descripción por definir.", duration_minutes: 45, price: null },
];

function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function getServices(): Promise<Service[]> {
  const client = publicClient();
  if (!client) return PLACEHOLDER_SERVICES;
  const { data, error } = await client
    .from("services")
    .select("id,name,category,description,duration_minutes,price")
    .eq("is_active", true)
    .order("name");
  if (error || !data || data.length === 0) return PLACEHOLDER_SERVICES;
  return data as Service[];
}

export async function getGallery(): Promise<GalleryItem[]> {
  const client = publicClient();
  if (!client) return [];
  const { data, error } = await client
    .from("gallery_items")
    .select("id,title,category,technique,image_url,featured")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data as GalleryItem[];
}
