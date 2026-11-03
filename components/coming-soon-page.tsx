import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

export function ComingSoonPage({ title, description }: { title: string; description: string }) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-linear-to-b from-green-050 to-white px-5 py-16">
      <div className="w-full max-w-lg rounded-panel bg-white p-8 text-center shadow-card ring-1 ring-line sm:p-10">
        <Image src="/assets/logo.png" alt="شعار فالح" width={240} height={239} sizes="80px" className="mx-auto size-20 rounded-full" />
        <span className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-sm font-bold text-[#9a6c10]">
          <Clock aria-hidden className="size-4" />
          قريبًا
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-green-900">{title}</h1>
        <p className="mt-3 leading-[1.9] text-muted">{description}</p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-green-900 px-6 font-bold text-white transition hover:bg-green-950"
        >
          <ArrowRight aria-hidden className="size-[18px]" />
          العودة إلى الرئيسية
        </Link>
      </div>
    </main>
  );
}
