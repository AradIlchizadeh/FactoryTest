import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90 py-12 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-3">
        <div>
          <h3 className="text-xl font-semibold text-white">آریا قطعات صنعتی</h3>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            تامین قطعات یدکی صنعتی لوازم خانگی با ارسال سریع و پشتیبانی تخصصی در
            سراسر ایران.
          </p>
        </div>

        <div>
          <h4 className="text-base font-semibold text-white">منوی سریع</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/categories" className="transition hover:text-white">
                دسته‌بندی‌ها
              </Link>
            </li>
            <li>
              <Link href="/products" className="transition hover:text-white">
                محصولات
              </Link>
            </li>
            <li>
              <Link href="/admin" className="transition hover:text-white">
                پنل مدیریت
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-base font-semibold text-white">تماس</h4>
          <div className="mt-4 space-y-3 text-sm text-slate-400">
            <p>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p>
            <p>واتساپ: ۰۹۸۹۱۲۳۴۵۶۷۸۹</p>
            <p>ایمیل: info@ariaspareparts.ir</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
