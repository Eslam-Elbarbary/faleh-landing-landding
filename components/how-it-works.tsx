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

        <ol className="relative mt-14 grid gap-0 md:mt-16 xl:grid-cols-4 xl:gap-8">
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
              className="relative flex gap-5 pb-10 last:pb-0 xl:flex-col xl:items-center xl:pb-0 xl:text-center"
            >
              {/* mobile/tablet vertical connector */}
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute top-[60px] bottom-0 right-[29px] w-[2px] bg-linear-to-b from-green-700/60 to-green-200 xl:hidden" />
              )}

              <span className="relative z-10 flex size-[60px] shrink-0 items-center justify-center rounded-full bg-white text-green-900 shadow-card ring-1 ring-green-200">
                <Icon aria-hidden className="size-[26px]" strokeWidth={1.7} />
                <span className="absolute -top-1 -left-1 flex size-6 items-center justify-center rounded-full bg-green-900 text-[12.5px] font-extrabold text-white ring-[3px] ring-warm-white">
                  {i + 1}
                </span>
              </span>

              <div className="pt-1.5 xl:max-w-[250px] xl:pt-6">
                <p className="text-eyebrow text-green-700">الخطوة {i + 1}</p>
                <h3 className="mt-1.5 text-card text-ink">{title}</h3>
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
