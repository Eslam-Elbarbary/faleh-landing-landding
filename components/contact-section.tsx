import { Handshake, LifeBuoy, Mail } from "lucide-react";
import { ContactForm } from "./contact-form";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { contactEmails } from "./site-data";
import { SocialButtons } from "./social-links";

const mailboxes = [
  {
    icon: Handshake,
    title: "للشراكات والتعاون",
    email: contactEmails.partnerships,
    text: "للشركات ومقدمي الخدمات والجهات الراغبة في الانضمام لمنظومة فالح.",
  },
  {
    icon: LifeBuoy,
    title: "الدعم الفني",
    email: contactEmails.support,
    text: "لأي استفسار أو مشكلة تقنية في التطبيق.",
  },
];

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-warm-white py-20 md:py-24">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="contact-title"
            eyebrow="تواصل معنا"
            title="تابعنا"
            subtitle="تابع جديد فالح على منصات التواصل، أو راسلنا مباشرة — فريقنا جاهز للرد عليك."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* ---------- channels (right in RTL) ---------- */}
          <Reveal className="grid content-start gap-6">
            <div>
              <h3 className="text-[18px] font-extrabold text-ink">تابعنا على</h3>
              <SocialButtons className="mt-4" />
            </div>

            <ul className="grid gap-4">
              {mailboxes.map(({ icon: Icon, title, email, text }) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    data-spotlight
                    className="group relative flex items-center gap-4 rounded-card bg-white p-5 shadow-card ring-1 ring-line transition duration-500 ease-soft hover:-translate-y-1 hover:ring-green-600/40"
                  >
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-green-900 text-white shadow-[0_10px_22px_-10px_rgba(8,96,51,0.7)] transition-transform duration-300 ease-soft group-hover:-rotate-6">
                      <Icon aria-hidden className="size-[26px]" strokeWidth={1.7} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[17px] font-bold text-ink transition-colors duration-300 group-hover:text-green-800">
                        {title}
                      </span>
                      <span className="mt-1 inline-flex max-w-full items-center gap-2 text-[15px] font-bold text-green-800" dir="ltr">
                        <Mail aria-hidden className="size-4 shrink-0" />
                        <span className="truncate">{email}</span>
                      </span>
                      <span className="mt-1.5 block text-[14.5px] leading-relaxed text-muted">{text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* ---------- contact form (left in RTL) ---------- */}
          <Reveal delay={0.08}>
            <div className="rounded-panel bg-white p-6 shadow-card ring-1 ring-line sm:p-8">
              <h3 className="text-card text-ink">تواصلوا معنا</h3>
              <p className="mt-2 text-support text-muted">
                اكتب لنا رسالتك وستصل مباشرة إلى <span dir="ltr" className="font-bold text-green-800">{contactEmails.formRecipient}</span>
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
