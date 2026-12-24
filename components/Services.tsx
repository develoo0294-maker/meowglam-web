"use client";

import { useMemo, useState } from "react";
import type { Service } from "@/lib/data";

const TABS = [
  { key: "nails", label: "Uñas" },
  { key: "brows", label: "Cejas" },
] as const;

export default function Services({ services }: { services: Service[] }) {
  const [tab, setTab] = useState<"nails" | "brows">("nails");
  const list = useMemo(() => services.filter((s) => s.category === tab), [services, tab]);

  return (
    <div>
      <div role="tablist" aria-label="Categorías de servicio" className="flex gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls="panel-servicios"
            onClick={() => setTab(t.key)}
            className={`min-h-[44px] rounded-full px-6 text-sm tracking-wide transition-colors ${
              tab === t.key ? "bg-neon font-semibold text-ink" : "bg-pastel/40 text-ink hover:bg-pastel"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <ul id="panel-servicios" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab} className="tab-in mt-5 grid gap-3">
        {list.map((s) => (
          <li key={s.id} className="grid gap-2 rounded-3xl border-2 border-line bg-white p-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-10">
            <div>
              <h3 className="font-display text-2xl">{s.name}</h3>
              {s.description && <p className="mt-1 max-w-prose text-taupe">{s.description}</p>}
            </div>
            <p className="text-sm text-taupe sm:text-right">
              {s.duration_minutes} min ·{" "}
              {s.price !== null && s.price !== "" ? `S/ ${Number(s.price).toFixed(2)}` : "Precio por confirmar"}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
