# Faleh Refinement — Assets Manifest

All `/public/assets/visuals/*.webp` are locally generated visuals for this marketing landing page; no credits or externally hosted assets required. These are high-resolution assets except the explicitly flagged decorative field accent crop. Actual application screenshots and logo in `/public/assets/app-screens/` and `/public/assets/logo.png` are user-provided and must not be edited.

| File | Resolution | Intended placement |
|---|---|---|
| `/assets/visuals/cta-crops.webp` | 811 × 640 px | Download CTA cover / field crop |
| `/assets/visuals/feature-ai.webp` | 1448 × 1086 px | AI assistant feature image |
| `/assets/visuals/feature-market.webp` | 1672 × 941 px | Market prices feature image |
| `/assets/visuals/feature-marketplace.webp` | 1672 × 941 px | Marketplace feature image |
| `/assets/visuals/feature-services.webp` | 1672 × 941 px | Service providers feature image |
| `/assets/visuals/hero-farmer-hoe.webp` | 1536 × 1024 px | Alternative hero photo panel: hoe shoulder |
| `/assets/visuals/hero-farmer.webp` | 1536 × 1024 px | Hero photo panel: elderly farmer arms crossed |
| `/assets/visuals/hero-field-accent.webp` | 949 × 367 px | Small field accent or background panel only (cropped from collage) |
| `/assets/visuals/hero-farmer-approved.webp` | 1536 × 1024 px | **Client-approved** hero character (page 2 reference of `ملاحظات_وتعديلات_موقع_فالح.docx`), converted from the document's PNG |
| `/assets/logo-wordmark.svg` | vector (viewBox 1000 × 598) | The "فالح" wordmark, vector-traced from the glyph shapes in `/assets/logo.png` — crisp at any size. The same path is inlined by `components/brand-wordmark.tsx` so it inherits `currentColor` |

## Notes
- `logo.png` itself is **never modified**. The wordmark is a derived asset traced from it once; because it is now vector, it renders cleanly at any size. If the brand ever supplies an official wordmark file, replace `logo-wordmark.svg` and the inlined path in `components/brand-wordmark.tsx`.
- `hero-farmer.webp` and `hero-farmer-hoe.webp` are superseded in the hero by `hero-farmer-approved.webp` but kept in place.
- The creative-direction screenshot is a conceptual image, NOT an implementable flat image background.
- Avoid adding fabricated partner logos, false pricing/live market data, or nonfunctional download badges.
- Use CSS `object-fit: cover` with object-position adjusted per breakpoint, never stretch the image.
- Do not accidentally load old `*-reference.jpg` photos: these are low-resolution placeholders in the current project.
- For tiny elements and decorative curves prefer CSS and existing SVG; avoid scaling raster assets unnaturally.
