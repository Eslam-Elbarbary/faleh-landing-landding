"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "./site-data";
import { HeaderStoreButtons } from "./store-buttons";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the section currently in view
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        solid
          ? "border-b border-line/80 bg-white/85 shadow-[0_6px_24px_rgba(12,83,49,0.06)] backdrop-blur-md"
          : "border-b border-transparent bg-white/40 backdrop-blur-[2px]"
      }`}
    >
      <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-4">
        <a href="#home" className="flex shrink-0 items-center rounded-full" aria-label="فالح — الصفحة الرئيسية">
          <Image
            src="/assets/logo.png"
            alt=""
            width={240}
            height={239}
            sizes="68px"
            className="size-14 rounded-full shadow-[0_6px_16px_rgba(6,69,41,0.28)] ring-2 ring-white sm:size-[64px] 4xl:size-[72px]"
          />
        </a>

        <nav aria-label="التنقل الرئيسي" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`nav-link inline-flex min-h-11 items-center rounded-full px-3.5 text-[16px] font-medium transition-colors duration-200 xl:px-4 3xl:px-5 3xl:text-[17px] ${
                      isActive ? "bg-green-100 font-bold text-green-900" : "text-ink hover:text-green-800"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <HeaderStoreButtons />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-green-900 ring-1 ring-line transition hover:bg-green-100 lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {/* reading progress (scroll-driven; hidden where unsupported) */}
      <span aria-hidden className="scroll-progress absolute inset-x-0 bottom-0 h-[2px] origin-right bg-linear-to-l from-green-700 via-green-600 to-gold" />

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-white/95 backdrop-blur-md lg:hidden"
      >
        <nav aria-label="قائمة الجوال" className="container-site py-3">
          <ul className="grid gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-12 items-center rounded-xl px-4 text-base font-bold ${
                    active === link.href ? "bg-green-100 text-green-900" : "text-ink hover:bg-green-050"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
