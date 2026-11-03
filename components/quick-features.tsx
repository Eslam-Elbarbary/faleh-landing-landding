import { Bot, ChartNoAxesCombined, ShoppingCart, Wrench, type LucideIcon } from "lucide-react";

const items: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShoppingCart, title: "سوق زراعي متكامل", text: "منتجات الشركات وإعلانات البيع والشراء" },
  { icon: Wrench, title: "خدمات زراعية متنوعة", text: "زراعة، بيطرة، عمالة، ونقل" },
  { icon: ChartNoAxesCombined, title: "أسعار السوق والطقس", text: "معلومات تساعدك في اتخاذ القرار" },
  { icon: Bot, title: "مساعد ذكي زراعي", text: "إجابات لأسئلتك الزراعية" },
];

export function QuickFeatures() {
  return (
    <div className="container-site relative z-20 -mt-[88px] md:-mt-[84px]">
      <ul
        aria-label="أبرز ما يقدمه فالح"
        className="mx-auto grid grid-cols-1 rounded-[28px] bg-white/95 p-2 shadow-lift ring-1 ring-black/[0.04] backdrop-blur min-[480px]:grid-cols-2 sm:p-3 xl:grid-cols-4 xl:p-4 3xl:p-5"
      >
        {items.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            data-spotlight
            className={`group relative flex items-center gap-4 rounded-[20px] px-4 py-4 transition-colors duration-300 hover:bg-green-050/60 xl:px-6 xl:py-5 ${
              i > 0
                ? "xl:before:absolute xl:before:inset-y-5 xl:before:right-0 xl:before:w-px xl:before:bg-linear-to-b xl:before:from-transparent xl:before:via-line xl:before:to-transparent xl:before:content-['']"
                : ""
            }`}
          >
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-green-100 to-green-050 text-green-800 ring-1 ring-green-200/60 transition duration-500 ease-soft group-hover:-translate-y-1 group-hover:-rotate-6 group-hover:bg-green-900 group-hover:from-green-800 group-hover:to-green-950 group-hover:text-white group-hover:shadow-[0_12px_24px_-10px_rgba(8,96,51,0.7)]">
              <Icon aria-hidden className="size-[26px]" strokeWidth={1.7} />
            </span>
            <span className="min-w-0">
              <span className="block text-[17.5px] leading-snug font-bold text-ink transition-colors duration-300 group-hover:text-green-800 xl:whitespace-nowrap">{title}</span>
              <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
