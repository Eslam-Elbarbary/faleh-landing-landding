# Faleh Landing Page — Visual Refinement Pass (Claude Code)

You are an expert frontend engineer and senior art director refining an EXISTING Next.js + TypeScript + Tailwind CSS Arabic RTL landing page. The site is already implemented and builds successfully. DO NOT scaffold a new Next.js project, DO NOT rewrite the architecture from scratch, and DO NOT change existing app features or business logic.

## First inspect
1. Inspect the current project and its existing `components`, `app`, `components/site-data.ts`, `public/assets`, and design tokens.
2. Read `ASSETS_MANIFEST.md`, compare `reference/current-site-screenshot.png` (CURRENT) with `reference/creative-direction.png` (ART DIRECTION ONLY).
3. Find and list every usage of old `-reference.jpg` assets. Map them to the new local `.webp` replacements.
4. Preserve user-provided original logo and screenshots *exactly*. Existing screenshots contain real Arabic UI and MUST remain legible, unmodified and not regenerated.

## What to change
### A. Hero: make it feel premium and cinematic
- Set the visual target at desktop width 1440px: maximum container 1200–1280px, 2-column RTL hero, copy right (~43%) and image/phones left (~57%), generous but purposeful whitespace.
- Replace former low-resolution hero image with `/assets/visuals/hero-farmer.webp` (alternative `/assets/visuals/hero-farmer-hoe.webp`). The farmer visual is an IMAGE. The phone frames remain HTML/CSS with original app screenshots inside. The phone frames should stand IN FRONT OF and partially overlap the photo, with credible perspective, natural shadows and not clipping product UI.
- Hero heading hierarchy: brand + compelling title 56–68px desktop, 36–42px mobile; body 16–18px; CTA buttons easy to scan. Use brand green and white with limited golden highlights.
- Reduce overly abstract full-width hills/flat illustration; make farm atmosphere feel realistic using the actual photo and subtle field accents.
- Responsive: on phones, copy appears BEFORE hero art in reading order. Avoid overflow and tiny unreadable phones.

### B. Four visual feature cards
Replace old images directly with:
- Marketplace: `/assets/visuals/feature-marketplace.webp`
- Service providers: `/assets/visuals/feature-services.webp`
- Market prices and weather: `/assets/visuals/feature-market.webp`
- AI assistant: `/assets/visuals/feature-ai.webp`
Use consistent 16:9/1.65:1 crops, `object-cover`, and 20–24px rounded corners; do not stretch. Cards need clear title and two-line description and understated hover elevation. Ensure text is at least 15–16px with adequate color contrast. Desktop: four equal columns, tablet 2x2, mobile 1 column or 2 columns only if card text stays readable.

### C. Showcase
- Make the real Faleh app screens the hero of this section. Increase device mockup scale in the showcase, improve overlap, layered shadows, and spacing. Use the original user-supplied files `/assets/app-screens/home.png`, `categories.png`, and `category-products.png`. Do NOT rebuild/redraw phone screen pixels.
- Keep copy in the right RTL column. Any scroll animation inside phone mockups must respect prefers-reduced-motion and never hide navigation elements.

### D. Vertical rhythm / typography / polish
- Current screenshot reads visually too small. Increase section title size to 36–42px and card title size 19–22px desktop.
- Improve spacing rhythm, align content to the same grid, remove dead white gaps, add thoughtful decoration only when it supports hierarchy.
- Keep natural, contemporary Arabic Cairo typography; no excessive leaf icons or clutter.
- Use sticky header, visually clear download CTA, polished footer with 4 columns, consistent focus and hover states, subtle motion only.
- Add field photo accent to download CTA using `/assets/visuals/cta-crops.webp` where composition allows; preserve strong text contrast.
- Use `next/image` with correct `sizes`, aspect ratio and image priority only for hero LCP. Prefer local SVG/CSS for small icons.

### E. Authenticity and functionality
- DO NOT introduce fake partners or partner logos. If real partner logos are unavailable, retain the current neutral partner-type content.
- DO NOT invent live weather values, market prices, phone numbers, store links, socials or reviews. Keep current coming-soon handling until real URLs are supplied.
- Do not remove accessibility, SEO metadata, mobile nav, static routes or components that already work.

## Required validation
1. Run lint, type-check and production build (use the scripts already configured).
2. Test viewport widths 1440, 1024, 768 and 390; confirm no horizontal overflow and no console errors.
3. Capture screenshots of the WHOLE page for 1440 and 390 and assess visual balance (don't only test above the fold).
4. Report which components changed, exactly which asset paths are now used, and any remaining blockers.
5. Aim for close ART DIRECTION matching but don't claim literal pixel perfection from a conceptual AI-generated reference.

## Main objective
Turn an already functional 6/10 visual prototype into a polished, modern, premium agri-tech marketing website without losing the Faleh brand or altering the real in-app UI.
