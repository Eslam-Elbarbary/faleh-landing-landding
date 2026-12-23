"use client";

import Image from "next/image";
import { Carrot, Droplets, Smartphone, Sprout, Sun, Tractor, Wheat } from "lucide-react";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

/** Short brand moment measured from navigation start — not an artificial wait on slow loads. */
const MIN_VISIBLE_MS = 1700;
/** Never wait longer than this for assets. */
const MAX_WAIT_MS = 3200;

/** Farm motifs orbiting the app on the intro screen. */
const ORBIT_ICONS = [
  { Icon: Wheat, tone: "bg-gold text-green-950 ring-white/30" },
  { Icon: Sprout, tone: "bg-white text-green-800 ring-white/40" },
  { Icon: Tractor, tone: "bg-green-800 text-white ring-white/20" },
  { Icon: Sun, tone: "bg-white text-[#c58a12] ring-white/40" },
  { Icon: Droplets, tone: "bg-green-800 text-white ring-white/20" },
  { Icon: Carrot, tone: "bg-white text-[#d9622b] ring-white/40" },
];

const v = (vars: Record<string, string>) => vars as CSSProperties;

function waitForHeroAsset(): Promise<void> {
  const img = document.querySelector<HTMLImageElement>("img[data-hero-asset]");
  if (!img || img.complete) return Promise.resolve();
  return new Promise((resolve) => {
    img.addEventListener("load", () => resolve(), { once: true });
    img.addEventListener("error", () => resolve(), { once: true });
  });
}

export function Preloader() {
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    let removeTimer: number | undefined;

    const finish = () => {
      if (!root.hasAttribute("data-ready")) root.setAttribute("data-ready", "");
      // unmount after the CSS fade-out completes
      removeTimer = window.setTimeout(() => setMounted(false), 650);
    };

    // Client-side navigation back to "/": the page is already revealed, just clean up.
    if (root.hasAttribute("data-ready")) {
      finish();
      return () => window.clearTimeout(removeTimer);
    }

    let done = false;
    const once = () => {
      if (done) return;
      done = true;
      finish();
    };

    const fontsReady = document.fonts?.ready.then(() => undefined) ?? Promise.resolve();
    const timeout = new Promise<void>((r) => window.setTimeout(r, MAX_WAIT_MS));

    Promise.race([Promise.all([fontsReady, waitForHeroAsset()]), timeout]).then(() => {
      const remaining = Math.max(0, MIN_VISIBLE_MS - performance.now());
      window.setTimeout(once, remaining);
    });

    return () => window.clearTimeout(removeTimer);
  }, []);

  if (!mounted) return null;

  return (
    <div
      id="faleh-preloader"
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#04331c] px-6 text-white"
    >
      <span className="sr-only">جارٍ تحميل تطبيق فالح</span>

      {/* ---------- atmosphere: deep green, warm light, rolling field ---------- */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_40%,#0b6b3c_0%,#064a29_45%,#04331c_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(28%_26%_at_50%_36%,rgba(247,214,120,0.28),transparent_70%)]" />
        <svg className="pl-fade absolute inset-x-0 bottom-0 h-[34vh] w-full" viewBox="0 0 1440 320" preserveAspectRatio="none" style={v({ "--d": "100ms" })}>
          <path d="M0 150 Q360 70 720 135 T1440 110 V320 H0Z" fill="#0b6b3c" opacity="0.45" />
          <path d="M0 210 Q420 140 820 200 T1440 175 V320 H0Z" fill="#086033" opacity="0.7" />
          <path d="M0 262 Q480 222 900 255 T1440 240 V320 H0Z" fill="#064a29" />
          <g stroke="#147746" strokeWidth="3" fill="none" opacity="0.55">
            <path d="M-80 320 L560 236" /><path d="M160 320 L650 238" /><path d="M420 320 L735 240" />
            <path d="M700 320 L810 240" /><path d="M980 320 L885 240" /><path d="M1240 320 L960 240" /><path d="M1520 320 L1040 242" />
          </g>
        </svg>
      </div>

      <div aria-hidden className="relative flex flex-col items-center text-center">
        {/* ---------- stage: orbit of farm icons around the app ---------- */}
        <div className="pl-stage relative">
          {/* rings + spinning gold progress arc */}
          <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 100 100">
            <circle className="pl-fade" style={v({ "--d": "150ms" })} cx="50" cy="50" r="49" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.35" strokeDasharray="0.8 2.2" />
            <circle className="pl-fade" style={v({ "--d": "250ms" })} cx="50" cy="50" r="38" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.3" />
            <g className="pl-arc">
              <circle cx="50" cy="50" r="49" fill="none" stroke="url(#pl-gold)" strokeWidth="0.9" strokeLinecap="round" pathLength="360" strokeDasharray="70 290" />
            </g>
            <defs>
              <linearGradient id="pl-gold" x1="0" x2="1">
                <stop offset="0" stopColor="#f2bf3c" stopOpacity="0" />
                <stop offset="1" stopColor="#f7d678" />
              </linearGradient>
            </defs>
          </svg>

          {/* orbiting agricultural icons */}
          <div className="pl-orbit absolute inset-0">
            {ORBIT_ICONS.map(({ Icon, tone }, i) => {
              const angle = (360 / ORBIT_ICONS.length) * i;
              return (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2 size-0"
                  style={{ transform: `rotate(${angle}deg) translateY(calc(var(--stage) / -2)) rotate(${-angle}deg)` }}
                >
                  <div className="pl-counter absolute top-0 left-0 size-0">
                    <span
                      className={`pl-pop-badge absolute top-0 left-0 flex size-[var(--badge)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl shadow-[0_14px_28px_-10px_rgba(0,0,0,0.6)] ring-1 ${tone}`}
                      style={v({ "--d": `${520 + i * 90}ms` })}
                    >
                      <Icon className="size-[46%]" strokeWidth={1.8} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* the app: a phone with the real Faleh logo booting */}
          <div className="pl-phone absolute top-1/2 left-1/2 w-[var(--phone)] -translate-x-1/2 -translate-y-1/2">
            <div className="relative rounded-[30px] border-[6px] border-[#0d110e] bg-[#0d110e] shadow-[0_40px_70px_-20px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.08)]">
              <div className="relative flex aspect-[9/19] flex-col items-center justify-center overflow-hidden rounded-[24px] bg-[linear-gradient(160deg,#0f7a45_0%,#086033_55%,#064a29_100%)]">
                <span className="absolute top-[3%] left-1/2 h-[4%] w-[34%] -translate-x-1/2 rounded-full bg-[#0b0d0b]" />
                <span className="pl-pulse absolute aspect-square w-[74%] rounded-full border-2 border-gold/50" />
                <span className="pl-pop relative block aspect-square w-[76%]" style={v({ "--d": "420ms", "--o": "center" })}>
                  <Image
                    src="/assets/logo.png"
                    alt=""
                    width={240}
                    height={239}
                    loading="eager"
                    fetchPriority="high"
                    sizes="110px"
                    className="size-full rounded-full shadow-[0_12px_26px_-8px_rgba(0,0,0,0.6)] ring-[3px] ring-white/20"
                  />
                </span>
                {/* in-app splash loading bar */}
                <span className="absolute bottom-[9%] left-1/2 h-[3px] w-[46%] -translate-x-1/2 overflow-hidden rounded-full bg-white/15">
                  <span className="pl-bar block h-full w-1/2 rounded-full bg-gold" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- brand line ---------- */}
        <p className="pl-fade mt-9 text-[46px] leading-none font-extrabold sm:text-[54px]" style={v({ "--d": "700ms" })}>
          فالح
        </p>
        <p className="pl-fade mt-3 text-[17px] font-medium text-white/80 sm:text-lg" style={v({ "--d": "820ms" })}>
          منصتك الزراعية المتكاملة على هاتفك
        </p>
        <p className="pl-fade mt-5 inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3.5 py-1.5 text-[13px] text-white/70 ring-1 ring-white/10" style={v({ "--d": "940ms" })}>
          <Smartphone className="size-4 text-gold" />
          حمّل التطبيق الآن على Android و iOS
        </p>
      </div>
    </div>
  );
}
