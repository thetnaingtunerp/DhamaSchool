import { NewsGrid } from "@/components/NewsGrid";
import { PageShell } from "@/components/PageShell";

export const metadata = {
  title: "သတင်းနှင့် လှုပ်ရှားမှုများ | ဓမ္မပိယ"
};

export default function NewsPage() {
  return (
    <PageShell>
      <section className="bg-gradient-to-br from-gray-900 via-black to-gray-900 py-24 text-center">
        <div className="mx-auto max-w-4xl px-6">
          <h1 className="mb-6 text-4xl font-bold text-yellow-400 md:text-6xl">သတင်းနှင့် လှုပ်ရှားမှုများ</h1>
          <p className="mx-auto max-w-2xl text-lg leading-9 text-gray-300 md:text-xl">
            ကျောင်းတွင်း နောက်ဆုံးရသတင်းများ၊ ဘာသာရေး အခမ်းအနားများနှင့် ပညာရေး လှုပ်ရှားမှုများ
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <NewsGrid />
      </section>
    </PageShell>
  );
}
