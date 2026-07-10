import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  categories,
  getCategoryBySlug,
  getProductsForCategory,
  getSubcategoriesForCategory,
} from "../../../lib/data";

type CategoryPageProps = {
  params: {
    category: string;
  };
};

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.category);

  if (!category) {
    notFound();
  }

  const subcategories = getSubcategoriesForCategory(category.slug);
  const products = getProductsForCategory(category.slug);

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-6 text-sm text-slate-400">
        <Link href="/" className="text-slate-300 transition hover:text-white">
          خانه
        </Link>
        <span className="mx-2">/</span>
        <Link
          href="/categories"
          className="text-slate-300 transition hover:text-white"
        >
          دسته‌بندی‌ها
        </Link>
        <span className="mx-2">/</span>
        <span className="text-white">{category.title}</span>
      </div>

      <div className="mb-12 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-center">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              {category.title}
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
              محصولات برتر بخش {category.title}
            </h1>
            <p className="mt-5 text-base leading-8 text-slate-300">
              این دسته شامل قطعات اصلی و مصرفی برای تعمیر و نگهداری تجهیزات
              صنعتی مربوط به {category.title} است. به سرعت قطعه مناسب را پیدا
              کنید و با خیال راحت سفارش دهید.
            </p>
          </div>
          <div className="relative h-[320px] overflow-hidden rounded-[1.75rem] bg-slate-950/80">
            <Image
              src="/images/category-illustration.svg"
              alt="illustration for category page"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-6">
          <Link
            href="/categories"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-300 hover:text-white"
          >
            بازگشت به دسته‌بندی‌ها
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-slate-200">
            <p className="text-sm text-slate-400">زیرمجموعه‌ها</p>
            <p className="mt-3 text-2xl font-semibold text-white">
              {subcategories.length}
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-slate-200">
            <p className="text-sm text-slate-400">محصولات مرتبط</p>
            <p className="mt-3 text-2xl font-semibold text-white">
              {products.length}
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-slate-200">
            <p className="text-sm text-slate-400">سفارش سریع</p>
            <p className="mt-3 text-2xl font-semibold text-white">
              واتساپ و تماس
            </p>
          </div>
        </div>
      </div>

      <section className="mb-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              زیرمجموعه‌ها
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              انتخاب قطعات تخصصی
            </h2>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {subcategories.map((subcategory) => (
            <Link
              key={subcategory.slug}
              href={subcategory.href}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 transition-transform duration-300 hover:-translate-y-2 hover:border-sky-300/60 hover:bg-slate-950/80 hover:shadow-[0_24px_80px_rgba(14,165,233,0.16)]"
            >
              <img
                src={subcategory.image}
                alt={subcategory.title}
                className="h-48 w-full rounded-[1.75rem] object-cover"
              />
              <div className="mt-6">
                <h3 className="text-2xl font-semibold text-white">
                  {subcategory.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {subcategory.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
            محصولات دسته
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white">
            محصولات منتخب در {category.title}
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 transition-transform duration-300 hover:-translate-y-2 hover:border-sky-300/60 hover:bg-slate-950/80 hover:shadow-[0_24px_80px_rgba(14,165,233,0.16)]"
            >
              <div className="relative h-56 overflow-hidden rounded-[1.75rem] bg-slate-900/80">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-6">
                <p className="text-sm text-sky-300">{product.subcategory}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  {product.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {product.description}
                </p>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <p className="text-lg font-semibold text-white">
                    {product.price.toLocaleString("fa-IR")} تومان
                  </p>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${product.available ? "bg-emerald-500/15 text-emerald-200" : "bg-rose-500/15 text-rose-200"}`}
                  >
                    {product.available ? "موجود" : "ناموجود"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
