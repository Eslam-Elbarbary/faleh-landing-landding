import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const metadata: Metadata = { title: "سياسة الخصوصية | فالح" };

export default function Page() {
  return <ComingSoonPage title="سياسة الخصوصية" description="سياسة الخصوصية الخاصة بتطبيق فالح قيد الإعداد وستُنشر هنا قريبًا." />;
}
