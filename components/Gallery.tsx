"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryItem } from "@/lib/data";

const FILTERS = [
  { key: "all", label: "Todas" },
  { key: "nails", label: "Uñas" },
  { key: "brows", label: "Cejas" },
] as const;

type Filter = (typeof FILTERS)[number]["key"];

// Ritmo editorial asimétrico en escritorio, una columna en móvil
const LAYOUT = [
  "md:col-span-7 aspect-[4/5]",
  "md:col-span-5 aspect-[4/5] md:mt-24",
  "md:col-span-5 aspect-[4/3]",
  "md:col-span-7 aspect-[16/10] md:mt-12",
];

export default function Gallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const shown = filter === "all" ? items : items.filter((i) => i.category === filter);

  function openItem(item: GalleryItem) {
    setOpen(item);
    dialog.current?.showModal();
  }

  function close() {
    dialog.current?.close();
    setOpen(null);
  }

  return (
    <div>
      <div role="tablist" aria-label="Filtrar galería" className="flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={`min-h-[44px] rounded-full px-5 text-sm tracking-wide transition-colors ${
              filter === f.key ? "bg-neon font-semibold text-ink" : "bg-pastel/40 text-ink hover:bg-pastel"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`flex items-center justify-center rounded-3xl bg-pastel/50 p-4 text-center text-sm text-taupe ${LAYOUT[i]}`}>
              Foto de trabajo pendiente
            </div>
          ))}
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12">
          {shown.map((item, i) => (
            <li key={item.id} className={`${LAYOUT[i % LAYOUT.length].split(" ").filter((c) => !c.startsWith("aspect-")).join(" ")}`}>
              <button
                onClick={() => openItem(item)}
                className="group block w-full text-left"
                aria-label={`Ver ${item.title}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-4 border-pastel bg-pastel/50">
                  {item.image_url && (
                    <Image
                      src={item.image_url}
                      alt={item.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  )}
                </div>
                <p className="mt-3 flex justify-between gap-4 text-sm">
                  <span>{item.title}</span>
                  <span className="text-taupe">{item.technique ?? ""}</span>
                </p>
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        className="m-auto max-h-[92vh] w-[min(94vw,960px)] rounded-[2rem] bg-paper p-0 backdrop:bg-ink/85"
      >
        {open && (
          <div className="p-4 md:p-6">
            <div className="relative aspect-[4/5] max-h-[72vh] w-full overflow-hidden rounded-3xl bg-pastel/50">
              {open.image_url && (
                <Image src={open.image_url} alt={open.title} fill sizes="90vw" className="object-contain" />
              )}
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-sm">
                {open.title}
                {open.technique ? <span className="text-taupe"> · {open.technique}</span> : null}
              </p>
              <button onClick={close} className="min-h-[44px] px-3 text-sm underline underline-offset-4">
                Cerrar
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
