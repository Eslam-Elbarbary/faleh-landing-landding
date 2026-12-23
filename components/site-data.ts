export const navLinks = [
  { href: "#home", label: "الرئيسية" },
  { href: "#features", label: "جوّه فالح" },
  { href: "#how-it-works", label: "كيف يعمل" },
  { href: "#partners", label: "شركاؤنا" },
  { href: "#contact", label: "تواصل معنا" },
] as const;

/**
 * Official store URLs are not confirmed yet. The download buttons always read
 * "حمّل التطبيق الآن"; while a value here is `null` the matching button keeps
 * its design but stays disabled, so no fabricated store link is ever shipped.
 * Fill in a verified listing URL and that button becomes a real link.
 */
export const storeLinks: { appStore: string | null; googlePlay: string | null } = {
  appStore: null,
  googlePlay: null,
};

/**
 * Where "اكتشف المزيد" / "انضم كشريك" should take the visitor.
 *
 * No verified app deep-link scheme was supplied, so we never invent one:
 * - with a verified deep link → set `appDeepLink` and it is used first;
 * - otherwise → the first verified store listing;
 * - otherwise → the on-page download section (always a real destination).
 */
export const appDeepLink: string | null = null;

export const appDestination =
  appDeepLink ?? storeLinks.googlePlay ?? storeLinks.appStore ?? "#download";

/** True when the destination leaves the site (needs target/rel). */
export const appDestinationIsExternal = appDestination.startsWith("http");

export const contactEmails = {
  partnerships: "info@faleeh.com",
  support: "support@faleeh.com",
} as const;

export type SocialKey = "facebook" | "tiktok" | "instagram" | "snapchat" | "whatsapp";

/**
 * Official social accounts were not supplied and could not be verified, so no
 * URL is invented here. Fill a value in and the icon turns into a real link
 * everywhere it appears (header, contact section, footer); while it is `null`
 * the icon renders in a clearly labelled "قريبًا" state instead of a dead link.
 *
 * WhatsApp expects a wa.me link, e.g. "https://wa.me/201xxxxxxxxx".
 */
export const socialLinks: Record<SocialKey, string | null> = {
  facebook: null,
  tiktok: null,
  instagram: null,
  snapchat: null,
  whatsapp: null,
};

export const socialMeta: { key: SocialKey; label: string; brand: string }[] = [
  { key: "facebook", label: "فيسبوك", brand: "#1877F2" },
  { key: "tiktok", label: "تيك توك", brand: "#111111" },
  { key: "instagram", label: "إنستجرام", brand: "#E1306C" },
  { key: "snapchat", label: "سناب شات", brand: "#D9B400" },
  { key: "whatsapp", label: "واتساب", brand: "#25D366" },
];
