"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Bot,
  ChevronLeft,
  ChevronRight,
  CloudSunRain,
  Handshake,
  HandCoins,
  Leaf,
  PlayCircle,
  Store,
  Stethoscope,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { appDestination, appDestinationIsExternal } from "./site-data";

/**
 * The eight features, in the exact order and wording of the page 3 reference
 * image in the client notes (read right → left, top row then bottom row).
 */
const features: { title: string; text: string; icon: LucideIcon; image: string }[] = [
  {
    title: "سوق منتجات الشركات",
    text: "اطلب مستلزماتك من شركات زراعية وبيطرية، وتوصلك لأي مكان في مصر.",
    icon: Store,
    image: "/assets/visuals/feature-marketplace.webp",
  },
  {
    title: "بيع واشترِ من غير عمولة",
    text: "اعرض أرضك ومحصولك ومستلزماتك، وكلّم المشتري أو البائع مباشرة، بدون رسوم ولا عمولة.",
    icon: Handshake,
    image: "/assets/visuals/hero-field-accent.webp",
  },
  {
    title: "بورصة الأسعار",
    text: "تابع أسعار الخضروات والدواجن والمواشي قبل ما تبيع أو تشتري.",
    icon: TrendingUp,
    image: "/assets/visuals/feature-market.webp",
  },
  {
    title: "مقدمو الخدمات",
    text: "دكتور بيطري، مهندس زراعي، فني، سائق، عامل... تلاقي اللي محتاجه في مكان واحد.",
    icon: Stethoscope,
    image: "/assets/visuals/feature-services.webp",
  },
  {
    title: "الطقس والتنبيهات الجوية",
    text: "تابع حالة الطقس وتنبيهات الأمطار والرياح وتقلبات الجو، عشان تعرف قبل ما محصولك يتضرر.",
    icon: CloudSunRain,
    image: "/assets/visuals/cta-crops.webp",
  },
  {
    title: "المساعد الذكي",
    text: "اسأل عن مشكلتك الزراعية واحصل على إجابة تساعدك تاخد قرارك.",
    icon: Bot,
    image: "/assets/visuals/feature-ai.webp",
  },
  {
    title: "الاستثمار الزراعي",
    text: "مساحة لشركات الاستثمار الزراعي لعرض فرصها والتواصل مع المهتمين.",
    icon: HandCoins,
    image: "/assets/visuals/hero-field-accent.webp",
  },
  {
    title: "فالح للتوعية والمعرفة",
    text: "فيديوهات ونصائح وتنبيهات متخصصة في كل نواحي الزراعة على منصات فالح.",
    icon: PlayCircle,
    image: "/assets/visuals/hero-farmer-approved.webp",
  },
];

/** Cards visible at once per breakpoint — drives the pager dots. */
const PER_VIEW = [
  { min: 1280, n: 4 },
  { min: 1024, n: 3 },
  { min: 640, n: 2 },
  { min: 0, n: 1 },
];

function perView(width: number) {
  return PER_VIEW.find((b) => width >= b.min)?.n ?? 1;
}

export function FeaturesGrid() {
  const scroller = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const sync = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    // RTL scrollLeft is negative in spec-compliant browsers — compare distances.
    const pos = Math.abs(el.scrollLeft);
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(pos <= 2);
    setAtEnd(pos >= max - 2);
    const n = perView(window.innerWidth);
    const total = Math.max(1, Math.ceil(features.length / n));
    setPages(total);
    setPage(max <= 2 ? 0 : Math.min(total - 1, Math.round((pos / max) * (total - 1))));
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const scrollByPage = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // RTL: moving to the *next* card means decreasing scrollLeft.
    el.scrollBy({ left: direction * el.clientWidth * -1, behavior: reduced ? "auto" : "smooth" });
  };

  const goToPage = (index: number) => {
    const el = scroller.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const max = el.scrollWidth - el.clientWidth;
    const target = pages > 1 ? (index / (pages - 1)) * max : 0;
    el.scrollTo({ left: -target, behavior: reduced ? "auto" : "smooth" });
  };

  const navButton =
    "inline-flex size-12 items-center justify-center rounded-full bg-white text-green-900 shadow-card ring-1 ring-line transition duration-300 ease-soft hover:bg-green-900 hover:text-white hover:ring-green-900 disabled:pointer-events-none disabled:opacity-35";

  return (
    <section id="features" aria-labelledby="features-title" className="pt-24 pb-14 md:pt-28 md:pb-16">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="features-title"
            eyebrow="جوّه فالح"
            title="إيه اللي هتلاقيه في فالح؟"
            subtitle="من المنتجات للخدمات للأسعار... كل ده على موبايلك."
          />
        </Reveal>

        <div className="mt-10 flex items-center justify-between gap-4 md:mt-12">
          <p className="text-support text-muted">
            <span className="font-bold text-green-800">{features.length}</span> مزايا
            <span className="hidden sm:inline"> — اسحب أو استخدم الأسهم للتنقل</span>
          </p>
          <div className="flex items-center gap-2.5">
            <button type="button" onClick={() => scrollByPage(-1)} disabled={atStart} aria-label="عرض المزايا السابقة" className={navButton}>
              <ChevronRight aria-hidden className="size-5" />
            </button>
            <button type="button" onClick={() => scrollByPage(1)} disabled={atEnd} aria-label="عرض المزايا التالية" className={navButton}>
              <ChevronLeft aria-hidden className="size-5" />
            </button>
          </div>
        </div>

        <ul
          ref={scroller}
          tabIndex={0}
          aria-label="مزايا تطبيق فالح"
          className="feature-rail mt-5 grid grid-flow-col auto-cols-[86%] gap-5 overflow-x-auto overscroll-x-contain pb-3 sm:auto-cols-[calc((100%-1.25rem)/2)] lg:auto-cols-[calc((100%-2.5rem)/3)] xl:auto-cols-[calc((100%-3.75rem)/4)]"
        >
            {
              features.map(({ title, text, icon: Icon, image }, i) => (
                <li key={title} className="snap-start">
                  <article
                    data-spotlight
                    className="group relative flex h-full flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-line transition duration-500 ease-soft hover:-translate-y-1.5 hover:shadow-[0_2px_4px_rgba(16,37,26,0.04),0_30px_60px_-18px_rgba(8,96,51,0.32)] hover:ring-green-600/40"
                  >
                      {/* brand media head: feature photo, subtle dark-green scrim, icon plate */}
                      <div className="relative h-[144px] overflow-hidden bg-green-900">
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-500 ease-soft group-hover:scale-105"
                        />
                        <span
                          aria-hidden
                          className="absolute inset-0 bg-linear-to-t from-green-950/75 via-green-900/25 to-transparent"
                        />
                          <span className="relative z-10 mt-4 mr-5 flex size-[54px] items-center justify-center rounded-2xl bg-white/95 text-green-900 shadow-float transition duration-500 ease-soft group-hover:-rotate-6 group-hover:scale-110">
                            <Icon aria-hidden className="size-7" strokeWidth={1.6} />
                          </span>
                            <span className="absolute bottom-3 left-5 z-10 text-[13px] font-extrabold text-white/80">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                          </div>

                          <div className="flex flex-1 flex-col px-5 pt-5 pb-4">
                            <h3 className="text-card text-ink transition-colors duration-300 group-hover:text-green-800">{title}</h3>
                            <p className="mt-2 flex-1 text-copy text-muted">{text}</p>
                            <a
                              href={appDestination}
                              {...(appDestinationIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                              className="mt-5 inline-flex min-h-11 items-center gap-2.5 self-start rounded-full text-[15.5px] font-bold text-green-800 after:absolute after:inset-0 after:rounded-card after:content-['']"
                              aria-label={`${title} — اكتشف المزيد في تطبيق فالح`}
                            >
                              <span className="flex size-10 items-center justify-center rounded-full bg-green-100 text-green-800 transition duration-300 ease-soft group-hover:bg-green-900 group-hover:text-white">
                                <ArrowLeft aria-hidden className="size-[18px] transition-transform duration-300 ease-soft group-hover:-translate-x-0.5" />
                              </span>
                              <span className="transition-transform duration-300 ease-soft group-hover:-translate-x-1">اكتشف المزيد</span>
                            </a>
                          </div>
                        </article>
                      </li>
          ))}
                    </ul>

                    {pages > 1 && (
                      <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="صفحات المزايا">
                        {Array.from({ length: pages }, (_, i) => (
                          <button
                            key={i}
                            type="button"
                            role="tab"
                            aria-selected={page === i}
                            aria-label={`الصفحة ${i + 1}`}
                            onClick={() => goToPage(i)}
                            className={`h-2.5 rounded-full transition-all duration-300 ease-soft ${page === i ? "w-8 bg-green-800" : "w-2.5 bg-green-200 hover:bg-green-600"
                              }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              );
            }
