import { socialGlyphs } from "./social-icons";
import { socialLinks, socialMeta, type SocialKey } from "./site-data";

/**
 * One social entry. When no verified URL is configured for a platform the icon
 * is rendered as a non-interactive, clearly labelled "قريبًا" chip instead of a
 * link that goes nowhere.
 */
function SocialItem({
  entryKey,
  label,
  className,
  pendingClassName,
  children,
}: {
  entryKey: SocialKey;
  label: string;
  className: string;
  pendingClassName: string;
  children: React.ReactNode;
}) {
  const href = socialLinks[entryKey];

  if (!href) {
    return (
      <span
        aria-label={`${label} — قريبًا`}
        title={`${label} — سيُضاف الرابط قريبًا`}
        aria-disabled="true"
        className={`${className} ${pendingClassName} cursor-default`}
      >
        {children}
      </span>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`فالح على ${label}`} className={className}>
      {children}
    </a>
  );
}

/** The four platforms the client notes ask for beside the logo. */
const headerPlatforms: SocialKey[] = ["facebook", "tiktok", "instagram", "snapchat"];

/** Compact row that sits next to the logo in the header (RTL: after the mark). */
export function HeaderSocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="منصات التواصل الاجتماعي" className={`flex items-center gap-1 ${className}`}>
      {socialMeta
        .filter(({ key }) => headerPlatforms.includes(key))
        .map(({ key, label }) => {
          const Glyph = socialGlyphs[key];
          return (
            <li key={key}>
              <SocialItem
                entryKey={key}
                label={label}
                className="inline-flex size-9 items-center justify-center rounded-full bg-green-050 text-green-800 ring-1 ring-line transition duration-300 ease-soft hover:-translate-y-0.5 hover:bg-green-900 hover:text-white hover:ring-green-900 3xl:size-10"
                pendingClassName="text-green-800/40 hover:translate-y-0 hover:bg-green-050 hover:text-green-800/40 hover:ring-line"
              >
                <Glyph className="size-[18px]" />
              </SocialItem>
            </li>
          );
        })}
    </ul>
  );
}

/** Large, brand-coloured buttons for the "تابعنا" block. */
export function SocialButtons({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="تابع فالح على منصات التواصل" className={`flex flex-wrap gap-3 ${className}`}>
      {socialMeta.map(({ key, label, brand }) => {
        const Glyph = socialGlyphs[key];
        const available = Boolean(socialLinks[key]);
        return (
          <li key={key}>
            <SocialItem
              entryKey={key}
              label={label}
              className="group flex min-h-11 items-center gap-2.5 rounded-full bg-white px-4 py-2.5 text-[15px] font-bold text-ink ring-1 ring-line transition duration-300 ease-soft hover:-translate-y-0.5 hover:shadow-card"
              pendingClassName="opacity-70"
            >
              <span
                aria-hidden
                className="flex size-9 items-center justify-center rounded-full text-white transition-transform duration-300 ease-soft group-hover:scale-110"
                style={{ backgroundColor: brand }}
              >
                <Glyph className="size-[18px]" />
              </span>
              <span className="leading-tight">
                <span className="block">{label}</span>
                {!available && <span className="block text-[12px] font-medium text-muted">قريبًا</span>}
              </span>
            </SocialItem>
          </li>
        );
      })}
    </ul>
  );
}

/** Small, light-on-dark icons for the footer. */
export function FooterSocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="منصات التواصل الاجتماعي" className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socialMeta.map(({ key, label }) => {
        const Glyph = socialGlyphs[key];
        return (
          <li key={key}>
            <SocialItem
              entryKey={key}
              label={label}
              className="inline-flex size-11 items-center justify-center rounded-full bg-white/[0.08] text-white/85 ring-1 ring-white/15 transition duration-300 ease-soft hover:-translate-y-0.5 hover:bg-white/15 hover:text-gold"
              pendingClassName="text-white/40"
            >
              <Glyph className="size-[18px]" />
            </SocialItem>
          </li>
        );
      })}
    </ul>
  );
}
