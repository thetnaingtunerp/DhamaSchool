export const school = {
  shortName: "ဓမ္မပိယ",
  name: "ဓမ္မပိယ ဘုန်းတော်ကြီးသင် ပညာရေးကျောင်း",
  founded: "၁၉၉၃",
  phone: "09 954 110 648",
  email: "dawmaymyintthu@gmail.com",
  address: "ရန်ကုန်တိုင်း၊ မြန်မာနိုင်ငံ"
};

export const navItems = [
  { label: "ပင်မစာမျက်နှာ", href: "/" },
  { label: "ကျောင်းအကြောင်း", href: "/#about" },
  { label: "ပညာရေး", href: "/#academic" },
  { label: "ဓာတ်ပုံများ", href: "/gallery" },
  { label: "သတင်းများ", href: "/news" },
  { label: "ဆက်သွယ်ရန်", href: "/contact" }
];

export const galleryItems = [
  { type: "photo", category: "activity", src: "https://picsum.photos/id/1015/800/600", title: "ကျောင်းဆောက်လုပ်ရေး အခမ်းအနား" },
  { type: "photo", category: "ceremony", src: "https://picsum.photos/id/133/800/600", title: "ကထိန်ပွဲတော်" },
  { type: "photo", category: "donation", src: "https://picsum.photos/id/201/800/600", title: "စာအုပ်လှူဒါန်း" },
  { type: "photo", category: "activity", src: "https://picsum.photos/id/251/800/600", title: "ကျောင်းသားများ လေ့ကျင့်ခန်း" },
  { type: "photo", category: "ceremony", src: "https://picsum.photos/id/180/800/600", title: "ဗုဒ္ဓပူဇနိယ အခမ်းအနား" },
  { type: "photo", category: "activity", src: "https://picsum.photos/id/237/800/600", title: "သန့်ရှင်းရေး လှုပ်ရှားမှု" },
  { type: "video", category: "ceremony", src: "https://www.youtube.com/embed/dQw4w9wgxcq", title: "ကထိန်ပွဲတော် မှတ်တမ်း" },
  { type: "video", category: "activity", src: "https://www.youtube.com/embed/3tmd-ClpJxA", title: "ကျောင်းသားများ အားကစား" },
  { type: "video", category: "donation", src: "https://www.youtube.com/embed/9YfK3c9z0qQ", title: "လှူဒါန်းမှု အခမ်းအနား" }
] as const;

export const newsItems = [
  {
    id: 1,
    category: "religious",
    title: "၂၀၂၆ ကထိန်ပွဲတော် ကျင်းပမည်",
    date: "၂၀၂၆ မေ ၂၅",
    image: "https://picsum.photos/id/133/800/500",
    excerpt: "ကထိန်သင်္ကန်း လှူဒါန်းပွဲကို မေ ၃၀ ရက်နေ့တွင် ကျင်းပမည်ဖြစ်ပါသည်။",
    content: "ဓမ္မပိယ ကျောင်းတိုက်တွင် နှစ်စဉ်ကျင်းပလေ့ရှိသော ကထိန်ပွဲတော်ကို ယခုနှစ်တွင် မေ ၃၀ ရက်နေ့တွင် ကျင်းပမည်ဖြစ်ပါသည်။ မိဘများ၊ အလှူရှင်များနှင့် ကျောင်းသားမိသားစုများအားလုံး ပါဝင်ကူညီပေးပါရန် ဖိတ်ခေါ်အပ်ပါသည်။"
  },
  {
    id: 2,
    category: "announcement",
    title: "၂၀၂၆-၂၀၂၇ ပညာသင်နှစ် ကျောင်းအပ်နှံချိန်",
    date: "၂၀၂၆ မေ ၂၀",
    image: "https://picsum.photos/id/201/800/500",
    excerpt: "ယခုနှစ် ကျောင်းအပ်နှံရန် ဇွန်လ ၁ ရက်မှ စတင်ပါမည်။",
    content: "၂၀၂၆-၂၀၂၇ ပညာသင်နှစ်အတွက် ကျောင်းအပ်နှံလျှောက်ထားမှုကို ဇွန်လ ၁ ရက်နေ့မှ စတင်လက်ခံပါမည်။ အသေးစိတ်အချက်အလက်များကို ကျောင်းရုံးတွင် စုံစမ်းနိုင်ပါသည်။"
  },
  {
    id: 3,
    category: "education",
    title: "စာမေးပွဲ ရလဒ်များ ထုတ်ပြန်",
    date: "၂၀၂၆ မေ ၁၅",
    image: "https://picsum.photos/id/251/800/500",
    excerpt: "၂၀၂၆ ပထမ သုံးလပတ် စာမေးပွဲ ရလဒ်များကို ထုတ်ပြန်လိုက်ပါသည်။",
    content: "ကျောင်းသားအားလုံး၏ စာမေးပွဲရလဒ်များကို ကျောင်းဝက်ဘ်ဆိုက်နှင့် သတင်းဘုတ်တွင် တင်ပြထားပါသည်။ ထူးချွန်ဆုများလည်း ချီးမြှင့်ခဲ့ပါသည်။"
  },
  {
    id: 4,
    category: "community",
    title: "သန့်ရှင်းရေး လှုပ်ရှားမှု ကျင်းပ",
    date: "၂၀၂၆ မေ ၁၀",
    image: "https://picsum.photos/id/180/800/500",
    excerpt: "ကျောင်းပတ်ဝန်းကျင် သန့်ရှင်းရေး လှုပ်ရှားမှုကို ကျောင်းသားများနှင့် ဆရာများ ပူးပေါင်း ဆောင်ရွက်ခဲ့ပါသည်။",
    content: "မေ ၁၀ ရက်နေ့တွင် ကျောင်းနယ်မြေတစ်ဝိုက် သန့်ရှင်းရေး လုပ်ငန်းစဉ်ကို အောင်မြင်စွာ ဆောင်ရွက်ခဲ့ပါသည်။"
  },
  {
    id: 5,
    category: "religious",
    title: "ဗုဒ္ဓပူဇနိယ အခမ်းအနား",
    date: "၂၀၂၆ ဧပြီ ၂၈",
    image: "https://picsum.photos/id/133/800/500",
    excerpt: "ဗုဒ္ဓရုပ်ပွားတော်ကို ပူဇော်ခြင်း အခမ်းအနားကို ကျင်းပခဲ့ပါသည်။",
    content: "ကျောင်းသားများနှင့် ဆရာများ ပူးပေါင်း၍ ဗုဒ္ဓပူဇနိယ အခမ်းအနားကို ဂုဏ်ပြုကျင်းပခဲ့ပါသည်။"
  }
] as const;
