import Image from "next/image";
import Link from "next/link";
import {
  getProductsForSubcategory,
  getSubcategoryBySlug,
  products,
  subcategories,
} from "../../lib/data";

type ProductsPageProps = {
  searchParams: {
    subcategory?: string;
  };
};

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  const subcategorySlug = searchParams.subcategory;
  const filteredProducts = subcategorySlug
    ? getProductsForSubcategory(subcategorySlug)
    : products;
  const subcategory = subcategorySlug
    ? getSubcategoryBySlug(subcategorySlug)
    : null;
  const title = subcategory ? `${subcategory.title} در آریا` : "همه محصولات";
  const description = subcategory
    ? `محصولات مرتبط با ${subcategory.title} را در دسته‌بندی ${subcategory.categorySlug} مشاهده کنید.`
    : "لیست کامل محصولات موجود در آریا قطعات صنعتی.";

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_0.9fr] items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              فروشگاه قطعات
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-white">{title}</h1>
            <p className="mt-4 max-w-2xl text-slate-300">{description}</p>
          </div>
          <div className="relative h-56 overflow-hidden rounded-[1.75rem] bg-slate-950/80">
            <Image
              src="/images/product-hero.svg"
              alt="illustration of product catalog"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {subcategorySlug ? (
            <span className="inline-flex items-center rounded-full border border-sky-300/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-200">
              جستجو برای زیرمجموعه: {subcategory?.title || subcategorySlug}
            </span>
          ) : null}
          <Link
            href="/products"
            className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-900/90"
          >
            نمایش همه محصولات
          </Link>
        </div>
      </div>

      <section className="mb-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              زیرمجموعه‌های محبوب
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              فیلتر سریع بر اساس کاربرد
            </h2>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          {subcategories.slice(0, 8).map((item) => (
            <Link
              key={item.slug}
              href={`/products?subcategory=${item.slug}`}
              className="inline-flex items-center rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-300/60 hover:bg-slate-900/90 hover:text-white"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </section>

      {filteredProducts.length === 0 ? (
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-12 text-center text-slate-300">
          <p className="text-xl font-semibold text-white">محصولی یافت نشد</p>
          <p className="mt-3 text-sm">
            هیچ محصولی با این زیرمجموعه پیدا نشد. لطفا دوباره تلاش کنید.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
          >
            مشاهده همه محصولات
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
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
                <h2 className="mt-3 text-2xl font-semibold text-white">
                  {product.name}
                </h2>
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
      )}
    </main>
  );
}
