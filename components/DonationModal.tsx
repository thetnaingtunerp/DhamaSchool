"use client";

import { useState } from "react";
import { school } from "@/lib/site-data";

export function DonationModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-md bg-yellow-500 px-7 py-4 font-semibold text-gray-950 transition hover:bg-yellow-400"
      >
        လှူဒါန်းရန်
      </button>

      {open ? (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-lg rounded-lg border border-yellow-500/30 bg-gray-900 p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm text-yellow-400">ဓမ္မဒါန</p>
                <h2 className="mt-2 text-2xl font-bold">ကျောင်းအတွက် လှူဒါန်းရန်</h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="text-3xl text-gray-400 hover:text-white" aria-label="Close donation dialog">
                ×
              </button>
            </div>
            <div className="mt-6 space-y-4 text-gray-300">
              <p>စာအုပ်၊ အာဟာရ၊ ကျောင်းသုံးပစ္စည်းများနှင့် ပညာရေးထောက်ပံ့မှုများအတွက် ဆက်သွယ်လှူဒါန်းနိုင်ပါသည်။</p>
              <div className="rounded-md bg-gray-950 p-5 soft-ring">
                <p className="text-sm text-gray-400">ဆက်သွယ်ရန်</p>
                <p className="mt-1 text-xl font-semibold text-yellow-400">{school.phone}</p>
                <p className="mt-1 text-gray-300">{school.email}</p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
