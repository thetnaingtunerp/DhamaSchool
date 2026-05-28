"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={submitForm} className="rounded-lg bg-gray-800 p-8">
      <h3 className="mb-8 text-2xl font-semibold text-yellow-400">မက်ဆေ့ခ်် ပို့ရန်</h3>
      <div className="space-y-6">
        <input required name="name" type="text" placeholder="သင့်နာမည်" className="w-full rounded-md border border-gray-700 bg-gray-900 px-6 py-4 outline-none focus:border-yellow-500" />
        <input name="email" type="email" placeholder="အီးမေးလ်" className="w-full rounded-md border border-gray-700 bg-gray-900 px-6 py-4 outline-none focus:border-yellow-500" />
        <input name="phone" type="tel" placeholder="ဖုန်းနံပါတ်" className="w-full rounded-md border border-gray-700 bg-gray-900 px-6 py-4 outline-none focus:border-yellow-500" />
        <textarea name="message" rows={5} placeholder="သင့်မက်ဆေ့ခ််..." className="w-full rounded-md border border-gray-700 bg-gray-900 px-6 py-4 outline-none focus:border-yellow-500" />
        <button type="submit" className="w-full rounded-md bg-yellow-500 py-5 text-lg font-semibold text-gray-950 transition hover:bg-yellow-400">
          ပို့ရန်
        </button>
        {sent ? <p className="rounded-md bg-yellow-500/10 p-4 text-center text-yellow-300">သင့်မက်ဆေ့ခ််ကို လက်ခံရရှိပါပြီ။ မကြာမီ ပြန်လည်ဆက်သွယ်ပါမည်။</p> : null}
      </div>
    </form>
  );
}
