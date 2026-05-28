import { GalleryGrid } from "@/components/GalleryGrid";
import { PageShell } from "@/components/PageShell";

export const metadata = {
  title: "ဓာတ်ပုံနှင့် ဗီဒီယိုများ | ဓမ္မပိယ"
};

export default function GalleryPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-black py-24 text-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/id/1015/2000/1200')] bg-cover bg-center opacity-20" />
        <div className="relative mx-auto max-w-4xl px-6">
          <h1 className="mb-6 text-4xl font-bold text-yellow-400 md:text-6xl">မှတ်တမ်းဓာတ်ပုံနှင့် ဗီဒီယိုများ</h1>
          <p className="text-lg leading-9 text-gray-300 md:text-xl">
            ကျောင်းဘဝ၊ ပွဲလမ်းသဘင်များ၊ ဘုရားပွဲတော်များနှင့် လှူဒါန်းရုပ်ရှင်များ
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <GalleryGrid />
      </section>
    </PageShell>
  );
}
