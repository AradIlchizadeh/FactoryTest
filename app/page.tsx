"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  categories,
  featuredProducts,
  metrics,
  testimonials,
  partners,
  faqs,
} from "../lib/data";
import { Activity, Bolt, Droplet, ShieldCheck, Sparkles } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";

const iconMap: Record<string, typeof Activity> = {
  activity: Activity,
  bolt: Bolt,
  droplet: Droplet,
  shield: ShieldCheck,
};

function formatPrice(value: number) {
  return value.toLocaleString("fa-IR") + " تومان";
}

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <header className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              آریا قطعات صنعتی
            </p>
            <p className="mt-2 text-base text-slate-300">
              قطعات یدکی صنعتی لوازم خانگی با کیفیت و ارسال سریع
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-sky-300"
            >
              پنل مدیریت
            </Link>
            <ThemeToggle />
          </div>
        </header>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-slate-100 ring-1 ring-white/10 backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-sky-300" />
              مجموعه پیشرو در قطعات صنعتی لوازم خانگی
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              تامین قطعات یدکی صنعتی برای جاروبرقی، لباسشویی، یخچال و کولر
            </h1>
            <p className="max-w-2xl text-base text-slate-200 sm:text-lg">
              تولید قطعات با کیفیت، موجودی فوری و پشتیبانی فنی تخصصی برای
              کسب‌وکارها و تعمیرگاه‌های لوازم خانگی.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="#categories"
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
              >
                مشاهده دسته‌بندی‌ها
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-300 hover:text-white"
              >
                دریافت پیش‌فاکتور
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
                >
                  <p className="text-3xl font-semibold text-white">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-2xl"
          >
            <div className="relative mb-6 h-[320px] overflow-hidden rounded-[2rem] bg-slate-950/80">
              <Image
                src="/images/hero-illustration.svg"
                alt="تصویر نمایشی قطعات صنعتی"
                fill
                className="object-cover"
              />
            </div>
            <div className="rounded-[1.75rem] bg-slate-950/80 p-6 text-slate-100 shadow-xl">
              <p className="text-sm text-sky-300">پیشنهاد ویژه این هفته</p>
              <h2 className="mt-4 text-2xl font-semibold">
                پکیج کامل قطعات یخچال‌های ایرانی
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                موجود در انبار با ارسال فوری به سراسر کشور.
              </p>
              <div className="mt-6 grid gap-4">
                <div className="rounded-3xl bg-slate-900/70 p-4">
                  <p className="text-sm text-slate-400">کد محصول</p>
                  <p className="mt-2 text-lg font-semibold">YKH-2501</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-900/70 p-4">
                    <p className="text-sm text-slate-400">موجودی</p>
                    <p className="mt-2 text-lg font-semibold">بیش از ۱۲۰</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/70 p-4">
                    <p className="text-sm text-slate-400">قیمت</p>
                    <p className="mt-2 text-lg font-semibold">
                      {formatPrice(365000)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="categories"
        className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
      >
        <div className="mb-12 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              دسته‌بندی محصولات
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              محصولات ما
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-sm font-semibold text-sky-300 hover:text-white"
          >
            مشاهده همه دسته‌بندی‌ها
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap];
            return (
              <Link
                key={category.title}
                href={category.href}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 transition-transform duration-300 hover:-translate-y-2 hover:border-sky-300/60 hover:bg-slate-950/80 hover:shadow-[0_20px_60px_rgba(14,165,233,0.18)]"
              >
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-900/80 text-sky-300 transition duration-300 group-hover:bg-sky-500/15">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-white transition-colors duration-300 group-hover:text-sky-300">
                  {category.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300 transition-colors duration-300 group-hover:text-slate-100">
                  {category.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              چرا آریا؟
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white">
              انتخاب برتر برای تامین قطعات صنعتی
            </h2>
            <p className="mt-4 text-slate-300">
              ما ترکیبی از سابقه صنعتی، کنترل کیفیت دقیق و ارسال سریع را برای
              مشتریان حرفه‌ای فراهم می‌کنیم.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950/70 p-5">
                <p className="text-xl font-semibold text-white">
                  ۷ روز تضمین بازگشت
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  تضمین کیفیت و تعویض سریع قطعات معیوب.
                </p>
              </div>
              <div className="rounded-3xl bg-slate-950/70 p-5">
                <p className="text-xl font-semibold text-white">
                  پشتیبانی تخصصی
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  مشاوره فنی برای انتخاب بهترین قطعه و مدل.
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "کیفیت تضمینی",
              "موجودی گسترده",
              "ارسال سراسری",
              "قیمت رقابتی",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6 text-slate-100"
              >
                <p className="text-lg font-semibold">{item}</p>
                <p className="mt-2 text-sm text-slate-400">
                  لورم ایپسوم متن ساختگی برای توضیح خدمات و مزیت‌های ما.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              محصولات منتخب
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              محصولات محبوب
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-sky-300 hover:text-white"
          >
            مشاهده همه محصولات
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <motion.article
              key={product.code}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-soft transition"
            >
              <div className="relative h-64 overflow-hidden bg-slate-900/80">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-sky-300">{product.category}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {product.description}
                </p>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <p className="text-lg font-semibold text-white">
                    {formatPrice(product.price)}
                  </p>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${product.available ? "bg-emerald-500/15 text-emerald-200" : "bg-rose-500/15 text-rose-200"}`}
                  >
                    {product.available ? "موجود" : "ناموجود"}
                  </span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center justify-center rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-400"
                  >
                    درخواست پیش‌فاکتور
                  </Link>
                  <Link
                    href="https://wa.me/989123456789"
                    className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-sky-300"
                  >
                    واتساپ
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 xl:grid-cols-[0.9fr_0.7fr]">
          <div className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              نظرات مشتریان
            </p>
            <div className="grid gap-6">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="rounded-3xl bg-slate-950/80 p-6 text-slate-200"
                >
                  <p className="text-sm text-slate-400">
                    “{testimonial.comment}”
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-slate-800" />
                    <div>
                      <p className="font-semibold text-white">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-slate-400">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              همکاران
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {partners.map((partner) => (
                <div
                  key={partner}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-center text-sm text-slate-200"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              پرسش‌های متداول
            </p>
            <div className="mt-6 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 p-5"
                >
                  <summary className="cursor-pointer text-base font-semibold text-white">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
          <div
            id="contact"
            className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              تماس با ما
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              درخواست مشاوره یا پیش‌فاکتور
            </h2>
            <p className="mt-4 text-slate-300">
              فرم زیر را پر کنید تا تیم فروش ما در اسرع وقت با شما تماس بگیرد.
            </p>
            <form className="mt-8 space-y-4">
              <input
                type="text"
                placeholder="نام و نام خانوادگی"
                className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-4 text-slate-100 outline-none transition focus:border-sky-400"
              />
              <input
                type="tel"
                placeholder="شماره تماس"
                className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-4 text-slate-100 outline-none transition focus:border-sky-400"
              />
              <textarea
                rows={4}
                placeholder="پیام شما"
                className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-4 text-slate-100 outline-none transition focus:border-sky-400"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-sky-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-sky-400"
              >
                ارسال پیام
              </button>
            </form>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/80 p-5 text-slate-200">
                <p className="text-sm text-slate-400">آدرس</p>
                <p className="mt-2 text-sm">خیابان انقلاب، تهران</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5 text-slate-200">
                <p className="text-sm text-slate-400">تلفن</p>
                <p className="mt-2 text-sm">۰۲۱-۲۲۳۳۴۴۵۵</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5 text-slate-200">
                <p className="text-sm text-slate-400">واتساپ</p>
                <p className="mt-2 text-sm">۰۹۱۲-۱۲۳۴۵۶۷</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5 text-slate-200">
                <p className="text-sm text-slate-400">پشتیبانی</p>
                <p className="mt-2 text-sm">support@aria-parts.ir</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950/80 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">آریا قطعات صنعتی</p>
            <p className="mt-2 text-sm text-slate-400">
              تولید و عرضه قطعات یدکی لوازم خانگی صنعتی با موجودی فوری و ارسال
              به سراسر ایران.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <span>حقوق ۱۴۰۵ ©</span>
            <span>شرایط استفاده</span>
            <span>حریم خصوصی</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
