import { ArrowLeft, Building2, Handshake, Landmark, Stethoscope, type LucideIcon } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { appDestination, appDestinationIsExternal } from "./site-data";

/**
 * No authorized partner logos were supplied, so this section describes the
 * partnership programme (categories) instead of displaying invented brands.
 * Wording follows the client notes.
 */
const partnerTypes: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Building2,
    title: "شركات المنتجات والمستلزمات",
    text: "اعرض منتجاتك داخل تطبيق فالح، واستقبل طلبات العملاء من خلال التطبيق.",
  },
  {
    icon: Stethoscope,
    title: "مقدمو الخدمات الزراعية والبيطرية",
    text: "عرّف المزارعين والمربين بخدماتك، وسهّل وصول المهتمين إليك.",
  },
  {
    icon: Landmark,
    title: "الشركات والجهات والمؤسسات",
    text: "افتح آفاقًا للتعاون والمشاركة في تطوير المنظومة الزراعية والبيطرية.",
  },
];

export function PartnersSection() {
  return (
    <section id="partners" aria-labelledby="partners-title" className="py-20 md:py-24">
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Copy + CTA (right) */}
          <Reveal>
            <SectionHeading
              id="partners-title"
              align="start"
              eyebrow="شركاؤنا"
              title="شركاء يساهمون في تطوير القطاع الزراعي"
              subtitle="يجمع فالح الشركات ومقدمي الخدمات والجهات العاملة في القطاع الزراعي والبيطري، في منظومة رقمية تربطهم بالمزارعين والمربين وتفتح فرصًا جديدة للتواصل والنمو."
            />
            <div className="mt-8 flex justify-center md:justify-start">
              <a
                href={appDestination}
                {...(appDestinationIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="btn btn-primary group"
              >
                <Handshake aria-hidden className="size-5" />
                انضم كشريك
                <ArrowLeft aria-hidden className="size-[18px] transition-transform duration-300 group-hover:-translate-x-1" />
              </a>
            </div>
          </Reveal>

          {/* Partner categories (left): one cohesive list panel, not repeated cards */}
          <Reveal delay={0.08}>
            <ul className="divide-y divide-line overflow-hidden rounded-panel bg-white shadow-card ring-1 ring-line">
              {partnerTypes.map(({ icon: Icon, title, text }) => (
                <li key={title} data-spotlight className="group relative flex items-center gap-5 px-6 py-6 transition-colors duration-300 hover:bg-green-050/50 sm:px-8">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-green-900 text-white shadow-[0_10px_22px_-10px_rgba(8,96,51,0.7)] transition-transform duration-300 ease-soft group-hover:-rotate-6">
                    <Icon aria-hidden className="size-[26px]" strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block text-card text-ink transition-colors duration-300 group-hover:text-green-800">{title}</span>
                    <span className="mt-1 block text-support text-muted">{text}</span>
                  </span>
                  <ArrowLeft aria-hidden className="ms-auto size-5 shrink-0 translate-x-2 text-green-700 opacity-0 transition duration-500 ease-soft group-hover:translate-x-0 group-hover:opacity-100" />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
