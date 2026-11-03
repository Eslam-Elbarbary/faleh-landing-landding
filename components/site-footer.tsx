import Image from "next/image";
import Link from "next/link";
import { FooterYear } from "./footer-year";

const quickLinks = [
  { href: "/#home", label: "الرئيسية" },
  { href: "/#features", label: "مزايا التطبيق" },
  { href: "/#how-it-works", label: "كيف يعمل" },
  { href: "/#partners", label: "شركاؤنا" },
];

const supportLinks = [
  { href: "/faq", label: "الأسئلة الشائعة" },
  { href: "/privacy", label: "الخصوصية" },
  { href: "/terms", label: "الشروط" },
];

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-base font-extrabold text-white">{title}</h2>
      <span aria-hidden className="mt-2 block h-0.5 w-8 rounded-full bg-gold" />
      <div className="mt-4">{children}</div>
    </div>
  );
}

const linkClass =
  "inline-flex min-h-9 items-center text-[15px] text-white/75 transition-colors hover:text-white focus-visible:text-white";

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-green-950 text-white/80">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[120px] opacity-60">
        <Image src="/assets/visuals/footer-waves.svg" alt="" fill sizes="100vw" />
      </div>
      <span aria-hidden className="absolute -top-40 -left-32 -z-10 size-96 rounded-full bg-white/[0.03]" />

      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-10 pt-14 pb-10 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-12 lg:pt-16">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/#home" className="inline-flex items-center gap-3" aria-label="فالح — العودة للأعلى">
            <Image
              src="/assets/logo.png"
              alt=""
              width={240}
              height={239}
              sizes="56px"
              className="size-14 rounded-full ring-2 ring-white/20"
            />
            <span className="text-[30px] leading-none font-extrabold text-white">فالح</span>
          </Link>
          <p className="mt-4 max-w-sm text-[15px] leading-[1.9] text-white/75">
            منصة زراعية تجمع المنتجات والخدمات والمعلومات التي يحتاجها المزارعون والمربون.
          </p>
        </div>

        <FooterColumn title="روابط سريعة">
          <ul className="grid gap-1">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title="الدعم والمساعدة">
          <ul className="grid gap-1">
            {supportLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterColumn>

      </div>

      <div className="container-site">
        <div className="border-t border-white/10 py-6 text-center text-sm text-white/65">
          <p>
            © <FooterYear /> جميع الحقوق محفوظة لشركة{" "}
            <a
              href="https://www.qeematech.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white underline-offset-4 transition-colors hover:text-gold hover:underline"
            >
              قيمة تك
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
