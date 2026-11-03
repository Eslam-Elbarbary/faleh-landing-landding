export const navLinks = [
  { href: "#home", label: "الرئيسية" },
  { href: "#features", label: "مزايا التطبيق" },
  { href: "#how-it-works", label: "كيف يعمل" },
  { href: "#partners", label: "شركاؤنا" },
] as const;

/**
 * Official store URLs are not confirmed yet. Keep these `null` until real
 * listings exist — the UI then shows a non-deceptive "قريبًا" state.
 */
export const storeLinks: { appStore: string | null; googlePlay: string | null } = {
  appStore: null,
  googlePlay: null,
};
