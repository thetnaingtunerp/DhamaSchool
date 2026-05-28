"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { newsItems } from "@/lib/site-data";

const filters = [
  { key: "all", label: "အားလုံး" },
  { key: "announcement", label: "ကျောင်းကြေညာချက်များ" },
  { key: "religious", label: "ဘာသာရေး ပွဲတော်များ" },
  { key: "education", label: "ပညာရေး လှုပ်ရှားမှုများ" },
  { key: "community", label: "လူမှုကူညီရေး" }
];

const categoryLabels: Record<string, string> = {
  religious: "ဘာသာရေး",
  announcement: "ကြေညာချက်",
  education: "ပညာရေး",
  community: "လူမှု"
};

export function NewsGrid() {
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState<(typeof newsItems)[number] | null>(null);

  const items = useMemo(() => {
    if (active === "all") return newsItems;
    return newsItems.filter((item) => item.category === active);
  }, [active]);

  return (
    <>
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter.key}
            type="button"
            onClick={() => setActive(filter.key)}
            className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
              active === filter.key ? "bg-yellow-500 text-gray-950" : "border border-gray-600 text-gray-200 hover:border-yellow-500"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="card-hover overflow-hidden rounded-lg border border-gray-800 bg-gray-800 text-left"
          >
            <Image src={item.image} width={800} height={500} alt={item.title} className="h-56 w-full object-cover" />
            <div className="p-6">
              <div className="mb-3 flex items-start justify-between gap-4">
                <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-xs text-yellow-400">{categoryLabels[item.category]}</span>
                <span className="shrink-0 text-xs text-gray-400">{item.date}</span>
              </div>
              <h3 className="mb-3 line-clamp-2 text-xl font-semibold leading-8">{item.title}</h3>
              <p className="line-clamp-3 text-sm leading-7 text-gray-400">{item.excerpt}</p>
              <p className="mt-4 text-sm font-medium text-yellow-400">ဆက်ဖတ်ရန် →</p>
            </div>
          </button>
        ))}
      </div>

      {selected ? (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4" role="dialog" aria-modal="true">
          <article className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-lg bg-gray-900">
            <div className="sticky top-0 flex items-start justify-between gap-6 border-b border-gray-700 bg-gray-900 px-6 py-4">
              <h3 className="text-2xl font-bold leading-10 text-yellow-400">{selected.title}</h3>
              <button type="button" onClick={() => setSelected(null)} className="text-4xl text-gray-400 hover:text-white" aria-label="Close news detail">
                ×
              </button>
            </div>
            <div className="p-6">
              <Image src={selected.image} width={900} height={560} alt={selected.title} className="mb-6 rounded-lg" />
              <p className="mb-4 text-gray-400">{selected.date}</p>
              <p className="text-lg leading-9 text-gray-200">{selected.content}</p>
              <div className="mt-8 border-t border-gray-700 pt-6 text-sm text-gray-400">ဓမ္မပိယ ဘုန်းတော်ကြီးသင် ပညာရေးကျောင်း</div>
            </div>
          </article>
        </div>
      ) : null}
    </>
  );
}
