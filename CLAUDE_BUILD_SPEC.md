# Faleh — Arabic RTL Landing Page Implementation Spec

> **Deliverable:** production-quality, responsive Next.js landing page for **فالح | Faleh**.  
> **Source of truth for appearance:** `reference/landing-visual-target.png` (1024 × 1536 visual concept); source of truth for **app UI and logo**: actual images in `public/assets/app-screens/` and `public/assets/logo.png`.  
> **Goal:** recreate the **composition, visual language, hierarchy, proportions, spacing and effects** of the reference as accurately as possible — while keeping all UI as semantic, responsive HTML/CSS/React rather than placing the whole screenshot in the page.

## 0. FIRST: read this before coding

- The screenshot is a **conceptual reference**, not a mathematically precise Figma design. Therefore **do not promise literal pixel-identical rendering across different widths**. Target close visual fidelity at **1440 × 900 desktop** and **390 × 844 mobile**, and preserve the reference hierarchy at all screen sizes.
- The screenshot concept shows **invented product screens**, **AI-generated company logos** and **store badges**. Do **not** reproduce invented logos or claim fictional companies are partners. Use the **original screens** and real Faleh logo supplied here. Only use real, authorized partner logos when provided; otherwise render neutral placeholders or omit the partner brand strip.
- User-provided app screenshots are actual content. **Do not modify their typography, Arabic content, or product prices**. Mockups should contain the original screenshot image (not a screenshot reimplemented in JSX).
- Some raster image crops in `public/assets/visuals/` are cropped from the conceptual landing-page reference; these are **temporary prototypes**, modest resolution, and are marked `-reference`. They are not standalone high-res photographs and should not be enlarged excessively. The SVG backgrounds/decorations are production-ready, editable vector illustrations.
- Images must be loaded from `/assets/...`, never from unknown temporary online URLs. No access to the source Figma file is assumed.
- Language: **Arabic, RTL** by default. Use `lang="ar" dir="rtl"`. Preserve logical visual ordering in all flex/grid sections.

## 1. Tech stack

- Next.js 15+ (App Router), TypeScript, Tailwind CSS 4 (or compatible installed version).
- `next/image` for actual PNG/JPG screenshots and photos. Inline `<img>` or CSS background for authored SVG if advantageous.
- `lucide-react` for icons, `framer-motion` for **subtle** viewport reveals only (respect `prefers-reduced-motion`).
- Cairo Arabic web font via `next/font/google`, weights 400/500/600/700/800. Fallback: system sans-serif.
- Do not require Shadcn; use simple accessible typed React components. Keep page static with client components only for mobile menu or sliders.

## 2. Assets manifest — exact relative paths

| Asset | Use | Notes |
|---|---|---|
| `/assets/logo.png` | Header and footer Faleh emblem | Original supplied user image, 240 × 239 PNG, transparency |
| `/assets/app-screens/home.png` | Primary phone mockup in hero | Original 398 × 1175 PNG |
| `/assets/app-screens/categories.png` | Secondary mockup / showcase | Original 398 × 1121 PNG |
| `/assets/app-screens/category-products.png` | Third mockup | Original 398 × 852 PNG |
| `/assets/app-screens/splash.png` | Download section phone / dark green splash | Original 390 × 844 PNG |
| `/assets/visuals/hero-farmer-reference.jpg` | Hero farmer visual in photo card | Cropped from generated landing visual, for prototype |
| `/assets/visuals/feature-marketplace-reference.jpg` | Marketplace card | Reference crop; replace if high-res approved photo supplied |
| `/assets/visuals/feature-services-reference.jpg` | Services card | Reference crop |
| `/assets/visuals/feature-market-reference.jpg` | Prices & weather card | Reference crop |
| `/assets/visuals/feature-ai-reference.jpg` | AI card | Reference crop |
| `/assets/visuals/cta-field-reference.jpg` | CTA agricultural field accent | Reference crop, low-res |
| `/assets/visuals/field-landscape.svg` | Hero field background and download CTA | Original scalable SVG created for this site |
| `/assets/visuals/leaf-soil.svg` | Leaves + soil near app showcase | Original scalable SVG |
| `/assets/visuals/footer-waves.svg` | Decorative footer bottom waves | Original scalable SVG |

**Important:** Do not use a complete screenshot of the generated landing design as a page background. It is reference **only**.

## 3. Design tokens

Use Tailwind theme or CSS variables:

```css
:root {
  --green-950: #064529;
  --green-900: #075b37;
  --green-800: #0b663e;
  --green-700: #147746;
  --green-600: #208748;
  --green-100: #eaf5ed;
  --green-050: #f4faf5;
  --gold: #e2b451;
  --ink: #10251a;
  --body: #34453a;
  --muted: #64766a;
  --background: #ffffff;
  --line: #e1ebe3;
  --radius-card: 22px;
  --radius-panel: 32px;
  --shadow-card: 0 12px 30px rgba(12, 83, 49, .08);
  --shadow-phone: 0 28px 50px rgba(0, 33, 17, .28);
}
```

Visual: premium agri-tech, bright and clean, warm daylight, predominantly white space, green typography, light-mint rounded panels, subtle organic leaf motif. **Not** cartoon-heavy, not cluttered, not dark-mode UI. No random gradients on cards.

Typography suggestions: desktop h1 56–70px / 1.15, h2 36–42px / 1.25, h3 21–24px, body 16–18px / 1.8, navigation 14–15px; mobile h1 36–43px and h2 27–32px. Use `font-extrabold` for hero headings. Avoid letter-spacing on Arabic. Max text measure ~550px.

Content container: `max-width: 1280px`, horizontal padding `clamp(20px, 4vw, 64px)`; section gaps 90–112px desktop and 60–72px mobile. All clickable target heights >=44px. Keep corners 18–32px depending on panel scale.

## 4. Desktop site anatomy (page order)

### 4.1 Header — H=76–84px

- Transparent/near-white sticky navbar, blur when scrolling, subtle bottom border. No heavy shadow initially.
- RTL: logo on right: circular real Faleh logo at 48px and adjacent wordmark **فالح** in dark green (wordmark as HTML text, not invented visual logo).
- Nav links center: `الرئيسية`, `مزايا التطبيق`, `كيف يعمل`, `شركاؤنا`, `عن فالح`, `تواصل معنا`.
- Download CTA on the visual left: deep-green rounded pill with download icon and label `تحميل التطبيق`.
- Mobile: logo + menu icon + primary CTA; collapsible accessible menu, close on navigation.

### 4.2 Hero — ~680px high including feature strip overlap

**Reference composition**: photo/phone visual on left, copy on right, pale blue sky transitioning into green agricultural field at bottom; generous whitespace behind copy.

- Full-bleed section with `/assets/visuals/field-landscape.svg` as background, overlaid by a left-to-right gentle translucent white mask (adjust for RTL copy readability). Keep copy right, visuals left.
- Grid: copy 47%, illustration cluster 53%; min-height ~600px, center vertically.
- Copy: small badge `منصة زراعية متكاملة`, h1 `فالح` dark green (68–80px), below `منصة زراعية متكاملة` (dark near-black), next line `للمزارعين والمربين` (green). 2–3 text lines of short persuasive copy.
- Description: `كل ما تحتاجه لأرضك وزراعتك في مكان واحد؛ من المنتجات الزراعية والخدمات المتخصصة، إلى أسعار السوق والطقس والمساعد الذكي.`
- Two store CTAs: if verified URLs are not provided, render `App Store` / `Google Play` as non-deceptive `قريبًا` placeholders or links with `href="#download"`, **do not invent app store URLs**.
- Visual cluster: crop farmer photo at left within a softly blended rounded/organic card (can fade edges); front 398px screenshot **home** inside dark phone frame (border 9px solid `#101310`, border-radius 44px, top notch/dynamic island), rotate -5°; second phone **category-products** behind it, rotate +7°, scale 0.8–0.86; add realistic shadows. Ensure Arabic screenshots remain legible and not clipped awkwardly. A small floating weather pill is acceptable as an editorial UI element but mark values demonstrative (or use generic `حالة الطقس` without numbers).
- Use a brand leaf icon in background sparingly; avoid making a second generated human illustration.

### 4.3 Quick feature strip — positioned after hero, overlapping hero boundary by ~50px

- Floating white-to-mint horizontal rectangle (max-width 1220px), border-radius 26px, shadow.
- Four equal feature items with lucide icons: `shopping-cart`, `wrench`, `chart-no-axes-combined`, `bot`. RTL order on desktop:
  1. `سوق زراعي متكامل` / `منتجات الشركات وإعلانات البيع والشراء`
  2. `خدمات زراعية متنوعة` / `زراعة، بيطرة، عمالة، ونقل`
  3. `أسعار السوق والطقس` / `معلومات تساعدك في اتخاذ القرار`
  4. `مساعد ذكي زراعي` / `إجابات لأسئلتك الزراعية`
- Thin vertical separators on desktop, grid 2×2 on tablet, 1×4 on small mobile.

### 4.4 Features section — full-width white canvas

- Center heading: small leaf motif, `مزايا تطبيق فالح`, subtitle `تجربة متكاملة تغطي احتياجاتك الزراعية في تطبيق واحد`.
- Four cards, 4 columns desktop, 2 tablet, 1 mobile. Card border #e5ece6, rounded 22px, overflow hidden; image height ~170–190px, object-cover.
- **RTL card ordering**: 1 `سوق المنتجات الزراعية` (marketplace crop), 2 `مقدمو الخدمات` (services crop), 3 `أسعار السوق والطقس` (market crop), 4 `مساعد ذكي زراعي` (AI crop).
- Card body: heading 20px, paragraph ~14–15px, green circle-arrow link. Cards equal height. On hover small translateY(-5px) and subtle shadow; don't animate huge scaling.

### 4.5 Showcase/experience panel

- Rounded ~32px mint gradient panel, min-height 380px, content on right (desktop), images on left.
- Heading `تجربة استخدام سهلة وشاملة`, body `واجهة بسيطة، تصفح سريع، وشرح واضح لكل ما تحتاجه في عالم الزراعة.`
- 2–3 original phone screenshots in CSS phone frames: `categories.png`, `category-products.png`, optionally `home.png`. Phones partially overlap and rise beyond panel top with `overflow-visible` only where appropriate. Add `/assets/visuals/leaf-soil.svg` at lower-left to tie scene together.
- Small pager decoration may be static, but **do not show nonfunctional carousel arrows**. If implementing a real carousel, wire interaction and keyboard access.

### 4.6 How it works

- Heading `كيف يعمل فالح؟`; 4 horizontally aligned rounded steps, numbered green chips 1–4, arrows connecting on desktop:
  1 `حمّل التطبيق وسجّل حسابك`
  2 `تصفّح المنتجات والخدمات`
  3 `تواصل مع البائع أو مقدم الخدمة`
  4 `أضف منتجات الشركات للسلة وأكمل الطلب`
- Important business nuance: classifieds contact seller directly; partner-company products support cart/checkout. Do **not** describe all listings as direct checkout.

### 4.7 Partners (conditional)

- Heading `شركاؤنا`, optional logos **only if real logos supplied**. Since none are included with this kit, implement a compact neutral section with text `شراكات تدعم القطاع الزراعي` and an enterprise application CTA `انضم كشريك`, or omit the grid entirely. Do not invent endorsements.

### 4.8 Download banner

- Full-width inner-container rounded 32px; green left-to-right gradient over `field-landscape.svg` with readable overlay.
- H2 `حمّل تطبيق فالح الآن`, subtitle `كل احتياجاتك الزراعية في مكان واحد`.
- Store buttons reuse section 4.2 behavior; optional phone from `splash.png` placed on opposite side, rotated mildly in a phone bezel; logo stays real.
- Min-height ~300px desktop, mobile stacks content and phone.

### 4.9 Footer

- Green 950 background with decorative `footer-waves.svg`, 4-column layout RTL: about + logo, quick links, support/legal, social.
- Brand text `فالح` and `منصة زراعية تجمع المنتجات والخدمات والمعلومات التي يحتاجها المزارعون والمربون.`
- Quick links: `الرئيسية`, `مزايا التطبيق`, `كيف يعمل`, `شركاؤنا`.
- Support links: `الأسئلة الشائعة`, `الخصوصية`, `الشروط`, `تواصل معنا` — these must navigate to real route or reasonable on-page anchor / placeholder with visibly coming-soon; **no dead links**.
- Social icons must only link to confirmed URLs; otherwise omit links. Copyright use dynamic current year.

## 5. Responsive layout matrix

| Area | >=1280px | 768–1279px | <=767px |
|---|---|---|---|
| Header | all nav visible | shorter nav or menu | menu + logo + CTA |
| Hero | 2 columns visual left + text right | 2 columns compressed | text first, centered, phones below |
| Hero phones | 340–390px front | 270–320px front | 225–270px front |
| Quick features | 4 columns | 2 columns | 1 or 2 columns depending 390px fit |
| Feature cards | 4 | 2 | 1 |
| Showcase | split | split | vertical, text then phones |
| Steps | 4 | 2 | stacked |
| Footer | 4 | 2 | 1–2 |

No horizontal page overflow. Keep floating phones entirely within mobile width. Avoid fixed section heights on mobile. Preserve RTL direction including icon/text order; avoid blindly reversing decorative English App Store/Google Play badge text.

## 6. Proposed folder structure

```text
faleh-landing/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ globals.css
├─ components/
│  ├─ site-header.tsx
│  ├─ hero-section.tsx
│  ├─ app-phone.tsx
│  ├─ quick-features.tsx
│  ├─ features-grid.tsx
│  ├─ app-showcase.tsx
│  ├─ how-it-works.tsx
│  ├─ partners-section.tsx
│  ├─ download-cta.tsx
│  └─ site-footer.tsx
├─ public/assets/     ← assets already supplied
├─ reference/         ← visual target, do not display in page
└─ CLAUDE_BUILD_SPEC.md
```

## 7. Engineering/quality acceptance criteria

- All page sections are **coded** (not a single raster screenshot); original app screens appear inside styled phones.
- Arabic renders correctly, headings/nav are genuinely RTL, and all section jump links work.
- No invented company logos, fake testimonials, fake ratings, false download URLs or unverified “live” prices.
- Crop assets use image `object-fit: cover` and are never stretched. Original phone screenshot images use their full content (`object-fit: contain`) inside a realistic device frame.
- At widths 390, 768, 1024, 1440px: no overflow, clipped headings, unreadable buttons, or weird overlap. Check screenshot at each width and iterate.
- Images have alt text, links/buttons keyboard accessible, sensible heading order (one h1), good contrast, visible focus state.
- Lazy-load below-fold imagery; optimize LCP hero image (Next Image `priority` on primary screenshot), respect reduced motion.
- Use `npm run lint` / `npm run build` and fix TypeScript issues. If browser testing is available, take desktop/mobile screenshots and compare against `reference/landing-visual-target.png`; fix obvious gaps.

## 8. Content/business model facts

Faleh is an Arabic-first agricultural platform: categorized marketplace, agricultural product searches and listings, company products with cart/checkout and orders, individual buy/sell ads with direct phone/WhatsApp contact, company listings, agricultural/veterinary/transport/labor service providers, weather, market commodity prices, limited-use AI agricultural assistant, favorites, ratings, account/OTP, notifications, partner/provider applications. The landing page should focus on benefits and app download, not expose admin workflows.

## 9. Instructions to Claude Code — ready-to-paste task

> You are a senior creative frontend engineer and visual designer. Implement the complete Arabic RTL Faleh promotional landing page in Next.js App Router + TypeScript + Tailwind CSS using this file as the authoritative implementation spec. Inspect `reference/landing-visual-target.png` before writing components. Use **the actual assets** in `public/assets`, never redraw the app screenshots, invent partner brands, or use the reference screenshot as the page background. Match the target's layout hierarchy: translucent header, rich field-and-phone hero, floating quick-features bar, 4 feature image cards, pale mint app showcase, 4-step flow, conditional partners section, agricultural download CTA, deep-green footer. Follow design tokens and responsive matrix from the spec. Build all named components, keep Arabic copy exact or improve it naturally, use real working menu and internal section anchors, handle missing store/social links without fakes, run build checks, then visually inspect at desktop (1440px) and mobile (390px) and refine spacing, phone placement, shadows, typography, and card balance until the result is visually close. Finish by listing files changed and any remaining missing high-res image or store URL dependencies.

## 10. Image replacement plan (optional, production)

The supplied prototype JPG feature crops are low-resolution because they were extracted from the visual reference. For truly premium output, replace each individually with a licensed original or independently generated high-resolution photo, keeping EXACT filenames after replacement: `feature-marketplace-reference.jpg` = wooden crate of tomatoes/corn/vegetables, `feature-services-reference.jpg` = agricultural consultant in green vest holding tablet in field, `feature-market-reference.jpg` = healthy ears of corn + subtle market trend visual, `feature-ai-reference.jpg` = friendly agriculture-themed AI helper beside crop seedlings, `hero-farmer-reference.jpg` = Egyptian farmer in traditional white headwrap waist-up, warm natural daylight. No text, logos or watermarks on these images. For legal/safety, use only authorized photography; the original app logo/screens are provided and should be reused unchanged.
