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
  /** Companies & partnerships enquiries. */
  partnerships: "partners@faleeh.com",
  /** Technical support. */
  support: "support@faleeh.com",
  /** Where the contact form delivers. Unchanged — confirm before editing. */
  formRecipient: "info@faleeh.com",
} as const;

export type SocialKey = "facebook" | "tiktok" | "instagram" | "youtube" | "snapchat" | "whatsapp";

/** Official FALH accounts. */
export const socialLinks: Record<SocialKey, string> = {
  facebook: "https://facebook.com/faleh3",
  tiktok: "https://tiktok.com/@faleh1414",
  instagram: "https://instagram.com/faleh.2026",
  youtube: "https://youtube.com/@faleh1414",
  snapchat: "https://snapchat.com/add/faleh.app",
  whatsapp: "https://wa.me/201509099022",
};

export const socialMeta: { key: SocialKey; label: string; brand: string }[] = [
  { key: "facebook", label: "فيسبوك", brand: "#1877F2" },
  { key: "tiktok", label: "تيك توك", brand: "#111111" },
  { key: "instagram", label: "إنستجرام", brand: "#E1306C" },
  { key: "youtube", label: "يوتيوب", brand: "#FF0000" },
  { key: "snapchat", label: "سناب شات", brand: "#D9B400" },
  { key: "whatsapp", label: "واتساب", brand: "#25D366" },
];
