# ابدأ من هنا — Faleh Landing Kit

الملف الرئيسي المطلوب تسليمه لـ Claude Code هو `CLAUDE_BUILD_SPEC.md`، ومرجع التصميم الكامل موجود في `reference/landing-visual-target.png`. كل الصور موجودة داخل `public/assets/` بأسماء جاهزة للاستخدام في Next.js.

## خطوات التشغيل

1. فك ضغط الباكدج داخل فولدر مشروع Next.js (أو انسخ `public/assets`, `reference`, و `CLAUDE_BUILD_SPEC.md` إلى المشروع).
2. افتح المشروع بـ Claude Code.
3. اكتب هذا البرومبت:

```text
Read CLAUDE_BUILD_SPEC.md completely and inspect reference/landing-visual-target.png. Build the entire Arabic RTL Faleh landing page in Next.js + TypeScript + Tailwind, using all supplied original app screenshots and brand logo. Implement every section as responsive React components and follow all measurements, design tokens, copy and acceptance criteria in the spec. Do not substitute screenshots, invent company logos, or use the reference image as a page background. Validate desktop/mobile with screenshots and fix visual mismatches. Start now.
```

4. بعد أول نتيجة اطلب منه: `Compare the actual 1440px full-page screenshot against reference/landing-visual-target.png and fix the five most visible visual differences. Repeat for 390px mobile, ensuring zero overflow.`

**تنبيه:** الصور اللي آخر اسمها `-reference.jpg` مقتطعة من الصورة التصورية، ودقتها محدودة؛ يُفضل استبدالها بصور عالية الجودة قبل الإطلاق. صور التطبيق واللوجو أصلية من الملفات المرسلة، ومش محتاجة إعادة توليد.
