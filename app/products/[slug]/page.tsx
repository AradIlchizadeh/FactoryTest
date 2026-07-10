import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "../../../lib/data";

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-6 text-sm text-slate-400">
        <Link href="/" className="text-slate-300 transition hover:text-white">
          خانه
        </Link>
        <span className="mx-2">/</span>
        <Link
          href="/products"
          className="text-slate-300 transition hover:text-white"
        >
          محصولات
        </Link>
        <span className="mx-2">/</span>
        <span className="text-white">{product.name}</span>
      </div>

      <div className="mb-10 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl">
        <div className="relative h-[320px] overflow-hidden rounded-[1.75rem] bg-slate-950/80">
          <Image
            src="/images/product-hero.svg"
            alt="تصویر معرفی محصول"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="grid gap-10 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
                {product.subcategory}
              </p>
              <h1 className="mt-3 text-4xl font-semibold text-white">
                {product.name}
              </h1>
              <p className="mt-4 text-slate-300">{product.description}</p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-300 hover:text-white"
            >
              بازگشت به محصولات
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.7fr_0.3fr]">
            <div className="rounded-[1.75rem] bg-slate-950/80 p-6">
              <h2 className="text-2xl font-semibold text-white">
                جزئیات محصول
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {product.specs.map((spec) => (
                  <li
                    key={spec}
                    className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">دسته‌بندی</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {product.categorySlug}
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">زیرمجموعه</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {product.subcategory}
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-[1.75rem] bg-slate-950/80 p-6 text-slate-200">
              <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
                کد محصول
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                {product.code}
              </p>
              <div className="mt-6 space-y-4">
                <div className="rounded-3xl bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">قیمت</p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {product.price.toLocaleString("fa-IR")} تومان
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">وضعیت</p>
                  <p
                    className={`mt-2 text-lg font-semibold ${product.available ? "text-emerald-300" : "text-rose-300"}`}
                  >
                    {product.available ? "موجود" : "ناموجود"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl">
            <div className="relative h-96 overflow-hidden rounded-[1.75rem] bg-slate-900/80">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              تماس سریع
            </p>
            <p className="mt-4 text-slate-300">
              برای سفارش این محصول با ما تماس بگیرید یا پیام واتساپ ارسال کنید.
            </p>
            <a
              href="https://wa.me/989123456789"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
            >
              ارسال پیام واتساپ
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
