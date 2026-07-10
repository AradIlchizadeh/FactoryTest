import Image from "next/image";

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr] items-center mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              پنل مدیریت
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-white">
              داشبورد مدیریت محتوای سایت
            </h1>
            <p className="mt-4 text-slate-300">
              مدیریت دسته‌بندی‌ها، محصولات و محتوای صفحه اصلی با رابط کاربری
              ساده و حرفه‌ای.
            </p>
          </div>
          <div className="relative h-72 overflow-hidden rounded-[1.75rem] bg-slate-950/80">
            <Image
              src="/images/admin-illustration.svg"
              alt="illustration of admin dashboard"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[
            {
              title: "مدیریت دسته‌بندی‌ها",
              description: "افزودن، ویرایش و حذف دسته‌بندی‌های محصول.",
            },
            {
              title: "مدیریت زیرمجموعه‌ها",
              description: "ساختار زیرمجموعه‌ها و نمایش محصول در هر بخش.",
            },
            {
              title: "مدیریت محصولات",
              description: "افزودن محصول جدید، تغییر قیمت و موجودی.",
            },
            {
              title: "بارگذاری تصاویر",
              description: "آپلود تصاویر محصول و پیش‌نمایش گالری.",
            },
            {
              title: "مدیریت کاربران",
              description: "نقش‌ها، دسترسی‌ها و پیام‌های کاربری.",
            },
            {
              title: "پیام‌های تماس",
              description: "بررسی پیام‌های فرم تماس و پیگیری مشتریان.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-6 text-slate-200"
            >
              <h2 className="text-xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
