import Image from "next/image";

type AppPhoneProps = {
  src: string;
  alt: string;
  /** Intrinsic pixel size of the screenshot */
  width: number;
  height: number;
  /** Placement / size / transform of the device (applied to the outer wrapper) */
  className?: string;
  /** Extra classes for the device body (e.g. a custom shadow) */
  frameClassName?: string;
  preload?: boolean;
  /** Gently pan tall screenshots so their full content is shown */
  pan?: boolean;
  /** Marks the screenshot the intro preloader waits for */
  heroAsset?: boolean;
  sizes?: string;
  children?: React.ReactNode;
};

/** Visible screen aspect of the device (close to a modern 6.1" phone). */
const SCREEN_RATIO = 398 / 862;

/**
 * A CSS-built device frame around an original, untouched app screenshot.
 * The screenshot keeps its full width; tall screens can pan vertically.
 */
export function AppPhone({
  src,
  alt,
  width,
  height,
  className = "",
  frameClassName = "shadow-phone",
  preload = false,
  pan = false,
  heroAsset = false,
  sizes = "(max-width: 768px) 60vw, 300px",
  children,
}: AppPhoneProps) {
  const imageRatio = width / height;
  const isTall = imageRatio < SCREEN_RATIO - 0.01;
  // how far (as % of the image's own height) to pan so the bottom becomes visible
  const panDistance = isTall ? `-${(1 - imageRatio / SCREEN_RATIO) * 100}%` : "0%";

  return (
    <div className={/\b(absolute|fixed)\b/.test(className) ? className : `relative ${className}`}>
      <div
        className={`relative w-full rounded-[46px] border-[8px] border-[#111512] bg-[#111512] ring-1 ring-black/40 ${frameClassName}`}
      >
        {/* metallic rim highlight */}
        <span aria-hidden className="pointer-events-none absolute -inset-[8px] rounded-[46px] ring-1 ring-inset ring-white/10" />
        {/* side buttons */}
        <span aria-hidden className="absolute -right-[11px] top-[22%] h-14 w-[3px] rounded-r bg-[#262b27]" />
        <span aria-hidden className="absolute -left-[11px] top-[18%] h-8 w-[3px] rounded-l bg-[#262b27]" />
        <span aria-hidden className="absolute -left-[11px] top-[27%] h-12 w-[3px] rounded-l bg-[#262b27]" />

        <div className="relative overflow-hidden rounded-[38px] bg-[#fafafa]" style={{ aspectRatio: `${SCREEN_RATIO}` }}>
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            preload={preload}
            sizes={sizes}
            data-hero-asset={heroAsset ? "" : undefined}
            className={`block h-auto w-full ${pan && isTall ? "screen-pan" : ""}`}
            style={pan && isTall ? ({ ["--pan-distance" as string]: panDistance } as React.CSSProperties) : undefined}
          />
          {children}
          {/* dynamic island */}
          <span
            aria-hidden
            className="absolute left-1/2 top-[1.5%] h-[3.1%] w-[29%] -translate-x-1/2 rounded-full bg-[#0b0d0b]"
          />
          {/* glass sheen */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_30%)]"
          />
        </div>
      </div>
    </div>
  );
}
