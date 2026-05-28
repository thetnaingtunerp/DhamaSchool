import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageShell } from "@/components/PageShell";
import { school } from "@/lib/site-data";

export const metadata = {
  title: "ဆက်သွယ်ရန် | ဓမ္မပိယ"
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="bg-gradient-to-br from-gray-900 to-black py-24 text-center">
        <div className="mx-auto max-w-4xl px-6">
          <h1 className="mb-6 text-4xl font-bold text-yellow-400 md:text-6xl">ဆက်သွယ်ရန်</h1>
          <p className="text-lg leading-9 text-gray-300 md:text-xl">ကျောင်းနှင့် ပတ်သက်သော မေးမြန်းချက်များအတွက် ဆက်သွယ်ပါ။</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-16 lg:grid-cols-2">
        <div>
          <h2 className="mb-10 text-3xl font-bold text-yellow-400">ဆက်သွယ်ရန် အချက်အလက်များ</h2>
          <div className="space-y-6">
            <InfoCard label="လိပ်စာ" value={`${school.name}\n${school.address}`} />
            <InfoCard label="ဖုန်းနံပါတ်" value={school.phone} note="မနက် ၈:၀၀ မှ ည ၅:၀၀ အထိ" />
            <InfoCard label="အီးမေးလ်" value={school.email} />
          </div>

          <div className="mt-12">
            <h3 className="mb-6 text-xl font-semibold">လျင်မြန်စွာ ဆက်သွယ်ရန်</h3>
            <div className="flex flex-wrap gap-4">
              <Link href="tel:09954110648" className="flex-1 rounded-lg bg-gray-800 px-6 py-5 text-center font-medium hover:bg-gray-700">
                ဖုန်းဆက်ရန်
              </Link>
              <Link href={`mailto:${school.email}`} className="flex-1 rounded-lg bg-gray-800 px-6 py-5 text-center font-medium hover:bg-gray-700">
                အီးမေးလ်
              </Link>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-10">
            <h3 className="mb-4 text-xl font-semibold">ကျောင်းတည်နေရာ</h3>
            <div className="grid h-[300px] place-items-center overflow-hidden rounded-lg border border-gray-700 bg-gray-800">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3819.123456789!2d96.123456789!3d16.123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDA3JzI0LjAiTiA5NsKwMDcnMjQuMCJF!5e0!3m2!1sen!2smm!4v123456789"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="School location"
              />
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}

function InfoCard({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="card-hover rounded-lg bg-gray-800 p-7">
      <h3 className="mb-2 text-xl font-semibold">{label}</h3>
      <p className="whitespace-pre-line text-xl leading-8 text-yellow-400">{value}</p>
      {note ? <p className="mt-1 text-sm text-gray-400">{note}</p> : null}
    </div>
  );
}
