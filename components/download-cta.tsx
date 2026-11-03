import Image from "next/image";
import { Bot, ChartNoAxesCombined, ShoppingBasket, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import { AppPhone } from "./app-phone";
import { Reveal } from "./reveal";
import { StoreButtons } from "./store-buttons";

const perks: { icon: LucideIcon; label: string }[] = [
  { icon: ShoppingBasket, label: "سوق زراعي متكامل" },
  { icon: ChartNoAxesCombined, label: "أسعار السوق والطقس" },
  { icon: Bot, label: "مساعد زراعي ذكي" },
];

function SideChip({ icon: Icon, title, text, className }: { icon: LucideIcon; title: string; text: string; className: string }) {
  return (
    <div aria-hidden className={`parallax absolute z-20 hidden lg:block ${className}`} style={{ ["--depth" as string]: 26 } as React.CSSProperties}>
      <div className="float-soft flex items-center gap-3 rounded-chip bg-white py-2.5 ps-2.5 pe-4 shadow-[0_24px_40px_-16px_rgba(0,0,0,0.55)]">
        <span className="flex size-10 items-center justify-center rounded-xl bg-green-100 text-green-800">
          <Icon className="size-5" strokeWidth={1.8} />
        </span>
        <span className="leading-tight whitespace-nowrap">
          <span className="block text-[15px] font-bold text-ink">{title}</span>
          <span className="mt-0.5 block text-[12.5px] text-muted">{text}</span>
        </span>
      </div>
    </div>
  );
}

export function DownloadCta() {
  return (
    <section id="download" aria-labelledby="download-title" className="pt-6 pb-20 lg:pt-24 lg:pb-24">
      <div className="container-site">
        <Reveal>
          <div
            data-parallax-root
            data-spotlight
            data-spotlight-dark
            className="relative isolate rounded-panel bg-green-950 shadow-[0_40px_80px_-30px_rgba(6,74,41,0.6)]"
          >
            {/* ---------- cinematic background (clipped to the panel) ---------- */}
            <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden rounded-panel">
              <Image
                src="/assets/visuals/cta-crops.webp"
                alt=""
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="scale-110 object-cover object-[35%_62%]"
              />
              {/* deep green grade — solid behind the copy (right), opening toward the field (left) */}
              <div className="absolute inset-0 bg-[linear-gradient(to_left,rgba(5,58,32,0.98)_0%,rgba(6,74,41,0.94)_42%,rgba(6,74,41,0.72)_70%,rgba(6,74,41,0.5)_100%)] max-lg:bg-[linear-gradient(to_bottom,rgba(5,58,32,0.98)_0%,rgba(6,74,41,0.92)_55%,rgba(6,74,41,0.6)_100%)]" />
              {/* warm light + contour rings radiating from the phone */}
              <div className="absolute inset-0 bg-[radial-gradient(34%_60%_at_24%_58%,rgba(247,214,120,0.22),transparent_72%)] max-lg:bg-[radial-gradient(60%_40%_at_50%_85%,rgba(247,214,120,0.2),transparent_72%)]" />
              <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_24%_58%,rgba(255,255,255,0.06)_0_1px,transparent_1px_46px)] [mask-image:radial-gradient(42%_70%_at_24%_58%,#000,transparent)] max-lg:hidden" />
              <span className="absolute inset-x-0 top-0 h-px bg-linear-to-l from-white/0 via-white/30 to-white/0" />
            </div>

            <div className="grid items-stretch lg:min-h-[460px] lg:grid-cols-[1.08fr_1fr] 3xl:min-h-[520px] 4xl:min-h-[580px]">
              {/* ---------- copy (right) ---------- */}
              <div className="px-6 pt-12 pb-4 text-center sm:px-10 lg:self-center lg:py-16 lg:pr-16 lg:pl-0 lg:text-right">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-eyebrow text-gold ring-1 ring-white/15">
                  <Smartphone aria-hidden className="size-4" />
                  تطبيق فالح للهواتف الذكية
                </span>
                <h2 id="download-title" className="mt-5 text-section text-white">
                  ابدأ رحلتك الزراعية مع فالح
                </h2>
                <p className="mt-4 text-lead text-white/85">كل احتياجاتك الزراعية أصبحت أقرب إليك.</p>

                <ul className="mt-7 flex flex-wrap justify-center gap-2.5 lg:justify-start">
                  {perks.map(({ icon: Icon, label }) => (
                    <li
                      key={label}
                      className="flex items-center gap-2 rounded-full bg-white/[0.08] px-3.5 py-2 text-[15px] font-medium text-white/95 ring-1 ring-white/15 transition duration-300 ease-soft hover:-translate-y-0.5 hover:bg-white/[0.14] hover:ring-gold/60"
                    >
                      <Icon aria-hidden className="size-[18px] text-gold" strokeWidth={1.8} />
                      {label}
                    </li>
                  ))}
                </ul>

                <StoreButtons variant="light" className="mt-9 justify-center lg:justify-start" />
                <p className="mt-4 text-sm text-white/60">روابط المتاجر الرسمية ستُضاف فور إطلاق التطبيق.</p>
              </div>

              {/* ---------- phone stage (left) ---------- */}
              <div className="relative mx-auto h-[360px] w-full max-w-[420px] sm:h-[400px] lg:h-auto lg:max-w-none">
                {/* glow rings behind the device */}
                <span aria-hidden className="absolute top-[46%] left-1/2 size-[300px] -translate-1/2 rounded-full border border-white/10 lg:size-[400px]" />
                <span aria-hidden className="absolute top-[46%] left-1/2 size-[220px] -translate-1/2 rounded-full border border-white/15 bg-white/[0.03] lg:size-[290px]" />

                {/* the device rises slightly above the banner and is clipped at its bottom edge */}
                <div
                  className="absolute inset-x-0 bottom-0 top-8 lg:-top-[70px]"
                  style={{ clipPath: "inset(-200px -80px 0 -80px round 0 0 32px 32px)" }}
                >
                  <div className="parallax absolute inset-0" style={{ ["--depth" as string]: 12 } as React.CSSProperties}>
                  <AppPhone
                    src="/assets/app-screens/splash.png"
                    alt="شاشة البداية لتطبيق فالح"
                    width={390}
                    height={844}
                    sizes="290px"
                    className="absolute top-0 left-1/2 w-[230px] -translate-x-1/2 -rotate-3 sm:w-[250px] lg:w-[285px] 3xl:w-[320px] 4xl:w-[350px]"
                    frameClassName="shadow-[0_60px_90px_-24px_rgba(0,0,0,0.7),0_18px_34px_-12px_rgba(0,0,0,0.4)]"
                  >
                    {/* splash: the real logo only */}
                    <div className="absolute inset-0 flex items-center justify-center pb-[12%]">
                      <span aria-hidden className="absolute aspect-square w-[78%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.18),transparent)]" />
                      <Image
                        src="/assets/logo.png"
                        alt=""
                        width={240}
                        height={239}
                        sizes="160px"
                        className="relative aspect-square h-auto w-[58%] rounded-full shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)] ring-[5px] ring-white/15"
                      />
                    </div>
                  </AppPhone>
                  </div>
                </div>

                <SideChip icon={ShoppingBasket} title="منتجات زراعية" text="من الشركات والبائعين" className="top-[22%] left-[2%]" />
                <SideChip icon={Wrench} title="مقدمو خدمات" text="زراعة، بيطرة، ونقل" className="bottom-[16%] right-[0%]" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
