import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const metadata: Metadata = { title: "الشروط والأحكام | فالح" };

export default function Page() {
  return <ComingSoonPage title="الشروط والأحكام" description="شروط وأحكام استخدام تطبيق فالح قيد الإعداد وستُنشر هنا قريبًا." />;
}
