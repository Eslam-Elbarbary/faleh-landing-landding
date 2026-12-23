import type { CSSProperties } from "react";
import { AppPhone } from "./app-phone";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const screens = [
  {
    key: "home",
    label: "الرئيسية",
    title: "الشاشة الرئيسية",
    text: "العروض والتصنيفات والأكثر طلبًا في شاشة واحدة.",
    src: "/assets/app-screens/home.png",
    width: 398,
    height: 1184,
    alt: "الشاشة الرئيسية لتطبيق فالح",
  },
  {
    key: "categories",
    label: "التصنيفات",
    title: "جميع التصنيفات",
    text: "من مستلزمات الزراعة والإنتاج الحيواني إلى المنتجات والخدمات البيطرية.",
    src: "/assets/app-screens/categories.png",
    width: 398,
    height: 1121,
    alt: "شاشة جميع التصنيفات في تطبيق فالح",
  },
  {
    key: "products",
    label: "صفحة القسم",
    title: "منتجات القسم",
    text: "تصفّح حسب النوع:",
    /** shown as clearly separated chips, so each filter reads on its own */
    filters: ["الكل", "بيع وشراء", "من الشركات"],
    src: "/assets/app-screens/category-products.png",
    width: 398,
    height: 852,
    alt: "شاشة منتجات قسم الأسمدة مع فلاتر الكل وبيع وشراء ومن الشركات",
  },
] as const;

/** Desktop stair-step placement, reading right → left (RTL). */
const desktopPlacement = [
  "right-[1%] top-[4%] w-[39%] z-30",
  "right-[35%] top-[14%] w-[34%] z-20",
  "right-[64%] top-[24%] w-[34%] z-10",
];

/** Per-device 3D attitude + float timing, so the trio reads as a real stack. */
const deviceMotion: CSSProperties[] = [
  { ["--ry" as string]: "-7deg", ["--rz" as string]: "0.6deg", ["--float-delay" as string]: "0ms", ["--float-dur" as string]: "8s" },
  { ["--ry" as string]: "-12deg", ["--rz" as string]: "2deg", ["--float-delay" as string]: "-2.6s", ["--float-dur" as string]: "9s" },
  { ["--ry" as string]: "-16deg", ["--rz" as string]: "3.2deg", ["--float-delay" as string]: "-5.2s", ["--float-dur" as string]: "10s" },
];

function StepBadge({ n, label }: { n: number; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-green-900 shadow-float ring-1 ring-black/[0.04]">
      <span className="flex size-6 items-center justify-center rounded-full bg-green-900 text-[12.5px] text-white">{n}</span>
      {label}
    </span>
  );
}

export function AppShowcase() {
  return (
    <section id="experience" aria-labelledby="showcase-title" className="pt-10 pb-20 lg:pt-[150px] lg:pb-24">
      <div className="container-site">
        <div data-parallax-root className="relative grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-panel bg-green-050 ring-1 ring-line lg:min-h-[540px] lg:grid-cols-[0.82fr_1.18fr] 3xl:grid-cols-[0.9fr_1.1fr] 3xl:min-h-[600px] lg:overflow-visible">
          {/* panel texture: soft contour rings like ploughed furrows + a warm light */}
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-panel">
            <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_30%_75%,rgba(20,119,70,0.07)_0_1px,transparent_1px_34px)]" />
            <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgba(255,255,255,0.95),transparent_70%)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-green-100/80 to-transparent" />
          </div>

          {/* ---------- Copy (right) ---------- */}
          <Reveal className="relative z-10 px-6 pt-12 pb-8 sm:px-10 lg:self-center lg:py-16 lg:pl-6 lg:pr-16 3xl:pl-10">
            <SectionHeading
              id="showcase-title"
              align="start"
              eyebrow="من داخل التطبيق"
              title="تجربة استخدام سهلة وشاملة"
              subtitle="واجهة بسيطة، تصفح سريع، وشرح واضح لكل احتياجاتك الزراعية والبيطرية."
            />
            <ol className="mt-8 grid gap-2">
              {screens.map((s, i) => (
                <li key={s.key} className="flex items-start gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-white/70">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[15px] font-extrabold text-green-900 shadow-xs ring-1 ring-green-200">
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[18px] font-bold text-ink">{s.title}</span>
                    <span className="mt-0.5 block text-support text-muted">{s.text}</span>
                    {"filters" in s && (
                      <span className="mt-2.5 flex flex-wrap gap-2">
                        {s.filters.map((f, fi) => (
                          <span
                            key={f}
                            className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[14px] font-bold ring-1 ${
                              fi === 0
                                ? "bg-green-900 text-white ring-green-900"
                                : "bg-white text-green-900 ring-green-200"
                            }`}
                          >
                            {f}
                          </span>
                        ))}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* ---------- Desktop: stepped gallery rising out of the panel ---------- */}
          <div className="relative hidden lg:block">
            <div
              className="absolute inset-x-0 bottom-0 -top-[130px] [perspective:1600px]"
              style={{ clipPath: "inset(-120px -40px 0 -40px round 0 0 32px 32px)" }}
            >
              {screens.map((s, i) => (
                <Reveal
                  key={s.key}
                  delay={0.08 * i}
                  className={`parallax absolute ${desktopPlacement[i]}`}
                  style={{ ["--depth" as string]: [20, 13, 8][i] } as CSSProperties}
                >
                  <div className="mb-4 flex justify-center">
                    <StepBadge n={i + 1} label={s.label} />
                  </div>
                  <div className="phone-float [transform-style:preserve-3d]" style={deviceMotion[i]}>
                    <AppPhone
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      pan={s.key === "categories"}
                      sizes="(max-width: 1279px) 24vw, 280px"
                      className="w-full"
                      frameClassName={
                        i === 0
                          ? "shadow-phone"
                          : "shadow-[0_40px_60px_-24px_rgba(0,33,17,0.4),0_12px_24px_-10px_rgba(0,33,17,0.18)]"
                      }
                    />
                    {/* contact shadow that grounds the device on the panel */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -bottom-5 left-1/2 h-5 w-[78%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,40,20,0.3),transparent)] blur-[6px]"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* ---------- Mobile / small tablet: swipeable row ---------- */}
          <div className="relative min-w-0 lg:hidden">
            <ul
              tabIndex={0}
              aria-label="شاشات من تطبيق فالح — اسحب لعرض المزيد"
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pt-2 pb-10 [scrollbar-width:none] sm:px-10 [&::-webkit-scrollbar]:hidden"
            >
              {screens.map((s, i) => (
                <li key={s.key} className="w-[62%] max-w-[240px] shrink-0 snap-center">
                  <div className="mb-3 flex justify-center">
                    <StepBadge n={i + 1} label={s.label} />
                  </div>
                  <AppPhone
                    src={s.src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    sizes="240px"
                    className="w-full"
                    frameClassName="shadow-[0_28px_44px_-20px_rgba(0,33,17,0.45)]"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
