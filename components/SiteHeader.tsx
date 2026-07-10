"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-lg font-semibold text-white">
            آریا قطعات
          </Link>
          <nav className="hidden items-center gap-4 text-sm font-medium text-slate-300 md:flex">
            <Link href="/categories" className="transition hover:text-white">
              دسته‌بندی‌ها
            </Link>
            <Link href="/products" className="transition hover:text-white">
              محصولات
            </Link>
            <Link href="/admin" className="transition hover:text-white">
              پنل مدیریت
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/products"
            className="hidden rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-400 md:inline-flex"
          >
            مشاهده محصولات
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
