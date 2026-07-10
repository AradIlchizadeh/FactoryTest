"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "../../lib/data";
import { Activity, Bolt, Droplet, ShieldCheck } from "lucide-react";

const iconMap = {
  activity: Activity,
  bolt: Bolt,
  droplet: Droplet,
  shield: ShieldCheck,
};

export default function CategoriesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="mb-14 rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-soft backdrop-blur-xl">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
                دسته‌بندی قطعات
              </p>
              <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
                کامل‌ترین مجموعه قطعات یدکی صنعتی
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                پیدا کردن قطعه مناسب دیگر زمان‌بر نیست. هر دسته‌بندی طراحی شده
                تا تجربه سفارش و تامین قطعات صنعتی لوازم خانگی را ساده و سریع
                کند.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
              >
                مشاهده همه محصولات
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-300 hover:text-white"
              >
                بازگشت به خانه
              </Link>
            </div>
          </div>
          <div className="relative h-[320px] overflow-hidden rounded-[2rem] bg-slate-950/80">
            <Image
              src="/images/category-illustration.svg"
              alt="illustration of product categories"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="mt-8 grid gap-4 rounded-[1.75rem] bg-slate-950/80 p-8 text-slate-200">
          <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
            چرا آریا؟
          </p>
          <ul className="space-y-4 text-sm leading-7">
            <li>• تامین قطعات اورجینال و جایگزین با تضمین کیفیت.</li>
            <li>• ارسال سریع به سراسر ایران و پشتیبانی ویژه فروش.</li>
            <li>
              • دسترسی آسان به دسته‌بندی‌های جاروبرقی، لباسشویی، یخچال و کولر.
            </li>
          </ul>
        </div>
      </section>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {categories.map((category) => {
          const Icon = iconMap[category.icon as keyof typeof iconMap];
          return (
            <Link
              key={category.title}
              href={category.href}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 transition-transform duration-300 hover:-translate-y-2 hover:border-sky-300/60 hover:bg-slate-950/80 hover:shadow-[0_24px_80px_rgba(14,165,233,0.16)]"
            >
              <motion.div whileHover={{ y: -6 }} className="h-full">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-900/80 text-sky-300 transition duration-300 group-hover:bg-sky-500/15">
                  <Icon className="h-7 w-7" />
                </div>
                <h2 className="mt-6 text-2xl font-semibold text-white transition-colors duration-300 group-hover:text-sky-300">
                  {category.title}
                </h2>
                <p className="mt-3 text-slate-300 transition-colors duration-300 group-hover:text-slate-100">
                  {category.description}
                </p>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
