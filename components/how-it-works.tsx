import { Info, LayoutGrid, MessagesSquare, ShoppingCart, Smartphone, type LucideIcon } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Smartphone, title: "حمّل التطبيق وسجّل حسابك", text: "تسجيل سريع برقم هاتفك ورمز التحقق." },
  { icon: LayoutGrid, title: "تصفّح المنتجات والخدمات", text: "تصنيفات واضحة وبحث سريع لكل ما تحتاجه." },
  { icon: MessagesSquare, title: "تواصل مع البائع أو مقدم الخدمة", text: "إعلانات البيع والشراء بتواصل مباشر بالهاتف أو واتساب." },
  { icon: ShoppingCart, title: "أضف منتجات الشركات للسلة وأكمل الطلب", text: "منتجات الشركات الشريكة متاحة للطلب من داخل التطبيق." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative bg-warm-white py-20 md:py-28">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="how-title"
            eyebrow="خطوات بسيطة"
            title="كيف يعمل فالح؟"
            subtitle="أربع خطوات تفصلك عن كل احتياجاتك الزراعية"
          />
        </Reveal>

        <ol className="relative mt-14 grid gap-0 md:mt-16 md:grid-cols-2 md:gap-5 xl:grid-cols-4 xl:gap-8">
          {/* desktop connector line running through the step nodes (RTL: starts on the right) */}
          <span
            aria-hidden
            className="absolute top-[30px] right-[12.5%] left-[12.5%] hidden h-[2px] bg-[linear-gradient(to_left,var(--green-700)_0%,var(--green-200)_100%)] xl:block"
          />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={i * 0.08}
              className="group relative flex gap-5 pb-10 last:pb-0 md:last:pb-6 md:rounded-card md:transition md:duration-500 md:ease-soft md:hover:-translate-y-1 md:hover:shadow-lift xl:hover:translate-y-0 xl:hover:shadow-none md:bg-white md:p-6 md:shadow-card md:ring-1 md:ring-line xl:flex-col xl:items-center xl:bg-transparent xl:p-0 xl:pb-0 xl:text-center xl:shadow-none xl:ring-0"
            >
              {/* mobile/tablet vertical connector */}
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute top-[60px] bottom-0 right-[29px] w-[2px] bg-linear-to-b from-green-700/60 to-green-200 md:hidden" />
              )}

              <span className="relative z-10 flex size-[60px] shrink-0 items-center justify-center rounded-full bg-white text-green-900 shadow-card ring-1 ring-green-200 transition duration-500 ease-soft group-hover:scale-110 group-hover:bg-green-900 group-hover:text-white group-hover:ring-green-900 group-hover:shadow-[0_16px_30px_-12px_rgba(8,96,51,0.75)]">
                <Icon aria-hidden className="size-[26px]" strokeWidth={1.7} />
                <span className="absolute -top-1 -left-1 flex size-6 items-center justify-center rounded-full bg-green-900 text-[12.5px] font-extrabold text-white ring-[3px] ring-warm-white transition-colors duration-500 group-hover:bg-gold group-hover:text-green-950">
                  {i + 1}
                </span>
              </span>

              <div className="pt-1.5 xl:max-w-[250px] xl:pt-6 3xl:max-w-[290px]">
                <p className="text-eyebrow text-green-700">الخطوة {i + 1}</p>
                <h3 className="mt-1.5 text-card text-ink transition-colors duration-300 group-hover:text-green-800">{title}</h3>
                <p className="mt-2 text-support text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <p className="mx-auto mt-14 flex max-w-3xl items-start gap-3 rounded-2xl bg-white px-5 py-4 text-support text-muted ring-1 ring-line md:items-center">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-green-700 md:mt-0" />
          <span>
            إعلانات البيع والشراء تتم بالتواصل المباشر مع البائع، بينما تتوفر السلة وإتمام الطلب لمنتجات الشركات الشريكة.
          </span>
        </p>
      </div>
    </section>
  );
}
