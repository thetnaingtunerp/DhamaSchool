import Image from "next/image";
import Link from "next/link";
import { DonationModal } from "@/components/DonationModal";
import { PageShell } from "@/components/PageShell";
import { school } from "@/lib/site-data";

const highlights = [
  {
    icon: "စာ",
    title: "ပညာရေး အရည်အသွေး",
    text: "မူလတန်းနှင့် မူလတန်းလွန် အဆင့်များတွင် ခေတ်မီသင်ရိုးညွှန်းတမ်းဖြင့် ပညာသင်ကြားပေးပါသည်။"
  },
  {
    icon: "ဓမ္မ",
    title: "ဘုရားတရား ပျိုးထောင်ခြင်း",
    text: "ဓမ္မပညာ၊ သီလ၊ စည်းကမ်းနှင့် ကုသိုလ်ကောင်းမှုများကို ကျောင်းသားများတွင် စိုက်ထုတ်ပျိုးထောင်ပေးပါသည်။"
  },
  {
    icon: "လူမှု",
    title: "အခမဲ့ ပညာရေး",
    text: "ဆင်းရဲနွမ်းပါးသော ကလေးများအတွက် အခမဲ့ ပညာရေးနှင့် နေရာထိုင်ခင်း ပံ့ပိုးပေးပါသည်။"
  }
];

const programs = [
  "မူလတန်းအဆင့် ပညာရေး",
  "မူလတန်းလွန်အဆင့် ပညာရေး",
  "ဘာသာရေးနှင့် ကိုယ်ကျင့်တရား သင်ကြားမှု",
  "စာကြည့်တိုက်နှင့် လေ့လာရေး အစီအစဉ်များ"
];

export default function Home() {
  return (
    <PageShell>
      <section id="home" className="hero-bg relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden text-center">
        <div className="relative z-10 mx-auto max-w-5xl px-6 py-24">
          <span className="inline-block rounded-full border border-yellow-400 bg-yellow-500/10 px-6 py-2 text-sm text-yellow-300">
            {school.founded} တည်ထောင်ခဲ့သည်
          </span>
          <h1 className="mt-8 text-4xl font-bold leading-tight sm:text-5xl md:text-7xl">
            ဓမ္မပိယ ဘုန်းတော်ကြီးသင်
            <br />
            <span className="gold-text">ပညာရေးကျောင်း</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-gray-300 md:text-2xl">
            ကိုယ့်ကိုယ်ကို လေးစားတတ်သော၊ ပညာတတ်သော၊ ကုသိုလ်ကောင်းမှုရှိသော ကျောင်းသားများကို ပျိုးထောင်ပေးနေသော ကျောင်း
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="#admission" className="rounded-md bg-yellow-500 px-9 py-4 text-lg font-semibold text-gray-950 transition hover:bg-yellow-400">
              ယခု အပ်နှံရန်
            </Link>
            <Link href="#donation" className="rounded-md border-2 border-yellow-500 px-9 py-4 text-lg font-semibold text-yellow-400 transition hover:bg-yellow-500/10">
              လှူဒါန်းရန်
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gray-950 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="section-title inline-block text-3xl font-bold text-yellow-400 md:text-4xl">ကျောင်း၏ ထူးခြားချက်များ</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {highlights.map((item) => (
              <article key={item.title} className="card-hover rounded-lg border border-gray-800 bg-gray-900 p-8">
                <div className="mb-6 grid h-16 w-16 place-items-center rounded-md bg-yellow-500/10 text-sm font-bold text-yellow-400">{item.icon}</div>
                <h3 className="mb-3 text-2xl font-semibold">{item.title}</h3>
                <p className="leading-8 text-gray-400">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-gray-900 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 text-4xl font-bold text-yellow-400">ကျောင်းအကြောင်း</h2>
            <div className="space-y-8">
              <div>
                <h3 className="mb-2 text-2xl font-semibold">တည်ထောင်ချိန်</h3>
                <p className="leading-8 text-gray-400">{school.founded} ခုနှစ်တွင် တည်ထောင်ခဲ့သော ကျောင်းဖြစ်ပါသည်။</p>
              </div>
              <div>
                <h3 className="mb-2 text-2xl font-semibold">မျှော်မှန်းချက်</h3>
                <p className="leading-8 text-gray-400">ပညာတတ် ကုသိုလ်ရှင် လူငယ်များ မွေးထုတ်ရန်။</p>
              </div>
              <div className="rounded-lg border border-yellow-500/20 bg-gray-950 p-6">
                <p className="text-lg italic leading-9 text-gray-300">“ပညာနှင့် တရားကို တစ်သားတည်း ရရှိအောင် ကြိုးစားကြပါ။”</p>
                <p className="mt-2 text-sm text-yellow-400">- ဆရာတော် ဓမ္မပိယ</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <Image src="https://picsum.photos/id/1016/800/600" width={800} height={600} alt="School building" className="rounded-lg border border-yellow-500/30 shadow-2xl" />
            <div className="absolute -bottom-6 right-4 rounded-lg border border-yellow-500/30 bg-gray-800 p-6 shadow-xl sm:-right-6">
              <p className="text-3xl font-bold text-yellow-400">၃၀+</p>
              <p className="text-sm text-gray-400">နှစ်ကျော် အတွေ့အကြုံ</p>
            </div>
          </div>
        </div>
      </section>

      <section id="academic" className="bg-gray-950 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="section-title inline-block text-3xl font-bold text-yellow-400 md:text-4xl">ပညာရေး အစီအစဉ်များ</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {programs.map((program) => (
              <div key={program} className="rounded-lg border border-gray-800 bg-gray-900 p-6 text-lg text-gray-200 soft-ring">
                {program}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="admission" className="bg-gray-900 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-bold text-yellow-400 md:text-4xl">ကျောင်းအပ်နှံရန်</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-9 text-gray-300">
            ၂၀၂၆-၂၀၂၇ ပညာသင်နှစ်အတွက် ကျောင်းအပ်နှံလျှောက်ထားမှုကို ကျောင်းရုံးတွင် စုံစမ်းနိုင်ပါသည်။
          </p>
          <Link href="/contact" className="mt-8 inline-flex rounded-md bg-yellow-500 px-8 py-4 font-semibold text-gray-950 hover:bg-yellow-400">
            ဆက်သွယ်ရန်
          </Link>
        </div>
      </section>

      <section id="donation" className="bg-gray-950 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-bold text-yellow-400 md:text-4xl">လှူဒါန်းခြင်း</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-9 text-gray-300">
            အခမဲ့ပညာရေးကို ဆက်လက်ပံ့ပိုးနိုင်ရန် စာအုပ်၊ အာဟာရ၊ ကျောင်းသုံးပစ္စည်းများနှင့် အခြားလိုအပ်ချက်များကို လှူဒါန်းနိုင်ပါသည်။
          </p>
          <div className="mt-8">
            <DonationModal />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
