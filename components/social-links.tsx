import { socialGlyphs } from "./social-icons";
import { socialLinks, socialMeta, type SocialKey } from "./site-data";

/** One social entry — always a real link to the official account, opened safely in a new tab. */
function SocialItem({
  entryKey,
  label,
  className,
  children,
}: {
  entryKey: SocialKey;
  label: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={socialLinks[entryKey]}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`فالح على ${label}`}
      className={className}
    >
      {children}
    </a>
  );
}

/**
 * The content platforms shown beside the logo. WhatsApp is a direct contact
 * channel rather than a feed, so it stays in the contact section and footer.
 */
const headerPlatforms: SocialKey[] = ["facebook", "tiktok", "instagram", "youtube", "snapchat"];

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
        return (
          <li key={key}>
            <SocialItem
              entryKey={key}
              label={label}
              className="group flex min-h-11 items-center gap-2.5 rounded-full bg-white px-4 py-2.5 text-[15px] font-bold text-ink ring-1 ring-line transition duration-300 ease-soft hover:-translate-y-0.5 hover:shadow-card"
            >
              <span
                aria-hidden
                className="flex size-9 items-center justify-center rounded-full text-white transition-transform duration-300 ease-soft group-hover:scale-110"
                style={{ backgroundColor: brand }}
              >
                <Glyph className="size-[18px]" />
              </span>
              <span className="leading-tight">{label}</span>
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
            >
              <Glyph className="size-[18px]" />
            </SocialItem>
          </li>
        );
      })}
    </ul>
  );
}
