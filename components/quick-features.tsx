import { Handshake, Leaf, PackageCheck, ShoppingCart, TrendingUp, type LucideIcon } from "lucide-react";

/**
 * Marketplace highlight strip — follows the page 1 reference of the client
 * notes: four benefit tiles (right → left in RTL), a free badge on the
 * sell-and-buy tile, and the unifying tagline underneath.
 */
const items: { icon: LucideIcon; title: string; text?: string; badge?: string }[] = [
  { icon: PackageCheck, title: "تصفّح منتجات الشركات المعتمدة" },
  { icon: TrendingUp, title: "تابع الأسعار أولًا بأول" },
  { icon: Handshake, title: "تواصل بسهولة مع مقدمي الخدمات" },
  {
    icon: ShoppingCart,
    title: "بيع واشترِ مجانًا",
    text: "أراضٍ زراعية ومحاصيل ومنتجات زراعية",
    badge: "مجانًا",
  },
];

export function QuickFeatures() {
  return (
    <div className="container-site relative z-20 -mt-[88px] md:-mt-[84px]">
      <div className="mx-auto overflow-hidden rounded-[28px] bg-white/95 shadow-lift ring-1 ring-black/[0.04] backdrop-blur">
        <ul
          aria-label="أبرز ما يقدمه فالح"
          className="grid grid-cols-1 p-2 min-[480px]:grid-cols-2 sm:p-3 xl:grid-cols-4 xl:p-4 3xl:p-5"
        >
          {items.map(({ icon: Icon, title, text, badge }, i) => (
            <li
              key={title}
              data-spotlight
              className={`group relative flex items-center gap-4 rounded-[20px] px-4 py-4 transition-colors duration-300 hover:bg-green-050/60 xl:px-5 xl:py-5 ${
                i > 0
                  ? "xl:before:absolute xl:before:inset-y-5 xl:before:right-0 xl:before:w-px xl:before:bg-linear-to-b xl:before:from-transparent xl:before:via-line xl:before:to-transparent xl:before:content-['']"
                  : ""
              }`}
            >
              <span className="relative shrink-0">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-green-100 to-green-050 text-green-800 ring-1 ring-green-200/60 transition duration-500 ease-soft group-hover:-translate-y-1 group-hover:-rotate-6 group-hover:bg-green-900 group-hover:from-green-800 group-hover:to-green-950 group-hover:text-white group-hover:shadow-[0_12px_24px_-10px_rgba(8,96,51,0.7)]">
                  <Icon aria-hidden className="size-[26px]" strokeWidth={1.7} />
                </span>
                {badge && (
                  <span className="absolute -top-2 -right-2 rounded-full bg-green-900 px-2 py-0.5 text-[11.5px] font-extrabold text-white shadow-[0_6px_14px_-6px_rgba(8,96,51,0.9)] ring-2 ring-white">
                    {badge}
                  </span>
                )}
              </span>
              <span className="min-w-0">
                <span className="block text-[17px] leading-snug font-bold text-ink transition-colors duration-300 group-hover:text-green-800">
                  {title}
                </span>
                {text && <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{text}</span>}
              </span>
            </li>
          ))}
        </ul>

        {/* unifying tagline band (page 1 reference) */}
        <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-line bg-linear-to-l from-green-050 via-white to-green-050 px-5 py-4 text-center text-[16px] font-bold text-green-900 sm:text-[18px]">
          <Leaf aria-hidden className="size-5 text-green-600" strokeWidth={1.8} />
          <span>
            <span className="text-green-700">فالح</span> يجمع احتياجاتك الزراعية والبيطرية في جيبك
          </span>
        </p>
      </div>
    </div>
  );
}
