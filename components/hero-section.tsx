import Image from "next/image";
import { ChartNoAxesCombined, Leaf, Sparkles, Stethoscope } from "lucide-react";
import type { CSSProperties } from "react";
import { AppPhone } from "./app-phone";
import { BrandWordmark } from "./brand-wordmark";
import { StoreButtons } from "./store-buttons";

/** Stagger helper for the CSS entrance choreography (see globals.css). */
const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as CSSProperties;
/** Stagger + parallax depth (px of drift at the edge of the hero). */
const dp = (ms: number, depth: number) => ({ ["--d" as string]: `${ms}ms`, ["--depth" as string]: depth }) as CSSProperties;

function FloatingChip({
  icon,
  title,
  text,
  className,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  className: string;
  delay: number;
}) {
  return (
    <div aria-hidden className={`hero-in parallax absolute z-20 ${className}`} style={dp(delay, 34)}>
      <div className="float-soft flex items-center gap-3 rounded-chip bg-white/95 py-2.5 ps-2.5 pe-4 shadow-float ring-1 ring-black/[0.04] backdrop-blur">
        <span className="flex size-10 items-center justify-center rounded-xl bg-green-100 text-green-800">{icon}</span>
        <span className="leading-tight whitespace-nowrap">
          <span className="block text-[15px] font-bold text-ink">{title}</span>
          <span className="mt-0.5 block text-[12.5px] text-muted">{text}</span>
        </span>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="home" data-parallax-root aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-warm-white pt-[var(--header-h)]">
      {/* ---------- Atmosphere: warm light, pale green bloom, field band ---------- */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_28%_42%,rgba(214,238,222,0.85)_0%,rgba(234,246,238,0.35)_55%,transparent_80%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(38%_42%_at_88%_8%,rgba(247,214,120,0.22)_0%,transparent_70%)]" />
        <div
          className="hero-in-fade absolute inset-x-0 bottom-0 h-[260px] sm:h-[300px] lg:h-[340px] 3xl:h-[400px]"
          style={{
            ...d(200),
            maskImage: "linear-gradient(to top, transparent 0%, #000 28%, rgba(0,0,0,0.85) 55%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to top, transparent 0%, #000 28%, rgba(0,0,0,0.85) 55%, transparent 100%)",
          }}
        >
          <Image
            src="/assets/visuals/hero-field-accent.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[50%_78%] opacity-55"
          />
        </div>
        {/* fine leaf watermark near the copy */}
        <Leaf className="absolute top-[18%] right-[3%] size-40 -rotate-12 text-green-700/[0.05]" strokeWidth={1} />
      </div>

      <div className="container-site grid items-center gap-2 pt-8 pb-36 lg:grid-cols-[46fr_54fr] lg:gap-8 lg:pt-6 lg:pb-32 lg:min-h-[720px] xl:min-h-[740px] 3xl:min-h-[820px] 4xl:min-h-[900px] 4xl:pb-40">
        {/* ================= Copy (right in RTL) ================= */}
        <div className="relative z-10 text-center lg:text-right">
          <span
            className="hero-in inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-eyebrow text-green-800 shadow-xs ring-1 ring-green-200/70"
            style={d(0)}
          >
            <Sparkles aria-hidden className="size-4 text-gold" />
            أكبر منصة زراعية وبيطرية في مصر
          </span>

          <h1 id="hero-title" className="mt-6">
            {/* the name is drawn exactly as it appears in the official logo */}
            <span
              className="hero-in relative mx-auto block w-[210px] max-w-full sm:w-[240px] lg:mx-0 lg:w-[300px] 3xl:w-[340px]"
              style={d(90)}
            >
              <BrandWordmark preload />
              <svg
                viewBox="0 0 64 48"
                aria-hidden
                className="absolute -top-3 -left-9 size-11 text-green-600 lg:-left-12 lg:size-14"
              >
                <path d="M8 44C20 30 34 22 56 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <path d="M56 4C38 2 26 12 30 28 46 30 58 20 56 4Z" fill="currentColor" />
              </svg>
            </span>
            <span className="hero-in mt-5 block text-hero text-ink" style={d(180)}>
              <span className="block">كل اللي مزرعتك محتاجاه...</span>
              <span className="relative inline-block text-green-800">
                في مكان واحد
                <svg
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  aria-hidden
                  className="absolute inset-x-0 -bottom-1.5 h-2.5 w-full text-gold"
                >
                  <path d="M3 8C55 3 140 2 197 6" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </h1>

          <p className="hero-in mx-auto mt-6 max-w-[520px] text-lead text-body lg:mx-0" style={d(280)}>
            من مستلزمات الزراعة والدواجن والمواشي إلى الأدوية والخدمات البيطرية، فالح يجمع احتياجات نشاطك في منصة واحدة.
          </p>

          <div className="hero-in mt-9" style={d(380)}>
            <StoreButtons compactAtLg className="justify-center lg:justify-start" />
          </div>
        </div>

        {/* ================= Product showcase (left in RTL) ================= */}
        <div className="relative mx-auto mt-10 w-full max-w-[420px] sm:max-w-[480px] lg:mt-0 lg:max-w-none">
          <div className="relative aspect-[360/470] lg:aspect-[640/610]">
            {/* farmer — supporting, far-left, softly masked behind the devices */}
            <div
              aria-hidden
              className="hero-in-fade parallax absolute top-[-9%] left-[-34%] hidden h-[118%] w-[66%] lg:block"
              style={{
                ...dp(450, -10),
                maskImage: "radial-gradient(closest-side at 52% 44%, #000 52%, rgba(0,0,0,0.55) 76%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(closest-side at 52% 44%, #000 52%, rgba(0,0,0,0.55) 76%, transparent 100%)",
              }}
            >
              {/* approved character supplied with the client notes (page 2 reference) */}
              <Image
                src="/assets/visuals/hero-farmer-approved.webp"
                alt=""
                fill
                sizes="40vw"
                className="object-cover object-[34%_24%] opacity-90 saturate-[0.95]"
              />
            </div>

            {/* soft light pool + ground shadow anchoring the cluster */}
            <span
              aria-hidden
              className="absolute top-[8%] left-[20%] h-[78%] w-[78%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.9),rgba(255,255,255,0))] max-lg:left-[5%] max-lg:w-[90%]"
            />
            <span
              aria-hidden
              className="absolute bottom-[0.5%] left-[30%] h-[7%] w-[66%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,40,20,0.32),transparent)] blur-md max-lg:left-[8%] max-lg:w-[84%]"
            />

            {/* left / back: all categories */}
            <div className="hero-in-phone parallax absolute top-[14%] left-[27%] hidden w-[31%] lg:block" style={dp(560, 14)}>
              <AppPhone
                src="/assets/app-screens/categories.png"
                alt="شاشة جميع التصنيفات في تطبيق فالح"
                width={398}
                height={1121}
                sizes="210px"
                className="w-full [transform:perspective(1400px)_rotateY(16deg)_rotate(-6deg)]"
              />
            </div>

            {/* right / back: category products */}
            <div
              className="hero-in-phone parallax absolute top-[12%] left-[52%] w-[44%] lg:top-[14%] lg:left-[71%] lg:w-[31%]"
              style={dp(640, 16)}
            >
              <AppPhone
                src="/assets/app-screens/category-products.png"
                alt="شاشة منتجات قسم الأسمدة في تطبيق فالح"
                width={398}
                height={852}
                sizes="(max-width: 767px) 44vw, 210px"
                className="w-full [transform:perspective(1400px)_rotateY(-16deg)_rotate(6deg)]"
              />
            </div>

            {/* center / front: home — the product hero */}
            <div className="hero-in-phone parallax absolute top-[1%] left-[5%] z-10 w-[58%] lg:top-[2%] lg:left-[45%] lg:w-[39%]" style={dp(480, 24)}>
              <AppPhone
                src="/assets/app-screens/home.png"
                alt="الشاشة الرئيسية لتطبيق فالح: العروض والتصنيفات والأكثر طلبًا"
                width={398}
                height={1184}
                preload
                heroAsset
                pan
                sizes="(max-width: 767px) 58vw, 270px"
                className="w-full"
                frameClassName="shadow-[0_60px_90px_-28px_rgba(0,33,17,0.55),0_20px_36px_-10px_rgba(0,33,17,0.25)]"
              />
            </div>

            {/* floating product chips — editorial labels, no live values */}
            <FloatingChip
              className="top-[56%] left-[2%] hidden lg:block"
              delay={900}
              icon={<ChartNoAxesCombined aria-hidden className="size-5" strokeWidth={1.8} />}
              title="بورصة الأسعار"
              text="تابع الأسعار أولًا بأول"
            />
            <FloatingChip
              className="bottom-[3%] left-[70%] hidden xl:block"
              delay={1000}
              icon={<Stethoscope aria-hidden className="size-5" strokeWidth={1.8} />}
              title="خدمات بيطرية"
              text="دكتور بيطري ومهندس زراعي"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
