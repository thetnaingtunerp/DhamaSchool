"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { galleryItems } from "@/lib/site-data";

const filters = [
  { key: "all", label: "အားလုံး" },
  { key: "photo", label: "ဓာတ်ပုံများ" },
  { key: "video", label: "ဗီဒီယိုများ" },
  { key: "activity", label: "ကျောင်းလှုပ်ရှားမှုများ" },
  { key: "donation", label: "အလှူဒါန်း" },
  { key: "ceremony", label: "အခမ်းအနားများ" }
];

export function GalleryGrid() {
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState<(typeof galleryItems)[number] | null>(null);

  const items = useMemo(() => {
    if (active === "all") return galleryItems;
    if (active === "photo" || active === "video") return galleryItems.filter((item) => item.type === active);
    return galleryItems.filter((item) => item.category === active);
  }, [active]);

  return (
    <>
      <div className="mb-12 flex flex-wrap justify-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter.key}
            type="button"
            onClick={() => setActive(filter.key)}
            className={`rounded-full px-6 py-3 text-sm font-semibold transition sm:px-8 ${
              active === filter.key ? "bg-yellow-500 text-gray-950" : "border border-gray-600 text-gray-200 hover:border-yellow-500"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <button
            key={`${item.type}-${item.title}`}
            type="button"
            onClick={() => setSelected(item)}
            className="card-hover overflow-hidden rounded-lg border border-gray-800 bg-gray-800 text-left"
          >
            <div className="relative h-64">
              <Image src={item.type === "photo" ? item.src : "https://picsum.photos/id/1015/800/600"} alt={item.title} fill sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              {item.type === "video" ? (
                <div className="absolute inset-0 grid place-items-center bg-black/45">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-yellow-400 text-2xl text-gray-950">▶</span>
                </div>
              ) : null}
            </div>
            <div className="p-4">
              <h3 className="font-medium leading-7 text-gray-100">{item.title}</h3>
            </div>
          </button>
        ))}
      </div>

      {selected ? (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-5xl">
            <button type="button" onClick={() => setSelected(null)} className="absolute -top-12 right-0 text-4xl text-white hover:text-yellow-400" aria-label="Close media preview">
              ×
            </button>
            {selected.type === "photo" ? (
              <Image src={selected.src} width={1100} height={825} alt={selected.title} className="max-h-[75vh] w-full rounded-lg object-contain" />
            ) : (
              <iframe src={selected.src} title={selected.title} className="h-[70vh] w-full rounded-lg" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            )}
            <h3 className="mt-4 text-center text-2xl font-semibold text-yellow-400">{selected.title}</h3>
          </div>
        </div>
      ) : null}
    </>
  );
}
