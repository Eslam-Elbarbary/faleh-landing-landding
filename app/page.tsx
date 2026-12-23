import { AppShowcase } from "@/components/app-showcase";
import { BackToTop } from "@/components/back-to-top";
import { ContactSection } from "@/components/contact-section";
import { DownloadCta } from "@/components/download-cta";
import { FeaturesGrid } from "@/components/features-grid";
import { HeroSection } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import { InteractionEffects } from "@/components/interaction-effects";
import { PartnersSection } from "@/components/partners-section";
import { Preloader } from "@/components/preloader";
import { QuickFeatures } from "@/components/quick-features";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      {/* without JavaScript: no intro overlay, content fully visible */}
      <noscript>
        <style>{`#faleh-preloader{display:none!important}body{overflow:visible!important;overflow-x:clip!important}.hero-in,.hero-in-phone,.hero-in-fade{opacity:1!important}`}</style>
      </noscript>
      <Preloader />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[60] focus:rounded-full focus:bg-green-900 focus:px-5 focus:py-3 focus:text-white"
      >
        تخطَّ إلى المحتوى
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <QuickFeatures />
        <FeaturesGrid />
        <AppShowcase />
        <HowItWorks />
        <PartnersSection />
        <DownloadCta />
        <ContactSection />
      </main>
      <SiteFooter />
      <BackToTop />
      <InteractionEffects />
    </>
  );
}
