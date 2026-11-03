import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const metadata: Metadata = { title: "الأسئلة الشائعة | فالح" };

export default function Page() {
  return <ComingSoonPage title="الأسئلة الشائعة" description="نعمل على تجهيز إجابات لأكثر الأسئلة شيوعًا حول استخدام تطبيق فالح. ستتوفر هذه الصفحة قريبًا." />;
}
