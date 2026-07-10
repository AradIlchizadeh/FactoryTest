export type Category = {
  title: string;
  description: string;
  href: string;
  icon: "activity" | "bolt" | "droplet" | "shield";
  slug: string;
};

export type Subcategory = {
  title: string;
  description: string;
  categorySlug: string;
  slug: string;
  href: string;
  image: string;
};

export type Product = {
  name: string;
  code: string;
  categorySlug: string;
  subcategory: string;
  subcategorySlug: string;
  description: string;
  specs: string[];
  price: number;
  available: boolean;
  slug: string;
  image: string;
};

export const categories: Category[] = [
  {
    title: "قطعات جاروبرقی",
    description: "موتور، فیلتر، خرطومی و کلیدهای ویژه انواع جاروبرقی‌ها.",
    href: "/categories/vacuum",
    icon: "activity",
    slug: "vacuum",
  },
  {
    title: "قطعات ماشین لباسشویی",
    description:
      "پمپ، برد، تایمر و قطعات مصرفی برای ماشین‌های لباسشویی ایرانی.",
    href: "/categories/washing-machine",
    icon: "bolt",
    slug: "washing-machine",
  },
  {
    title: "قطعات یخچال",
    description: "کمپرسور، ترموستات، لاستیک درب و قطعات برودتی.",
    href: "/categories/fridge",
    icon: "droplet",
    slug: "fridge",
  },
  {
    title: "قطعات کولر",
    description: "موتور، پروانه، ترموستات و قطعات خنک‌کننده کولر.",
    href: "/categories/cooler",
    icon: "shield",
    slug: "cooler",
  },
];

export const subcategories: Subcategory[] = [
  {
    title: "موتور جاروبرقی",
    description: "موتورهای قوی و قابل اعتماد برای جاروبرقی‌های صنعتی.",
    categorySlug: "vacuum",
    slug: "motor-vacuum",
    href: "/products?subcategory=motor-vacuum",
    image:
      "https://via.placeholder.com/640x380.png?text=%D9%85%D9%88%D8%AA%D9%88%D8%B1+%D8%AC%D8%A7%D8%B1%D9%88%D8%A8%D8%B1%D9%82%DB%8C",
  },
  {
    title: "فیلتر جاروبرقی",
    description: "فیلترهای چندلایه برای جذب ذرات ریز و افزایش عمر دستگاه.",
    categorySlug: "vacuum",
    slug: "filter-vacuum",
    href: "/products?subcategory=filter-vacuum",
    image:
      "https://via.placeholder.com/640x380.png?text=%D9%81%DB%8C%D9%84%D8%AA%D8%B1+%D8%AC%D8%A7%D8%B1%D9%88%D8%A8%D8%B1%D9%82%DB%8C",
  },
  {
    title: "خرطومی",
    description: "خرطومی‌های انعطاف‌پذیر و مقاوم با طول مناسب.",
    categorySlug: "vacuum",
    slug: "hose-vacuum",
    href: "/products?subcategory=hose-vacuum",
    image:
      "https://via.placeholder.com/640x380.png?text=%D8%AE%D8%B1%D8%B7%D9%88%D9%85%DB%8C",
  },
  {
    title: "چرخ",
    description: "چرخ‌های صاف و بی‌صدا برای جاروبرقی‌های بزرگ صنعتی.",
    categorySlug: "vacuum",
    slug: "wheel-vacuum",
    href: "/products?subcategory=wheel-vacuum",
    image:
      "https://via.placeholder.com/640x380.png?text=%D8%A7%D8%B3%DA%A9%D9%86+%D8%AC%D8%A7%D8%B1%D9%88%D8%A8%D8%B1%D9%82%DB%8C",
  },
  {
    title: "کلیدها",
    description: "کلیدها و دکمه‌های استاندارد برای عملکرد مطمئن.",
    categorySlug: "vacuum",
    slug: "switch-vacuum",
    href: "/products?subcategory=switch-vacuum",
    image:
      "https://via.placeholder.com/640x380.png?text=%DA%A9%D9%84%DB%8C%D8%AF",
  },
  {
    title: "لوازم جانبی",
    description: "لوازم کامل جانبی برای تعمیر و سرویس‌دهی سریع.",
    categorySlug: "vacuum",
    slug: "accessory-vacuum",
    href: "/products?subcategory=accessory-vacuum",
    image:
      "https://via.placeholder.com/640x380.png?text=%D9%84%D9%88%D8%A7%D8%B2%D9%85+%D8%AC%D8%A7%D9%86%D8%A8%DB%8C",
  },
  {
    title: "پمپ آب",
    description: "پمپ‌های قدرتمند و کم‌صدا برای ماشین‌های لباسشویی.",
    categorySlug: "washing-machine",
    slug: "pump-wm",
    href: "/products?subcategory=pump-wm",
    image:
      "https://via.placeholder.com/640x380.png?text=%D9%BE%D9%85%D9%BE+%D9%84%D8%A8%D8%A7%D8%B3%D8%B4%D9%88%DB%8C",
  },
  {
    title: "برد الکترونیکی",
    description: "بردهای کنترل با کیفیت برای عملکرد دقیق دستگاه.",
    categorySlug: "washing-machine",
    slug: "board-wm",
    href: "/products?subcategory=board-wm",
    image:
      "https://via.placeholder.com/640x380.png?text=%D8%A8%D8%B1%D8%AF+%D9%84%D8%A8%D8%A7%D8%B3%D8%B4%D9%88%DB%8C",
  },
  {
    title: "شیر برقی",
    description: "شیرهای الکتریکی مقاوم برای کنترل ورودی آب.",
    categorySlug: "washing-machine",
    slug: "valve-wm",
    href: "/products?subcategory=valve-wm",
    image:
      "https://via.placeholder.com/640x380.png?text=%D8%B4%DB%8C%D8%B1+%D8%A8%D8%B1%D9%82%DB%8C",
  },
  {
    title: "سیستم تخلیه",
    description: "قطعات تخلیه با طراحی ضد گرفتگی و جریان یکنواخت.",
    categorySlug: "washing-machine",
    slug: "drain-wm",
    href: "/products?subcategory=drain-wm",
    image:
      "https://via.placeholder.com/640x380.png?text=%D8%AA%D8%AE%D9%84%DB%8C%D9%87",
  },
  {
    title: "درب و واشر",
    description: "قطعات درب و واشرهای استاندارد برای انواع مدل‌ها.",
    categorySlug: "washing-machine",
    slug: "door-wm",
    href: "/products?subcategory=door-wm",
    image:
      "https://via.placeholder.com/640x380.png?text=%DA%AF%D9%84%D8%B3%D8%AA%D9%87+%D9%84%D8%A8%D8%A7%D8%B3%D8%B4%D9%88%DB%8C",
  },
  {
    title: "لوله هوا",
    description: "لوله‌های مقاوم برای تهویه و تخلیه حرارت.",
    categorySlug: "cooler",
    slug: "air-cooler",
    href: "/products?subcategory=air-cooler",
    image:
      "https://via.placeholder.com/640x380.png?text=%D9%84%D9%88%D9%84%D9%87+%D9%87%D9%88%D8%A7",
  },
  {
    title: "ترموستات",
    description: "ترموستات با دقت بالا برای تنظیم دما و صرفه‌جویی انرژی.",
    categorySlug: "cooler",
    slug: "thermostat-cooler",
    href: "/products?subcategory=thermostat-cooler",
    image:
      "https://via.placeholder.com/640x380.png?text=%D8%AA%D8%B1%D9%85%D9%88%D8%B3%D8%AA%D8%A7%D8%AA",
  },
  {
    title: "پروانه",
    description: "پروانه‌های مقاوم با طراحی بهینه برای جریان هوا.",
    categorySlug: "cooler",
    slug: "fan-cooler",
    href: "/products?subcategory=fan-cooler",
    image:
      "https://via.placeholder.com/640x380.png?text=%D9%BE%D8%B1%D9%88%D8%A7%D9%86%D9%87",
  },
  {
    title: "کویل خنک‌کننده",
    description: "کویل‌هایی با راندمان بالا برای خنک‌کنندگی بهتر.",
    categorySlug: "cooler",
    slug: "coil-cooler",
    href: "/products?subcategory=coil-cooler",
    image:
      "https://via.placeholder.com/640x380.png?text=%DA%A9%D9%88%DB%8C%D9%84+%D8%AE%D9%86%DA%A9%E2%80%8C%DA%A9%D9%86%D9%86%D8%AF%D9%87",
  },
  {
    title: "ترموستات یخچال",
    description: "ترموستات دقیق و قابل اعتماد برای یخچال‌های خانگی و صنعتی.",
    categorySlug: "fridge",
    slug: "thermostat-fridge",
    href: "/products?subcategory=thermostat-fridge",
    image:
      "https://via.placeholder.com/640x380.png?text=%D8%AA%D8%B1%D9%85%D9%88%D8%B3%D8%AA%D8%A7%D8%AA+%DB%8C%D8%AE%DA%86%D8%A7%D9%84",
  },
  {
    title: "لاستیک درب",
    description: "واشرهای پرسی و اصل برای جلوگیری از هدررفت سرمایش.",
    categorySlug: "fridge",
    slug: "gasket-fridge",
    href: "/products?subcategory=gasket-fridge",
    image:
      "https://via.placeholder.com/640x380.png?text=%D9%84%D8%A7%D8%B3%D8%AA%DB%8C%DA%A9+%D8%AF%D8%B1%D8%A8",
  },
  {
    title: "کمپرسور",
    description: "کمپرسورهای کم‌مصرف با دوام بالا برای یخچال‌های صنعتی.",
    categorySlug: "fridge",
    slug: "compressor-fridge",
    href: "/products?subcategory=compressor-fridge",
    image:
      "https://via.placeholder.com/640x380.png?text=%DA%A9%D9%85%D9%BE%D8%B1%D8%B3%D9%88%D8%B1",
  },
  {
    title: "فن کندانسور",
    description: "فن‌های خنک‌کننده با عملکرد پایدار برای سیستم برودتی.",
    categorySlug: "fridge",
    slug: "condenser-fridge",
    href: "/products?subcategory=condenser-fridge",
    image:
      "https://via.placeholder.com/640x380.png?text=%D9%81%D9%86+%DA%A9%D9%86%D8%AF%D8%A7%D9%86%D8%B3%D9%88%D8%B1",
  },
  {
    title: "قفل درب",
    description: "قفل‌های استاندارد با دوام و امنیت بالا.",
    categorySlug: "fridge",
    slug: "lock-fridge",
    href: "/products?subcategory=lock-fridge",
    image:
      "https://via.placeholder.com/640x380.png?text=%D9%82%D9%84%D9%81+%D8%AF%D8%B1%D8%A8",
  },
  {
    title: "لوازم جانبی یخچال",
    description: "قطعات مکمل برای ارتقاء کارایی و نگهداری آسان.",
    categorySlug: "fridge",
    slug: "accessory-fridge",
    href: "/products?subcategory=accessory-fridge",
    image:
      "https://via.placeholder.com/640x380.png?text=%D9%84%D9%88%D8%A7%D8%B2%D9%85+%D8%AC%D8%A7%D9%86%D8%A8%DB%8C",
  },
];

export const products: Product[] = [
  {
    name: "موتور جاروبرقی صنعتی X-220",
    code: "VCP-220",
    categorySlug: "vacuum",
    subcategory: "موتور جاروبرقی",
    description:
      "موتوری قوی با طراحی دو طبقه و صدای پایین برای استفاده حرفه‌ای.",
    specs: [
      "توان ۲۲۰۰ وات",
      "ولتاژ ۲۲۰ ولت",
      "ضمانت ۶ ماهه",
      "سازگار با مدل‌های متنوع",
    ],
    price: 320000,
    available: true,
    slug: "vcp-220",
    subcategorySlug: "motor-vacuum",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "فیلتر چندلایه Z-450",
    code: "VFL-450",
    categorySlug: "vacuum",
    subcategory: "فیلتر جاروبرقی",
    description: "فیلتر چندلایه برای جذب ذرات گرد و غبار و بهبود کیفیت هوا.",
    specs: [
      "فیلتر HEPA",
      "قابل شستشو",
      "طول عمر ۳ ماهه",
      "مناسب برای جاروبرقی‌های صنعتی",
    ],
    price: 98000,
    available: true,
    slug: "vfl-450",
    subcategorySlug: "filter-vacuum",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "خرطومی جاروبرقی H-80",
    code: "VHS-080",
    categorySlug: "vacuum",
    subcategory: "خرطومی",
    description:
      "خرطومی انعطاف‌پذیر با عملکرد عالی برای انواع دستگاه‌های صنعتی.",
    specs: ["طول ۲ متر", "جنس مقاوم", "مناسب سرویس‌های طولانی", "ضمانت ۳ ماهه"],
    price: 124000,
    available: true,
    slug: "vhs-080",
    subcategorySlug: "hose-vacuum",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "شیر برقی ماشین لباسشویی A-900",
    code: "WMV-900",
    categorySlug: "washing-machine",
    subcategory: "شیر برقی",
    description:
      "شیر برقی مقاوم و دقیق با نصب آسان برای ماشین لباسشویی ایرانی.",
    specs: [
      "پلاستیک صنعتی",
      "دو ورودی آب",
      "مناسب مدل‌های ایرانی",
      "ضمانت ۳ ماهه",
    ],
    price: 198000,
    available: true,
    slug: "wmv-900",
    subcategorySlug: "valve-wm",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "ترموستات یخچال R-55",
    code: "FRG-055",
    categorySlug: "fridge",
    subcategory: "ترموستات یخچال",
    description: "کنترل دمای دقیق با مصرف انرژی پایین و نصب سریع.",
    specs: ["دامنه ۵-۳۰°C", "ولتاژ ۲۲۰ ولت", "تاخیر ضد فریزر", "ضمانت ۶ ماهه"],
    price: 145000,
    available: false,
    slug: "frg-055",
    subcategorySlug: "thermostat-fridge",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "پروانه کولر G-12",
    code: "CLC-012",
    categorySlug: "cooler",
    subcategory: "پروانه",
    description:
      "پروانه‌ای سبک و مقاوم برای جریان هوای یکنواخت و مصرف کم انرژی.",
    specs: ["قطر ۳۰ سانتی‌متر", "پلاستیک فشرده", "نصب آسان", "بدون لرزش"],
    price: 87000,
    available: true,
    slug: "clc-012",
    subcategorySlug: "fan-cooler",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
  },
];

export const featuredProducts = products.slice(0, 3);
export const latestProducts = products.slice(1, 4);

export const metrics = [
  { label: "پروژه تکمیل شده", value: "۱۲۰+" },
  { label: "مشتری‌های شرکتی", value: "۵۵+" },
  { label: "سال تجربه", value: "۱۰" },
  { label: "روز ارسال فوری", value: "۲۴" },
];

export const testimonials = [
  {
    name: "شرکت فردوس تجارت",
    company: "تهران",
    comment:
      "کیفیت قطعات و سرعت ارسال بسیار بالاست. همکاری با آریا تجربه‌ای حرفه‌ای بود.",
  },
  {
    name: "واحد خدمات آاگ",
    company: "کرج",
    comment:
      "پشتیبانی فنی عالی و قطعات اورجینال صنعتی. پیشنهاد می‌کنم برای تامین قطعات اصلی.",
  },
];

export const partners = ["تقویت پارت", "سینا سرویس", "پارس تک", "کالا صنعت"];

export const faqs = [
  {
    question: "چگونه سفارش قطعات را ثبت کنم؟",
    answer:
      "با پر کردن فرم تماس یا ارسال پیام در واتساپ، تیم فروش ما شما را راهنمایی می‌کند.",
  },
  {
    question: "آیا قطعات گارانتی دارند؟",
    answer:
      "تمام قطعات صنعتی با ضمانت کیفیت و تعویض در صورت ایراد ارسال می‌شوند.",
  },
  {
    question: "آیا ارسال به سراسر ایران دارید؟",
    answer:
      "بله، ارسال سریع با پست و باربری به تمامی شهرهای کشور انجام می‌شود.",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getSubcategoriesForCategory(categorySlug: string) {
  return subcategories.filter((item) => item.categorySlug === categorySlug);
}

export function getSubcategoryBySlug(slug: string) {
  return subcategories.find((item) => item.slug === slug);
}

export function getProductsForCategory(categorySlug: string) {
  return products.filter((product) => product.categorySlug === categorySlug);
}

export function getProductsForSubcategory(subcategorySlug: string) {
  const subcategory = getSubcategoryBySlug(subcategorySlug);
  if (!subcategory) return [];
  return products.filter(
    (product) => product.subcategory === subcategory.title,
  );
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
