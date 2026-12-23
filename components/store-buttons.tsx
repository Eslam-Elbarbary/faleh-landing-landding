import { storeLinks } from "./site-data";

/** Single source of truth for the download call to action. */
const DOWNLOAD_LABEL = "حمّل التطبيق الآن";

export function AppleGlyph({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-current ${className}`}>
      <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.33-3.55ZM14.18 6.13c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.58-2.57 1.32-.56.65-1.06 1.69-.92 2.69.98.08 1.98-.5 2.58-1.23Z" />
    </svg>
  );
}

export function PlayGlyph({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path fill="#00d7fe" d="M3.6 2.2c-.26.27-.4.69-.4 1.24v17.12c0 .55.14.97.4 1.24l.07.06 9.6-9.6v-.22l-9.6-9.6-.07.06Z" />
      <path fill="#ffce00" d="m16.47 15.46-3.2-3.2v-.22l3.2-3.2.07.04 3.79 2.15c1.08.62 1.08 1.62 0 2.24l-3.79 2.15-.07.04Z" />
      <path fill="#ff3a44" d="M16.54 15.42 13.27 12.15 3.6 21.8c.36.38.95.43 1.62.05l11.32-6.43" />
      <path fill="#48ff48" d="M16.54 8.88 5.22 2.45C4.55 2.07 3.96 2.12 3.6 2.5l9.67 9.65 3.27-3.27Z" />
    </svg>
  );
}

type Variant = "dark" | "light";

function StoreButton({
  href,
  glyph,
  store,
  variant,
  compactAtLg = false,
}: {
  href: string | null;
  glyph: React.ReactNode;
  store: string;
  variant: Variant;
  /** tighter sizing between 1024–1279px, where the hero copy column is narrow */
  compactAtLg?: boolean;
}) {
  const available = Boolean(href);
  const base =
    "group relative inline-flex min-h-[66px] min-w-[210px] items-center gap-3.5 overflow-hidden rounded-[18px] ps-4 pe-6 py-2.5 transition duration-300 ease-soft hover:-translate-y-1 focus-visible:-translate-y-1";
  const color =
    variant === "dark"
      ? "bg-[linear-gradient(180deg,#1a211c_0%,#070a08_100%)] text-white ring-1 ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_34px_-14px_rgba(0,0,0,0.55)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_40px_-14px_rgba(8,96,51,0.6)]"
      : "bg-white text-ink ring-1 ring-black/5 shadow-[0_18px_34px_-14px_rgba(0,0,0,0.5)] hover:shadow-[0_26px_44px_-14px_rgba(0,0,0,0.6)]";
  const tile = variant === "dark" ? "bg-white/[0.08] ring-1 ring-white/10" : "bg-green-050 ring-1 ring-green-200/70";
  const className = `${base} ${color} ${compactAtLg ? "lg:max-xl:min-w-[186px] lg:max-xl:gap-2.5 lg:max-xl:ps-3 lg:max-xl:pe-4" : ""} 3xl:min-h-[72px] 3xl:min-w-[230px]`;
  const label = `حمّل فالح من ${store}`;

  const content = (
    <>
      {/* sheen sweep on hover */}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/15 opacity-0 transition-all duration-700 ease-soft group-hover:left-[120%] group-hover:opacity-100" />
      <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${tile}`}>{glyph}</span>
      <span className="flex flex-col items-start leading-tight">
        <span className="text-[12.5px] font-medium whitespace-nowrap opacity-75">{DOWNLOAD_LABEL}</span>
        <span dir="ltr" className="mt-0.5 text-[20px] font-bold">
          {store}
        </span>
      </span>
    </>
  );

  // Without a verified store URL the button keeps its design but stays
  // non-navigable, so no fabricated link is ever shipped.
  if (!available) {
    return (
      <button type="button" disabled aria-label={label} className={`${className} disabled:cursor-not-allowed`}>
        {content}
      </button>
    );
  }

  return (
    <a href={href as string} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {content}
    </a>
  );
}

export function StoreButtons({
  variant = "dark",
  className = "",
  compactAtLg = false,
}: {
  variant?: Variant;
  className?: string;
  compactAtLg?: boolean;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <StoreButton href={storeLinks.googlePlay} glyph={<PlayGlyph className="size-7" />} store="Google Play" variant={variant} compactAtLg={compactAtLg} />
      <StoreButton href={storeLinks.appStore} glyph={<AppleGlyph className="size-7" />} store="App Store" variant={variant} compactAtLg={compactAtLg} />
    </div>
  );
}

/**
 * Compact store buttons for the sticky header.
 * Label shown when there is room (sm–md and xl+); icon-only on phones and at lg,
 * where the full navigation needs the space.
 */
function HeaderStoreButton({ href, glyph, store }: { href: string | null; glyph: React.ReactNode; store: string }) {
  const available = Boolean(href);
  const label = `حمّل فالح من ${store}`;
  const className =
    "group relative inline-flex h-11 min-w-11 items-center justify-center gap-2 overflow-hidden rounded-[14px] bg-[linear-gradient(180deg,#1a211c_0%,#070a08_100%)] px-2.5 text-white ring-1 ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_22px_-10px_rgba(0,0,0,0.6)] transition duration-300 ease-soft hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_16px_28px_-12px_rgba(8,96,51,0.7)] sm:h-12 sm:ps-3 sm:pe-4 md:px-2.5 xl:ps-3 xl:pe-4";

  const content = (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/15 opacity-0 transition-all duration-700 ease-soft group-hover:left-[120%] group-hover:opacity-100" />
      {glyph}
      <span className="hidden flex-col items-start leading-none sm:flex md:hidden xl:flex">
        <span className="text-[10.5px] font-medium whitespace-nowrap opacity-70">{DOWNLOAD_LABEL}</span>
        <span dir="ltr" className="mt-1 text-[15px] font-bold whitespace-nowrap">
          {store}
        </span>
      </span>
    </>
  );

  if (!available) {
    return (
      <button type="button" disabled aria-label={label} className={`${className} disabled:cursor-not-allowed`}>
        {content}
      </button>
    );
  }

  return (
    <a href={href as string} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>
      {content}
    </a>
  );
}

export function HeaderStoreButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <HeaderStoreButton href={storeLinks.googlePlay} glyph={<PlayGlyph className="size-6 shrink-0" />} store="Google Play" />
      <HeaderStoreButton href={storeLinks.appStore} glyph={<AppleGlyph className="size-6 shrink-0" />} store="App Store" />
    </div>
  );
}
