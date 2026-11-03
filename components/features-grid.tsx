import Image from "next/image";
import { ArrowLeft, Bot, ChartNoAxesCombined, ShoppingBasket, Wrench, type LucideIcon } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const features: { title: string; text: string; image: string; alt: string; icon: LucideIcon; position?: string }[] = [
  {
    title: "سوق المنتجات الزراعية",
    text: "منتجات الشركات وإعلانات البائعين في مكان واحد، بتصفح سهل وسريع.",
    image: "/assets/visuals/feature-marketplace.webp",
    alt: "صندوق خشبي مليء بالطماطم والذرة والفلفل والخضروات الطازجة في الحقل",
    icon: ShoppingBasket,
  },
  {
    title: "مقدمو الخدمات",
    text: "خدمات زراعية وبيطرية ونقل وعمالة، وتواصل مباشر مع مقدم الخدمة.",
    image: "/assets/visuals/feature-services.webp",
    alt: "مهندس زراعي بسترة خضراء يحمل جهازًا لوحيًا في الحقل",
    icon: Wrench,
    position: "object-[70%_30%]",
  },
  {
    title: "أسعار السوق والطقس",
    text: "تابع أسعار المحاصيل وحالة الطقس لتخطط لموسمك بثقة.",
    image: "/assets/visuals/feature-market.webp",
    alt: "كيزان ذرة ناضجة في الحقل مع رسم توضيحي لاتجاه الأسعار",
    icon: ChartNoAxesCombined,
    position: "object-[30%_50%]",
  },
  {
    title: "مساعد ذكي زراعي",
    text: "اسأل عن الزراعة والتسميد والأمراض، واحصل على إجابات واضحة.",
    image: "/assets/visuals/feature-ai.webp",
    alt: "روبوت مساعد ودود يعتني بالشتلات في حقل أخضر",
    icon: Bot,
    position: "object-[40%_35%]",
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" aria-labelledby="features-title" className="pt-24 pb-14 md:pt-28 md:pb-12">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="features-title"
            eyebrow="المزايا"
            title="مزايا تطبيق فالح"
            subtitle="تجربة متكاملة تغطي احتياجاتك الزراعية في تطبيق واحد"
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14 lg:gap-6 xl:grid-cols-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal as="li" key={f.title} delay={i * 0.06} className="h-full">
                <article data-spotlight className="group relative flex h-full flex-col rounded-card bg-white p-2.5 shadow-card ring-1 ring-line transition duration-500 ease-soft hover:-translate-y-1.5 hover:shadow-[0_2px_4px_rgba(16,37,26,0.04),0_30px_60px_-18px_rgba(8,96,51,0.32)] hover:ring-green-600/40">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-green-100">
                    <Image
                      src={f.image}
                      alt={f.alt}
                      fill
                      sizes="(max-width: 639px) calc(100vw - 60px), (max-width: 1279px) 46vw, 290px"
                      className={`object-cover transition duration-700 ease-soft group-hover:scale-[1.05] ${f.position ?? "object-center"}`}
                    />
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/25 to-transparent" />
                    <span
                      aria-hidden
                      className="absolute right-3 bottom-3 flex size-11 items-center justify-center rounded-xl bg-white text-green-800 shadow-float transition duration-500 ease-soft group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-green-900 group-hover:text-white"
                    >
                      <Icon className="size-[22px]" strokeWidth={1.8} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-3.5 pt-5 pb-3.5">
                    <h3 className="text-card text-ink transition-colors duration-300 group-hover:text-green-800">{f.title}</h3>
                    <p className="mt-2 flex-1 text-copy text-muted">{f.text}</p>
                    <a
                      href="#download"
                      className="mt-5 inline-flex min-h-11 items-center gap-2.5 self-start rounded-full text-[15.5px] font-bold text-green-800 after:absolute after:inset-0 after:rounded-[24px] after:content-['']"
                      aria-label={`${f.title} — حمّل التطبيق`}
                    >
                      <span className="flex size-10 items-center justify-center rounded-full bg-green-100 text-green-800 transition duration-300 ease-soft group-hover:bg-green-900 group-hover:text-white">
                        <ArrowLeft aria-hidden className="size-[18px] transition-transform duration-300 ease-soft group-hover:-translate-x-0.5" />
                      </span>
                      <span className="transition-transform duration-300 ease-soft group-hover:-translate-x-1">اكتشف المزيد</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
