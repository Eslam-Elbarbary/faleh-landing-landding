import type { Metadata, Viewport } from "next";
import { Tajawal } from "next/font/google";
import { preloaderBootScript } from "@/components/preloader-boot";
import "./globals.css";

// Tajawal ships 400/500/700/800 (no 600); semibold UI text maps to 700.
const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "فالح | منصة زراعية متكاملة للمزارعين والمربين",
  description:
    "كل ما تحتاجه لأرضك وزراعتك في مكان واحد؛ من المنتجات الزراعية والخدمات المتخصصة، إلى أسعار السوق والطقس والمساعد الذكي.",
  icons: { icon: "/assets/logo.png", apple: "/assets/logo.png" },
  openGraph: {
    title: "فالح | منصة زراعية متكاملة",
    description: "سوق زراعي، خدمات متخصصة، أسعار السوق والطقس، ومساعد ذكي — في تطبيق واحد.",
    locale: "ar_EG",
    type: "website",
    images: ["/assets/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#086033",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the intro sets data-ready on <html> outside React
    <html lang="ar" dir="rtl" className={`${tajawal.variable} antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderBootScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
